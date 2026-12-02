import { describe, expect, it } from 'vitest'

import { freshness } from '../freshness'

const now = new Date('2026-12-02T12:00:00Z')

describe('freshness', () => {
  it('is fresh while a visitor confirmed the times in the last 60 days', () => {
    expect(freshness({ lastConfirmedAt: '2026-10-04T12:00:00Z' }, now)).toEqual({
      state: 'fresh',
      confirmedAt: new Date('2026-10-04T12:00:00Z'),
      correctedAt: undefined,
    })
    expect(freshness({ lastConfirmedAt: '2026-10-02T12:00:00Z' }, now).state).toBe('stale')
  })

  it('is fresh after a correction from the desk, keeping an older confirmation to show', () => {
    expect(
      freshness(
        { lastConfirmedAt: '2026-01-01T00:00:00Z', lastCorrectedAt: '2026-11-28T00:00:00Z' },
        now,
      ),
    ).toEqual({
      state: 'fresh',
      confirmedAt: new Date('2026-01-01T00:00:00Z'),
      correctedAt: new Date('2026-11-28T00:00:00Z'),
    })
  })

  it('when stale, gives the latest check of any kind, an import included', () => {
    expect(
      freshness(
        {
          lastConfirmedAt: '2026-03-01T00:00:00Z',
          lastCorrectedAt: '2026-02-01T00:00:00Z',
          lastVerifiedAt: '2026-07-10T00:00:00Z',
        },
        now,
      ),
    ).toEqual({ state: 'stale', checkedAt: new Date('2026-07-10T00:00:00Z') })
  })

  it('when nothing was ever checked, says so', () => {
    expect(freshness({ lastVerifiedAt: null }, now)).toEqual({
      state: 'stale',
      checkedAt: undefined,
    })
  })
})
