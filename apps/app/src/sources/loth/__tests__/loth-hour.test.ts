import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it, vi } from 'vitest'
import type { Primitive } from '@/content/primitives'
import type { ContentSource, SourceFetchContext } from '../../types'

// The source over the real breviary in `content/loth/`, with the corpus
// loaders reading the same files the corpus build ships.
const root = resolve(__dirname, '../../../../../../content/loth')
const cache = new Map<string, unknown>()
const read = (path: string) => {
  if (!cache.has(path)) {
    const file = resolve(root, path)
    cache.set(path, existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : undefined)
  }
  return cache.get(path)
}

vi.mock('@/content/contentIndex', () => ({ getCatalog: () => ({ generated: 'test' }) }))
vi.mock('@/lib/loth/loaders', () => ({
  corpusLoth: {
    calendar: async () => read('calendar.json'),
    index: async (hour: string) => read(`index/${hour}.json`),
    parts: async (bundle: string) => read(`parts/${bundle}.json`),
    extras: async () => read('extras.json'),
  },
  lothChantPairs: async () => read('chant.json'),
}))
// The chant the pairings name, read from the corpus's own GABC files.
vi.mock('@/features/chant/chants', async () => {
  const { parseGabc } = await import('@/features/chant/gabc')
  return {
    loadChant: async (id: string) => {
      const stem = id.replace(/^chant\//, '')
      const file = ['chants', 'chant-propers', 'chant-hours']
        .map((dir) => resolve(root, '..', dir, `${stem}.gabc`))
        .find((f) => existsSync(f))
      if (!file) return undefined
      const { headers, score } = parseGabc(readFileSync(file, 'utf8'))
      return { id, name: headers.name ?? id, mode: headers.mode, score }
    },
  }
})

const { lothHourSource, patristicReadingSource } = await import('../source')

const elsewhere: ContentSource = {
  id: 'elsewhere',
  version: '1',
  prefsDeps: ['lang'],
  fetch: async () => ({ type: 'text', text: { primary: 'from elsewhere' } }),
}
const source = lothHourSource(elsewhere)
const patristic = patristicReadingSource(elsewhere)

const patristicOn = (iso: string, lang?: string) => hourOn(iso, '', lang, patristic)

async function hourOn(
  iso: string,
  hour: string,
  lang = 'pt-BR',
  from: ContentSource<Primitive | Primitive[]> = source,
): Promise<Primitive[]> {
  const [y, m, d] = iso.split('-').map(Number)
  const ctx = {
    date: new Date(y, m - 1, d, 12),
    prefs: { lang, translation: '' },
    params: { hour },
    sources: {
      fetch: (s: ContentSource, params: Record<string, unknown>) => s.fetch({ params } as never),
    },
  }
  const out = await from.fetch(ctx as unknown as SourceFetchContext)
  return Array.isArray(out) ? out : [out]
}

type Container = Extract<Primitive, { type: 'container' }>
type Select = Extract<Container['behavior'], { kind: 'select' }>

// What the page shows before anyone taps: each selector's first branch, and
// nothing that is folded away.
function shown(primitives: Primitive[], open = false): string {
  const out: string[] = []
  const walk = (list: Primitive[]) => {
    for (const p of list) {
      if (p.type === 'text' || p.type === 'rubric' || p.type === 'heading') out.push(p.text.primary)
      else if (p.type === 'sung') walk(p.text)
      else if (p.type === 'verses')
        out.push(
          ...p.items.map((i) => `${i.mark ?? (i.role === 'v' ? '℣.' : '℟.')} ${i.text.primary}`),
        )
      else if (p.type === 'container') {
        const b = p.behavior
        if (b.kind === 'select') walk(b.options[0].children)
        else if (b.kind === 'collapsible') {
          if (open || b.defaultOpen) walk(p.children ?? [])
        } else walk(p.children ?? [])
      }
    }
  }
  walk(primitives)
  return out.join('\n')
}

function find<T extends Container['behavior']['kind']>(
  primitives: Primitive[],
  kind: T,
  into: Extract<Container['behavior'], { kind: T }>[] = [],
) {
  for (const p of primitives) {
    if (p.type !== 'container') continue
    if (p.behavior.kind === kind) into.push(p.behavior as never)
    if (p.behavior.kind === 'select' || p.behavior.kind === 'options') {
      for (const option of p.behavior.options) find(option.children, kind, into)
    } else find(p.children ?? [], kind, into)
  }
  return into
}

const officeSelect = (primitives: Primitive[]): Select | undefined =>
  find(primitives, 'select').find((s) => s.overrideKey === 'loth.office')

describe('the Liturgy of the Hours in Brazilian Portuguese', () => {
  it('prays a weekday of Ordinary Time from the psalter', async () => {
    const lauds = shown(await hourOn('2026-10-07', 'lauds'))
    expect(lauds).toContain('Vinde, ó Deus, em meu auxílio.')
    expect(lauds).toContain('Hino')
    expect(lauds).toContain('Salmodia')
    expect(lauds).toContain('Preces')
    expect(lauds).toContain('Conclusão da Hora')
  })

  it('offers the weekday first and the saint second on an optional memorial', async () => {
    // 6 October 2026, a Tuesday: Saint Bruno.
    const select = officeSelect(await hourOn('2026-10-06', 'lauds'))
    expect(select?.options.map((o) => o.label.primary)).toEqual([
      'Tempo litúrgico',
      'São Bruno, presbítero',
      'Memória com os textos da féria',
    ])
    expect(shown(select?.options[0].children ?? [])).not.toContain('Bruno')
    const saint = shown(select?.options[1].children ?? [])
    // The title is the calendar's, not the capitals the hour prints.
    expect(saint).toMatch(/^São Bruno, presbítero$/m)
    // The memorial keeps the weekday's psalms and takes the saint's prayer.
    expect(saint).toContain('Salmo 84(85)')
    // What he has not of his own may be the weekday's instead of the Common's
    // (General Instruction, 235): the hymn and the reading change, the saint's
    // name, his antiphon and his prayer stay.
    const [weekday, , mixed] = (select?.options ?? []).map((o) => shown(o.children))
    expect(mixed).toMatch(/^São Bruno, presbítero$/m)
    expect(mixed).not.toContain('Do Comum')
    const hymn = (text: string) => text.slice(text.indexOf('Hino'), text.indexOf('Salmodia'))
    expect(hymn(mixed)).toBe(hymn(weekday))
    expect(hymn(mixed)).not.toBe(hymn(saint))
    const prayer = (text: string) => text.slice(text.lastIndexOf('Oração'))
    expect(prayer(mixed)).toBe(prayer(saint))
  })

  it('offers the saint first on an obligatory memorial', async () => {
    // 7 October: Our Lady of the Rosary.
    const select = officeSelect(await hourOn('2026-10-07', 'lauds'))
    expect(select?.options.map((o) => o.id)).toEqual([
      'celebration',
      'season',
      'celebration-of-the-weekday',
    ])
  })

  it('gives a solemnity one office, and its first Vespers the evening before', async () => {
    // 12 October: Our Lady of Aparecida, patroness of Brazil.
    const lauds = await hourOn('2026-10-12', 'lauds')
    expect(officeSelect(lauds)).toBeUndefined()
    expect(shown(lauds)).toContain('Aparecida')
    expect(shown(await hourOn('2026-10-11', 'vespers'))).toContain('Aparecida')
  })

  it('prays the first Vespers of Sunday on Saturday evening', async () => {
    expect(shown(await hourOn('2026-10-10', 'vespers'))).toMatch(/I V[ée]speras/i)
  })

  it('opens the day with the Invitatory, folded, with its four psalms', async () => {
    for (const hour of ['office-of-readings', 'lauds']) {
      const primitives = await hourOn('2026-10-08', hour)
      const invitatory = find(primitives, 'collapsible').find(
        (c) => c.title.primary === 'Invitatório',
      )
      expect(invitatory?.defaultOpen).toBe(false)
      const psalms = find(primitives, 'select').find((s) => s.overrideKey === 'loth.invitatory')
      expect(psalms?.options.map((o) => o.label.primary)).toEqual([
        'Salmo 94(95)',
        'Salmo 99(100)',
        'Salmo 66(67)',
        'Salmo 23(24)',
      ])
      expect(shown(psalms?.options[0].children ?? [])).toContain(
        'Vinde, exultemos de alegria no Senhor',
      )
    }
    expect(
      find(await hourOn('2026-10-08', 'vespers'), 'collapsible').map((c) => c.title.primary),
    ).not.toContain('Invitatório')
  })

  it('folds the psalm-prayers away and sets antiphons, versicles and verse numbers apart', async () => {
    const primitives = await hourOn('2026-10-08', 'vespers')
    expect(
      find(primitives, 'collapsible').filter((c) => c.title.primary === 'Coleta salmódica'),
    ).toHaveLength(2)
    expect(shown(primitives)).not.toContain('Coleta salmódica')
    const text = shown(primitives)
    expect(text).toMatch(/^Ant\.\u00A01 \S/m)
    expect(text).toMatch(/^℣\. Vinde, ó Deus/m)
    expect(text).toMatch(/^℟\. Socorrei-me sem demora\.$/m)
    // A verse number is a small red run; the asterisk is left for the renderer
    // to colour and tied to the word before it.
    expect(text).toMatch(/–\/:\d+:\/ .+\u00A0\*$/m)
  })

  it('sets a psalm as verse and a reading as prose', async () => {
    const primitives = await hourOn('2026-10-08', 'lauds')
    const texts = primitives.filter((p) => p.type === 'text')
    const psalm = texts.find((p) => p.text.primary.includes('\u00A0*'))
    expect(psalm?.layout).toBe('verse')
    const reading = texts.find((p) => p.text.primary.length > 200 && !p.text.primary.includes('\n'))
    expect(reading?.layout).toBeUndefined()
  })

  it('titles each part, with its citation beneath', async () => {
    const headings = (await hourOn('2026-10-06', 'lauds'))
      .flatMap((p) =>
        p.type === 'container' && p.behavior.kind === 'select'
          ? p.behavior.options[0].children
          : [p],
      )
      // A sung part keeps its heading as the title of its block.
      .flatMap((p) => (p.type === 'sung' ? p.text : [p]))
    const titles = headings.flatMap((p) =>
      p.type === 'heading' ? [`${p.text.primary}${p.note ? ` | ${p.note.primary}` : ''}`] : [],
    )
    expect(titles).toEqual([
      'Hino',
      'Salmodia',
      'Leitura breve | 1Jo 4,14-15',
      'Responsório breve',
      'Cântico evangélico | Benedictus · Lc 1,68-79',
      'Preces',
      'Oração',
      'Conclusão da Hora',
    ])
    // The celebration's name, with its rank and its Common beneath.
    const rosary = (await hourOn('2026-10-07', 'lauds')).flatMap((p) =>
      p.type === 'container' && p.behavior.kind === 'select' ? p.behavior.options[0].children : [p],
    )
    expect(rosary.find((p) => p.type === 'heading')).toMatchObject({
      text: { primary: 'Bem-aventurada Virgem Maria do Rosário' },
      note: { primary: 'Memória · Do Comum de Nossa Senhora' },
    })
    const compline = (await hourOn('2026-10-08', 'compline')).flatMap((p) =>
      p.type === 'heading' ? [p.text.primary] : [],
    )
    expect(compline).toContain('Antífonas finais de Nossa Senhora')
  })

  it('makes a choice of the texts the book offers one of', async () => {
    const options = find(await hourOn('2026-10-08', 'compline'), 'options')
    // The two hymns of Night Prayer; the antiphons of Our Lady, and their Latin.
    expect(options.map((o) => o.options.length)).toEqual([2, 5, 4])
    expect(options.map((o) => o.label.primary)).toEqual(['Hino', '', ''])
    expect(options[1].options.map((o) => o.label.primary)).toEqual([
      'Ó Mãe do Redentor, do céu ó porta',
      'Ave, Rainha do céu',
      'Salve, Rainha, Mãe de misericórdia',
      'À vossa proteção recorremos, santa…',
      'Salve Rainha mãe de Deus',
    ])
  })

  it('offers both hymns of a little hour, opened on the one the breviary prints that day', async () => {
    const hymns = async (iso: string) =>
      find(await hourOn(iso, 'terce'), 'options').find((o) => o.label.primary === 'Hino')
    const monday = await hymns('2026-10-05')
    expect(monday?.options.map((o) => o.label.primary)).toEqual([
      'Vinde, Espírito de Deus',
      'Mantendo a ordem certa',
    ])
    const tuesday = await hymns('2026-10-06')
    expect([monday?.initialId, tuesday?.initialId].sort()).toEqual(['1', '2'])
  })

  it('unfolds the Latin texts the hour links to', async () => {
    const titles = find(await hourOn('2026-10-08', 'lauds'), 'collapsible').map(
      (c) => c.title.primary,
    )
    expect(titles).toContain('Em latim')
  })

  it('has every hour of every day of a year', async () => {
    const hours = ['office-of-readings', 'lauds', 'terce', 'sext', 'none', 'vespers', 'compline']
    for (
      let day = new Date(2027, 0, 1, 12);
      day.getFullYear() === 2027;
      day.setDate(day.getDate() + 1)
    ) {
      const iso = `${day.getFullYear()}-${day.getMonth() + 1}-${day.getDate()}`
      for (const hour of hours)
        expect(shown(await hourOn(iso, hour)).length, `${iso} ${hour}`).toBeGreaterThan(400)
    }
  }, 120_000)
})

describe('outside the years checked against the breviary', () => {
  it('says so before the hour', async () => {
    const [first] = await hourOn('2043-05-05', 'lauds')
    expect(first).toMatchObject({ type: 'rubric' })
    expect((await hourOn('2026-05-05', 'lauds'))[0].type).not.toBe('rubric')
  })
})

describe('the chant of the hours', () => {
  // The sung blocks of an hour, each by its chant's name and the text it opens on.
  function sung(primitives: Primitive[], into: string[] = []): string[] {
    for (const p of primitives) {
      if (p.type === 'sung') {
        const first = p.text.find((t) => t.type === 'text' || t.type === 'verses')
        const opening =
          first?.type === 'text'
            ? first.text.primary
            : first?.type === 'verses'
              ? first.items[0].text.primary
              : ''
        into.push(`${p.chants.map((c) => c.name).join(' + ')}: ${opening.split('\n')[0]}`)
      } else if (p.type === 'container') {
        sung(p.children ?? [], into)
        if ('options' in p.behavior) for (const o of p.behavior.options) sung(o.children, into)
      }
    }
    return into
  }

  it("sings Compline's Marian antiphons, in Portuguese and in Latin, to their chant", async () => {
    const blocks = sung(await hourOn('2026-11-08', 'compline'))
    expect(blocks).toContain('Salve Regina: Salve, Rainha, Mãe de misericórdia,')
    expect(blocks).toContain('Salve Regina: Salve, Regína, mater misericórdiae;')
    expect(blocks).toContain('Alma Redemptoris: Ó Mãe do Redentor, do céu ó porta,')
    expect(blocks).toContain('Ave Regina caelorum: Ave, Regína caelórum')
    // The hymn, a translation of the Liturgia Horarum's, to the Latin's melody.
    expect(blocks).toContain('Te lucis ante terminum: Agora que o clarão da luz se apaga,')
    // A Brazilian hymn to Our Lady has no Gregorian melody, and stays as it reads.
    expect(blocks.some((b) => b.includes('Salve Rainha mãe de Deus'))).toBe(false)
  })

  it("sings a paired antiphon, and its psalm in Portuguese on the antiphon's tone", async () => {
    const blocks = sung(await hourOn('2026-11-08', 'lauds'))
    expect(blocks).toContain('Omnis spiritus: Louve a Deus tudo o que vive e que respira, aleluia!')
    // The psalm, under its title, to a score of its own pointed in Portuguese.
    expect(blocks.some((b) => b.startsWith('Salmo 150'))).toBe(true)
  })

  it("sets an antiphon's chant on the antiphon, never on the psalm verse it quotes", async () => {
    const blocks = sung(await hourOn('2026-11-06', 'lauds'))
    // "Sobre este desce a bênção do Senhor" is a verse of Psalm 23(24), and the antiphon of another psalm.
    expect(blocks.some((b) => b.includes('/:5:/'))).toBe(false)
    expect(blocks.filter((b) => b.startsWith('Tibi soli peccavi:'))).toHaveLength(2)
  })

  it('leaves a psalm unsung whose own antiphon has no chant', async () => {
    // Sunday's Compline, on Saturday evening: Psalm 4 after its sung antiphon,
    // then Psalm 133(134) after "Bendizei o Senhor", which has none.
    const blocks = sung(await hourOn('2026-11-07', 'compline'))
    expect(blocks.some((b) => b.startsWith('Salmo 4:'))).toBe(true)
    expect(blocks.some((b) => b.startsWith('Salmo 133'))).toBe(false)
  })

  it("sings the hour's opening versicle, the Invitatory's antiphon and the short responsory", async () => {
    // 1 December 2026, a Tuesday of Advent.
    const lauds = sung(await hourOn('2026-12-01', 'lauds'))
    expect(lauds).toContain('Deus in adiutorium: Vinde, ó Deus, em meu auxílio.')
    expect(
      lauds.some((b) =>
        b.startsWith('Regem venturum Dominum: Vinde, adoremos o Rei que vai chegar'),
      ),
    ).toBe(true)
    const compline = sung(await hourOn('2026-12-01', 'compline'))
    expect(compline.some((b) => /^In manus tuas.*: Senhor, em vossas mãos/.test(b))).toBe(true)
  })

  it('sings the Te Deum of a Sunday, its stanzas and its Latin, as one block each', async () => {
    const readings = await hourOn('2026-11-08', 'office-of-readings')
    const blocks = sung(readings)
    expect(blocks).toContain('Te Deum: A vós, ó Deus, louvamos,')
    expect(blocks.some((b) => b.startsWith('Te Deum: Te Deum laudámus'))).toBe(true)
    // Every stanza is inside the block: none is left standing after it.
    expect(shown(readings, true).split('A vós, ó Deus, louvamos').length).toBe(2)
  })
})

describe('in any other language', () => {
  it('hands the hour to the other source', async () => {
    expect(await hourOn('2026-10-08', 'lauds', 'en-US')).toEqual([
      { type: 'text', text: { primary: 'from elsewhere' } },
    ])
  })
})

describe('the patristic reading on its own', () => {
  it('has the reading of the Holy Innocents, a day iBreviary leaves blank', async () => {
    const text = shown(await patristicOn('2026-12-28'))
    expect(text).toMatch(/^Dos Sermões de São Quodvultdeus, bispo/)
    expect(text).toContain('Ainda não falam e já proclamam Cristo')
    expect(text).not.toContain('Êxodo')
    expect(text).not.toContain('Segunda leitura')
    expect(text).not.toContain('Responsório')
  })

  it('offers the saint’s reading beside the weekday’s, also where he is only commemorated', async () => {
    // 29 December 2026: the octave of Christmas, Saint Thomas Becket commemorated.
    const select = officeSelect(await patristicOn('2026-12-29'))
    const [weekday, saint] = (select?.options ?? []).map((o) => shown(o.children))
    expect(weekday).toContain('São Bernardo')
    expect(saint).toContain('Só é coroado quem luta conforme as regras')
    expect(saint).not.toContain('São Bernardo')
  })

  it('says there is none on Easter Sunday, when the Vigil takes the place of the hour', async () => {
    expect(shown(await patristicOn('2026-04-05'))).toContain('não há leitura patrística')
  })

  it('has one reading and nothing more every day of three years', async () => {
    const faults: string[] = []
    for (let i = 0; i < 3 * 365; i++) {
      const date = new Date(2026, 0, 1 + i, 12)
      const iso = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
      const primitives = await patristicOn(iso)
      const options = officeSelect(primitives)?.options.map((o) => o.children) ?? [primitives]
      for (const option of options) {
        const text = shown(option)
        if (text.includes('não há leitura patrística')) continue
        if (text.length < 800 || /^(Primeira leitura|Segunda leitura|Responsório)/m.test(text))
          faults.push(`${iso}: ${text.slice(0, 80)}`)
      }
    }
    expect(faults).toEqual([])
  })

  it('is handed to the other source in any other language', async () => {
    expect(shown(await patristicOn('2026-12-29', 'en-US'))).toBe('from elsewhere')
  })
})
