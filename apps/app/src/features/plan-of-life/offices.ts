import { getHourSelect } from '@/content/pins'
import { loadFlow } from '@/content/resolver'
import { useEventStore } from '@/db/events'
import {
  createPracticeWithSlots,
  deleteSlot,
  getSlotsForPractice,
  unarchivePractice,
  updateSlots,
} from '@/db/repositories'
import type { Tier } from '@/db/schema'

import { planSlots } from './due'
import { resyncReminders } from './hooks'
import type { Schedule } from './schedule'

/**
 * The Offices kept hour by hour, each a practice whose flow picks its hour.
 * `hours` are the ones a newcomer to the Office may begin with.
 */
export const offices = [
  {
    key: 'lh',
    practiceId: 'practice/liturgy-of-the-hours',
    hours: ['lauds', 'vespers', 'compline'],
  },
  {
    key: 'da',
    practiceId: 'practice/breviary-divino-afflatu',
    hours: ['Laudes', 'Vespera', 'Completorium'],
  },
  {
    key: 'mon',
    practiceId: 'practice/breviary-monastic',
    hours: ['Laudes', 'Vespera', 'Completorium'],
  },
  {
    key: 'bvm',
    practiceId: 'practice/breviary-little-office-bvm',
    hours: ['Laudes', 'Vespera', 'Completorium'],
  },
] as const

export type Office = (typeof offices)[number]
export type OfficeKey = Office['key']

/** An Office's hours, in the day's order, each with its own time. */
export async function officeHours(practiceId: string) {
  const select = getHourSelect(await loadFlow(practiceId))
  if (!select) return []
  return select.options
    .filter((o) => o.pin !== false)
    .map((o) => ({ id: o.id, label: o.label, time: o.time, as: select.as }))
}

/** The hours of an Office the plan keeps, by the hour each slot pins. */
export function keptHours(
  slots: { practice_id: string; pins?: Record<string, string> }[],
  practiceId: string,
) {
  return slots
    .filter((s) => s.practice_id === practiceId)
    .flatMap((s) => Object.values(s.pins ?? {}))
}

/**
 * Makes the plan keep exactly these hours of an Office, one slot each, pinned
 * and timed: hours newly chosen are added, hours let go leave the plan, and the
 * ones still kept keep their slot — with whatever time the person gave it.
 */
export async function setOfficeHours(practiceId: string, hourIds: readonly string[]) {
  const slots = planSlots(useEventStore.getState()).filter((s) => s.practice_id === practiceId)
  const hours = await officeHours(practiceId)
  const kept = new Set(slots.flatMap((s) => Object.values(s.pins ?? {})))
  const added = hours.filter((h) => hourIds.includes(h.id) && !kept.has(h.id))
  const keys = added.length
    ? await createPracticeWithSlots(
        { id: practiceId, activeVariant: practiceId },
        added.map((h) => ({ tier: 'essential', time: h.time, pins: { [h.as]: h.id } })),
      )
    : []
  for (const s of slots) {
    if (!Object.values(s.pins ?? {}).some((id) => hourIds.includes(id))) await deleteSlot(s.id)
  }
  resyncReminders()
  return keys
}

export type JoiningHour = { id: string; time: string }

/**
 * Brings an Office into the plan with these hours. One that was in it before
 * keeps its slots, and with them what was prayed: a chosen hour takes its old
 * slot back at the new time and days, and the rest stay switched off.
 */
export async function joinOffice(
  practiceId: string,
  { hours, schedule, tier }: { hours: JoiningHour[]; schedule: Schedule; tier: Tier },
) {
  const as = getHourSelect(await loadFlow(practiceId))?.as
  if (!as) throw new Error(`${practiceId} has no hours`)
  const before = getSlotsForPractice(practiceId)
  const days = JSON.stringify(schedule)
  const free = new Set(before)
  const placed = hours.map((hour) => {
    // A slot with no hour of its own, from before offices had them, becomes the first new one.
    const slot =
      before.find((s) => free.has(s) && s.pins?.[as] === hour.id) ??
      before.find((s) => free.has(s) && !s.pins)
    if (slot) free.delete(slot)
    return { hour, slot }
  })
  const added = placed.filter(({ slot }) => !slot).map(({ hour }) => hour)
  // Unarchiving switches every slot on, so what each becomes is written after it.
  if (added.length)
    await createPracticeWithSlots(
      { id: practiceId, activeVariant: practiceId },
      added.map((h) => ({ tier, time: h.time, schedule: days, pins: { [as]: h.id } })),
    )
  else if (useEventStore.getState().practices.get(practiceId)?.archived)
    await unarchivePractice(practiceId)
  await updateSlots([
    ...placed.flatMap(({ hour, slot }) =>
      slot
        ? [
            {
              id: slot.id,
              data: { enabled: 1, time: hour.time, schedule: days, pins: { [as]: hour.id } },
            },
          ]
        : [],
    ),
    ...[...free].map((s) => ({ id: s.id, data: { enabled: 0 } })),
  ])
}
