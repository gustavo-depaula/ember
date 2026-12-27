import type { SlotState } from '@/db/events'

import { parseSchedule, type Schedule, weekdaysOf } from './schedule'

type SlotUpdate = { id: string; data: { schedule?: string; enabled?: number } }

/**
 * Gives a time new days. An office isn't prayed twice in a day, so a day it
 * takes leaves the hour's other time that held it, and a time left with no
 * days leaves the rule. Any other practice may repeat a day at several times.
 */
export function moveDays(slot: SlotState, schedule: Schedule, slots: SlotState[]): SlotUpdate[] {
  const own: SlotUpdate = { id: slot.id, data: { schedule: JSON.stringify(schedule) } }
  if (!slot.pins || schedule.type === 'nth-weekday') return [own]
  const taken = weekdaysOf(schedule) ?? []
  const pins = JSON.stringify(slot.pins)
  const others = slots.flatMap((other): SlotUpdate[] => {
    if (other.id === slot.id || other.enabled !== 1 || other.practice_id !== slot.practice_id)
      return []
    const held = parseSchedule(other.schedule)
    const days = held.type === 'nth-weekday' ? undefined : weekdaysOf(held)
    if (JSON.stringify(other.pins) !== pins || !days?.some((d) => taken.includes(d))) return []
    const left = days.filter((d) => !taken.includes(d))
    if (left.length === 0) return [{ id: other.id, data: { enabled: 0 } }]
    const base = held.seasons?.length ? { seasons: held.seasons } : {}
    const next: Schedule = { type: 'days-of-week', days: left, ...base }
    return [{ id: other.id, data: { schedule: JSON.stringify(next) } }]
  })
  return [own, ...others]
}
