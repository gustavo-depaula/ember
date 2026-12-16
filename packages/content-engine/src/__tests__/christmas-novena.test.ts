import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { makeContext, makeEngineContext } from '../__fixtures__/engine'
import { type EngineContext, resolveFlowAsync } from '../engine'
import type { ContentLanguage, CycleData, FlowDefinition, RenderedSection } from '../types'

// The Christmas novena reads each day's Father as a passage of a book chapter,
// counted in paragraphs. A retranslated or re-proofread chapter can shift
// them, so the novena is resolved here against the books as they stand, in
// every language each book holds: the preload reads them all, and a language
// without the passage blanks the reading in every one.
const content = join(__dirname, '../../../../content')
const practice = join(content, 'practices/christmas-novena')
const flow = JSON.parse(readFileSync(join(practice, 'flow.json'), 'utf8')) as FlowDefinition
const days = JSON.parse(readFileSync(join(practice, 'data/days.json'), 'utf8')) as CycleData

// book id → its folder, read from every book.json under content/books
function bookFolders(): Map<string, string> {
  const folders = new Map<string, string>()
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name)
      if (!statSync(path).isDirectory()) continue
      const manifest = join(path, 'book.json')
      if (existsSync(manifest)) folders.set(JSON.parse(readFileSync(manifest, 'utf8')).id, path)
      else walk(path)
    }
  }
  walk(join(content, 'books'))
  return folders
}
const folders = bookFolders()

function engineFor(lang: ContentLanguage): EngineContext {
  return {
    ...makeEngineContext(),
    language: lang,
    contentLanguage: lang,
    localize: (text) => {
      if (typeof text === 'string') return { primary: text }
      return { primary: text[lang] ?? '' }
    },
    getBookLanguages: (book) => {
      const folder = folders.get(book)
      return folder
        ? readdirSync(folder).filter((l) => statSync(join(folder, l)).isDirectory())
        : []
    },
    loadBookChapterTextAsync: async (book, chapter, language) => {
      const file = join(folders.get(book) ?? '', language, `${chapter}.md`)
      return existsSync(file) ? { [language]: readFileSync(file, 'utf8') } : undefined
    },
  }
}

const chantExists = (ref: string) =>
  ['chants', 'chant-hours'].some((dir) =>
    existsSync(join(content, dir, `${ref.replace(/^chant\//, '')}.gabc`)),
  )

const dates = ['16', '17', '18', '19', '20', '21', '22', '23', '24']

describe('the Christmas novena, day by day', () => {
  for (const lang of ['pt-BR', 'en-US'] as const) {
    it.each(
      dates.map((d, i) => [d, i]),
    )(`December %s resolves whole in ${lang}`, async (_, day) => {
      const sections: RenderedSection[] = await resolveFlowAsync(
        flow,
        makeContext({ cycleData: { 'christmas-novena-days': days }, programDay: day }),
        engineFor(lang),
      )
      const serialized = JSON.stringify(sections)
      expect(serialized).not.toContain('{{')
      expect(serialized).not.toContain('[Passage not found')

      // One passage of a Father, in this language, of some length.
      const prose = sections.filter((s) => s.type === 'prose')
      expect(prose).toHaveLength(1)
      const passage = prose[0]?.type === 'prose' ? prose[0].text.primary : ''
      expect(passage.length).toBeGreaterThan(400)

      const chants = sections.flatMap((s) => (s.type === 'chant' ? [s.ref] : []))
      expect(chants.length).toBeGreaterThanOrEqual(1)
      for (const ref of chants) expect(chantExists(ref), ref).toBe(true)

      for (const s of sections) {
        if (s.type === 'response')
          for (const v of s.verses) expect(v.v?.primary ?? v.r?.primary).toBeTruthy()
        if (s.type === 'meditation' || s.type === 'antiphon') expect(s.text.primary).toBeTruthy()
      }
    })
  }
})
