import { describe, expect, it } from 'vitest'

import type { SlotState } from '@/db/events'
import { moveDays } from './sameHour'
import { type Schedule, toggleWeekday } from './schedule'

const slot = (id: string, schedule: Schedule, pins?: Record<string, string>) =>
  ({
    id,
    practice_id: 'practice/liturgy-of-the-hours',
    enabled: 1,
    schedule: JSON.stringify(schedule),
    pins,
  }) as SlotState

describe('toggleWeekday', () => {
  it('adds a day to a weekly prayer and keeps its season', () => {
    expect(toggleWeekday({ type: 'days-of-week', days: [4], seasons: ['lent'] }, 1)).toEqual({
      type: 'days-of-week',
      days: [1, 4],
      seasons: ['lent'],
    })
  })

  it('is daily with all seven, and loses a day from daily', () => {
    expect(toggleWeekday({ type: 'days-of-week', days: [0, 1, 2, 3, 4, 5] }, 6)).toEqual({
      type: 'daily',
    })
    expect(toggleWeekday({ type: 'daily' }, 0)).toEqual({
      type: 'days-of-week',
      days: [1, 2, 3, 4, 5, 6],
    })
  })

  it('never takes the last day', () => {
    const only: Schedule = { type: 'days-of-week', days: [4] }
    expect(toggleWeekday(only, 4)).toEqual(only)
  })
})

describe('moveDays', () => {
  const lauds = { hour: 'lauds' }
  const weekdays: Schedule = { type: 'days-of-week', days: [1, 2, 3, 4, 5, 6] }
  const withSunday: Schedule = { type: 'daily' }

  it('takes a day from the same hour’s other time, which leaves the rule once empty', () => {
    const early = slot('early', weekdays, lauds)
    const sunday = slot('sunday', { type: 'days-of-week', days: [0] }, lauds)
    expect(moveDays(early, withSunday, [early, sunday])).toEqual([
      { id: 'early', data: { schedule: JSON.stringify(withSunday) } },
      { id: 'sunday', data: { enabled: 0 } },
    ])
  })

  it('leaves alone another hour, and a prayer said several times a day', () => {
    const early = slot('early', weekdays, lauds)
    const vespers = slot('vespers', withSunday, { hour: 'vespers' })
    expect(moveDays(early, withSunday, [early, vespers])).toHaveLength(1)
    const noon = slot('noon', weekdays)
    expect(moveDays(noon, withSunday, [noon, slot('evening', withSunday)])).toHaveLength(1)
  })
})
