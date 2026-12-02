import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { lineageProgress } from '@ember/holy-cards'
import { format } from 'date-fns'
import { beforeAll, describe, expect, it } from 'vitest'

import { setCatalog } from '@/content/contentIndex'
import type { PracticeManifest } from '@/content/manifestTypes'
import type { Completion } from '@/db/schema'

import { lineageOccurrences, liturgicalActs, prayedDayActs, roundActs } from '../acts'

// The built corpus catalog (`pnpm build:corpus`): forms get their group's
// liturgicalAct at build, and that's what the app reads.
beforeAll(() => {
  const catalog = resolve(__dirname, '../../../../../../_site/hearth/v2/catalog.json')
  setCatalog(JSON.parse(readFileSync(catalog, 'utf-8')))
})

const prayed = (prayed_id: string, sub_id = 'default'): Completion => ({
  id: '0',
  practice_id: 'practice/plan-practice',
  sub_id,
  date: '2026-10-04',
  completed_at: 0,
  prayed_id,
})
const kinds = (...ids: string[]) => liturgicalActs(ids.map((id) => prayed(id))).map((a) => a.kind)

describe('liturgicalActs', () => {
  it('counts Mass in either form', () => {
    expect(kinds('mass', 'mass-vetus-ordo')).toEqual(['mass', 'mass'])
  })

  it('counts every form of the breviaries and the Liturgy of the Hours as the Office', () => {
    const office = [
      'liturgy-of-the-hours',
      'breviary-1955',
      'breviary-office-of-the-dead',
      'breviary-little-office-bvm',
      'breviary-monastic-1617',
    ]
    expect(kinds(...office)).toEqual(office.map(() => 'office'))
  })

  it('does not count a standalone Little Office, or a devotion', () => {
    expect(kinds('little-office-bvm-roman', 'little-office-bvm-carmelite', 'rosary')).toEqual([])
  })

  it('ignores backfilled days', () => {
    expect(liturgicalActs([prayed('mass', 'backfill')])).toEqual([])
  })
})

describe('roundActs', () => {
  const manifest = JSON.parse(
    readFileSync(
      resolve(__dirname, '../../../../../../content/practices/ember-days/manifest.json'),
      'utf-8',
    ),
  )
  const acts = (p: ReturnType<typeof plan>) => roundActs(p, today, () => manifest).acts

  // Advent 2026: Wednesday 16, Friday 18 and Saturday 19 December.
  const plan = (marked: Record<string, string>) => {
    const completions = new Map(
      Object.entries(marked).map(([date, on], i): [string, Completion] => [
        String(i),
        {
          id: String(i),
          practice_id: 'ember-days',
          sub_id: 'default',
          date,
          completed_at: new Date(`${on}T12:00:00`).getTime(),
        },
      ]),
    )
    return {
      slots: new Map([
        [
          'slot',
          {
            id: 'slot',
            practice_id: 'ember-days',
            enabled: 1,
            sort_order: 0,
            tier: 'extra' as const,
            time: null,
            time_block: 'flexible' as const,
            notify: null,
            schedule: '{"type":"ember-days"}',
          },
        ],
      ]),
      cursors: new Map(),
      completions,
      completionsByPractice: new Map([['ember-days', new Set(completions.keys())]]),
    }
  }
  const today = new Date(2026, 11, 20)

  it("gives the season's act once all three days are kept, dated the Saturday", () => {
    const kept = plan({
      '2026-12-16': '2026-12-16',
      '2026-12-18': '2026-12-18',
      '2026-12-19': '2026-12-19',
    })
    expect(acts(kept)).toEqual([{ kind: 'emberDaysFinished', ember: 'advent', date: '2026-12-19' }])
  })

  it('gives nothing for a week with a day missed', () => {
    expect(acts(plan({ '2026-12-16': '2026-12-16', '2026-12-19': '2026-12-19' }))).toEqual([])
  })

  it('counts a day ticked afterwards, as one gone back to on Today', () => {
    const late = plan({
      '2026-12-16': '2026-12-16',
      '2026-12-18': '2026-12-19',
      '2026-12-19': '2026-12-19',
    })
    expect(acts(late)).toEqual([{ kind: 'emberDaysFinished', ember: 'advent', date: '2026-12-19' }])
  })
})

describe('prayedDayActs', () => {
  const day = (...ids: string[]) => prayedDayActs(ids.map((id) => prayed(id)))

  const kept = [{ kind: 'prayedDay', date: '2026-10-04' }]

  it('counts a day with the rosary alone', () => {
    expect(day('rosary')).toEqual(kept)
  })

  it('counts a day with the offering, a midday prayer and the examen, in any of their forms', () => {
    expect(day('morning-offering', 'angelus', 'examination-of-conscience')).toEqual(kept)
    expect(day('morning-offering-carmelite', 'regina-caeli', 'examination-of-conscience')).toEqual(
      kept,
    )
    expect(day('morning-offering', 'daily-liturgy', 'examination-of-conscience')).toEqual(kept)
  })

  it('does not count a day missing one, or one made up by a backfill', () => {
    expect(day('morning-offering', 'angelus', 'rosary-54-day-novena')).toEqual([])
    expect(day('morning-offering', 'examination-of-conscience')).toEqual([])
    const backfilled = [
      prayed('morning-offering'),
      prayed('angelus'),
      prayed('examination-of-conscience', 'backfill'),
    ]
    expect(prayedDayActs(backfilled)).toEqual([])
    expect(prayedDayActs([prayed('rosary', 'backfill')])).toEqual([])
  })
})

describe('lineageOccurrences', () => {
  const manifests: Record<string, Partial<PracticeManifest>> = {
    'morning-offering': { id: 'morning-offering', holyCard: ['offering_a', 'offering_b'] },
    'morning-offering-therese': {
      id: 'morning-offering-therese',
      alternativeTo: { id: 'morning-offering' } as PracticeManifest['alternativeTo'],
    },
    'stations-cross': { id: 'stations-cross', holyCard: ['stations_cross'] },
    angelus: { id: 'angelus' },
  }
  const manifestOf = (id: string) => manifests[id] as PracticeManifest | undefined
  const plan = (practice: string, schedule: string, days: string[]) => {
    const completions = new Map(
      days.map((date, i): [string, Completion] => [
        String(i),
        { id: String(i), practice_id: practice, sub_id: 'default', date, completed_at: 0 },
      ]),
    )
    return {
      slots: new Map([
        [
          'slot',
          {
            id: 'slot',
            practice_id: practice,
            enabled: 1,
            sort_order: 0,
            tier: 'extra' as const,
            time: null,
            time_block: 'flexible' as const,
            notify: null,
            schedule,
          },
        ],
      ]),
      completions,
      completionsByPractice: new Map([[practice, new Set(completions.keys())]]),
    }
  }
  const run = (p: ReturnType<typeof plan>, today: Date) =>
    lineageOccurrences(p, today, () => 'ordinary', manifestOf)

  it("counts a form toward its group's primary, which names the cards", () => {
    const { occurrences, lineages } = run(
      plan('morning-offering-therese', '{"type":"daily"}', ['2026-11-02', '2026-11-04']),
      new Date(2026, 10, 4),
    )
    expect(lineages).toEqual({ 'morning-offering': ['offering_a', 'offering_b'] })
    expect(occurrences).toEqual([
      { practice: 'morning-offering', date: '2026-11-02', kept: true },
      { practice: 'morning-offering', date: '2026-11-03', kept: false },
      { practice: 'morning-offering', date: '2026-11-04', kept: true },
    ])
  })

  it('counts the days scheduled from the first prayed, an extra day kept, and today once kept', () => {
    // Fridays: 6, 13, 20 and 27 November 2026; Wednesday 11th prayed besides.
    const { occurrences } = run(
      plan('stations-cross', '{"type":"days-of-week","days":[5]}', [
        '2026-11-06',
        '2026-11-11',
        '2026-11-20',
      ]),
      new Date(2026, 10, 27),
    )
    expect(occurrences.map((o) => [o.date, o.kept])).toEqual([
      ['2026-11-06', true],
      ['2026-11-11', true],
      ['2026-11-13', false],
      ['2026-11-20', true],
    ])
  })

  it('gives the next card at 20 of 30 days kept', () => {
    const days = Array.from({ length: 30 }, (_, i) =>
      format(new Date(2026, 9, i + 1), 'yyyy-MM-dd'),
    )
    const kept = days.filter((_, i) => i % 3 !== 2)
    const { occurrences } = run(
      plan('morning-offering', '{"type":"daily"}', kept),
      new Date(2026, 9, 30),
    )
    expect(lineageProgress(occurrences, 'morning-offering')).toMatchObject({ won: 1, kept: 0 })
  })

  it('names nothing for a devotion without cards', () => {
    const { lineages } = run(
      plan('angelus', '{"type":"daily"}', ['2026-11-02']),
      new Date(2026, 10, 2),
    )
    expect(lineages).toEqual({})
  })
})
