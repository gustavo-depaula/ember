import { describe, expect, it } from 'vitest'

import {
  compareVersions,
  copyFor,
  isInWindow,
  matchesAudience,
  pickAnnouncement,
  practicesAsked,
  type Snapshot,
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
