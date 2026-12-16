import { describe, expect, it } from 'vitest'

import {
  carouselAnnouncements,
  compareVersions,
  copyFor,
  isInWindow,
  matchesAudience,
  metAlready,
  pickAnnouncement,
  practicesAsked,
  programNight,
  routeFor,
  type Snapshot,
  seenIds,
  tonightLine,
} from '../audience'
import type { Announcement } from '../types'

const now = Date.UTC(2026, 11, 16, 12)

const snapshot = (over: Partial<Snapshot> = {}): Snapshot => ({
  language: 'pt-BR',
  platform: 'ios',
  version: '1.2.1',
  now,
  programs: {},
  planPractices: new Set(),
  ...over,
})

const announcement = (over: Partial<Announcement> = {}): Announcement => ({
  id: 'a',
  placement: 'card',
  priority: 0,
  content: {
    'pt-BR': { title: 'Novena de Natal', body: 'Comece hoje' },
    'en-US': { title: 'Christmas novena', body: 'Begin today' },
  },
  audience: {},
  ...over,
})

describe('compareVersions', () => {
  it('compares part by part, numerically', () => {
    expect(compareVersions('1.2.1', '1.2.1')).toBe(0)
    expect(compareVersions('1.10.0', '1.9.9')).toBe(1)
    expect(compareVersions('1.2.0', '1.2.1')).toBe(-1)
    expect(compareVersions('2.0.0', '1.99.99')).toBe(1)
  })

  it('counts a missing part as 0', () => {
    expect(compareVersions('1.2', '1.2.0')).toBe(0)
    expect(compareVersions('1.2', '1.2.1')).toBe(-1)
  })
})

describe('isInWindow', () => {
  it('is open with no bounds', () => {
    expect(isInWindow(announcement(), now)).toBe(true)
  })

  it('waits for startsAt, inclusive', () => {
    expect(isInWindow(announcement({ startsAt: now + 1 }), now)).toBe(false)
    expect(isInWindow(announcement({ startsAt: now }), now)).toBe(true)
  })

  it('closes at endsAt', () => {
    expect(isInWindow(announcement({ endsAt: now }), now)).toBe(false)
    expect(isInWindow(announcement({ endsAt: now + 1 }), now)).toBe(true)
  })
})

describe('copyFor', () => {
  it('gives the copy in the language, never another', () => {
    const ptOnly = announcement({ content: { 'pt-BR': { title: 't', body: 'b' } } })
    expect(copyFor(ptOnly, 'pt-BR')?.title).toBe('t')
    expect(copyFor(ptOnly, 'en-US')).toBeUndefined()
  })
})

describe('matchesAudience', () => {
  it('takes everyone when the audience is empty', () => {
    expect(matchesAudience({}, snapshot())).toBe(true)
  })

  it('filters by language', () => {
    expect(matchesAudience({ languages: ['en-US'] }, snapshot())).toBe(false)
    expect(matchesAudience({ languages: ['en-US', 'pt-BR'] }, snapshot())).toBe(true)
  })

  it('filters by platform', () => {
    expect(matchesAudience({ platforms: ['android'] }, snapshot())).toBe(false)
    expect(matchesAudience({ platforms: ['ios'] }, snapshot())).toBe(true)
  })

  it('filters by minimum version, inclusive', () => {
    expect(matchesAudience({ minVersion: '1.2.1' }, snapshot())).toBe(true)
    expect(matchesAudience({ minVersion: '1.2.2' }, snapshot())).toBe(false)
    expect(matchesAudience({ minVersion: '1.10.0' }, snapshot({ version: '1.9.0' }))).toBe(false)
  })

  it('takes a practice never joined as not-joined', () => {
    const audience = { program: { practice: 'christmas-novena', state: 'not-joined' as const } }
    expect(matchesAudience(audience, snapshot())).toBe(true)
    expect(
      matchesAudience(audience, snapshot({ programs: { 'christmas-novena': 'joined' } })),
    ).toBe(false)
  })

  it('matches a program joined or finished', () => {
    const joined = { program: { practice: 'christmas-novena', state: 'joined' as const } }
    const finished = { program: { practice: 'christmas-novena', state: 'finished' as const } }
    const s = snapshot({ programs: { 'christmas-novena': 'finished' } })
    expect(matchesAudience(joined, s)).toBe(false)
    expect(matchesAudience(finished, s)).toBe(true)
  })

  it('reads a practice named by its corpus id', () => {
    const audience = {
      program: { practice: 'practice/christmas-novena', state: 'joined' as const },
    }
    expect(
      matchesAudience(audience, snapshot({ programs: { 'christmas-novena': 'joined' } })),
    ).toBe(true)
  })

  it('filters by the plan of life, either way', () => {
    const s = snapshot({ planPractices: new Set(['rosary']) })
    expect(matchesAudience({ plan: { practice: 'rosary', has: true } }, s)).toBe(true)
    expect(matchesAudience({ plan: { practice: 'rosary', has: false } }, s)).toBe(false)
    expect(matchesAudience({ plan: { practice: 'angelus', has: false } }, s)).toBe(true)
  })

  it('needs every rule to hold', () => {
    const audience = {
      languages: ['pt-BR' as const],
      platforms: ['android' as const],
    }
    expect(matchesAudience(audience, snapshot())).toBe(false)
  })
})

describe('pickAnnouncement', () => {
  it('takes the first that applies, in the relay order', () => {
    const list = [
      announcement({ id: 'en-only', audience: { languages: ['en-US'] } }),
      announcement({ id: 'first' }),
      announcement({ id: 'second' }),
    ]
    expect(pickAnnouncement(list, snapshot(), new Set())?.id).toBe('first')
  })

  it('skips the seen, the closed and those without copy in the language', () => {
    const list = [
      announcement({ id: 'seen' }),
      announcement({ id: 'over', endsAt: now - 1 }),
      announcement({ id: 'english', content: { 'en-US': { title: 't', body: 'b' } } }),
      announcement({ id: 'shown' }),
    ]
    expect(pickAnnouncement(list, snapshot(), new Set(['seen']))?.id).toBe('shown')
  })

  it('gives nothing when none applies', () => {
    expect(pickAnnouncement([announcement()], snapshot(), new Set(['a']))).toBeUndefined()
    expect(pickAnnouncement([], snapshot(), new Set())).toBeUndefined()
  })
})

describe('practicesAsked', () => {
  it('lists each practice the audiences name, bare and once', () => {
    const list = [
      announcement({
        audience: { program: { practice: 'practice/christmas-novena', state: 'joined' } },
      }),
      announcement({ audience: { plan: { practice: 'christmas-novena', has: false } } }),
      announcement({ audience: { plan: { practice: 'rosary', has: true } } }),
    ]
    expect(practicesAsked(list)).toEqual(['christmas-novena', 'rosary'])
  })
})

describe('a program walked by date', () => {
  const program = {
    practice: 'practice/christmas-novena',
    startsOn: '2026-12-16',
    days: 9,
    nights: { 'pt-BR': ['Santo Irineu', 'Santo Agostinho'] },
  }

  it('counts nights by the calendar day on the phone, late evening included', () => {
    expect(programNight(program, new Date(2026, 11, 15, 23, 59))).toBeUndefined()
    expect(programNight(program, new Date(2026, 11, 16, 0, 1))).toBe(0)
    expect(programNight(program, new Date(2026, 11, 17, 23, 59))).toBe(1)
    expect(programNight(program, new Date(2026, 11, 24, 22, 0))).toBe(8)
    expect(programNight(program, new Date(2026, 11, 25, 0, 1))).toBeUndefined()
  })

  it("says tonight's line in the app's language, and nothing where the desk wrote none", () => {
    const evening = new Date(2026, 11, 17, 20)
    expect(tonightLine(program, 'pt-BR', evening)).toBe('Santo Agostinho')
    expect(tonightLine(program, 'en-US', evening)).toBeUndefined()
    expect(tonightLine(program, 'pt-BR', new Date(2026, 11, 18, 20))).toBeUndefined()
  })

  it("opens tonight's day unless the desk named a route", () => {
    const a = announcement({ program })
    expect(routeFor(a, new Date(2026, 11, 18, 9))).toBe('/pray/christmas-novena?programDay=2')
    expect(routeFor(a, new Date(2026, 11, 26))).toBeUndefined()
    expect(routeFor({ ...a, route: '/calendar' }, new Date(2026, 11, 18))).toBe('/calendar')
  })
})

describe('the carousel and the opening card', () => {
  it('keep their own announcements, and a carousel card leads somewhere', () => {
    const card = announcement({ id: 'card', route: '/x' })
    const carousel = announcement({ id: 'carousel', placement: 'carousel', route: '/y' })
    const nowhere = announcement({ id: 'nowhere', placement: 'carousel' })
    const list = [carousel, nowhere, card]
    expect(pickAnnouncement(list, snapshot(), new Set())?.id).toBe('card')
    expect(carouselAnnouncements(list, snapshot()).map((a) => a.id)).toEqual(['carousel'])
  })

  it('shows a carousel card even after its opening card was seen', () => {
    const carousel = announcement({ id: 'a', placement: 'carousel', route: '/y' })
    expect(pickAnnouncement([carousel], snapshot(), new Set())).toBeUndefined()
    expect(carouselAnnouncements([carousel], snapshot())).toHaveLength(1)
  })
})

describe('met already', () => {
  const program = { practice: 'practice/christmas-novena', startsOn: '2026-12-16', days: 9 }

  it('counts a card of the same program, even one no longer served', () => {
    const card = announcement({ id: 'card', program })
    const carousel = announcement({ id: 'carousel', placement: 'carousel', program })
    const seen = new Set(seenIds(card))
    expect(seen.has('program:christmas-novena')).toBe(true)
    expect(metAlready(carousel, seen)).toBe(true)
  })

  it('leaves an unrelated card where it was', () => {
    const other = announcement({ id: 'other', placement: 'carousel' })
    expect(metAlready(other, new Set(['program:christmas-novena', 'card']))).toBe(false)
  })
})
