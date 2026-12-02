import type { Act, EmberSeason, Occurrence } from '@ember/holy-cards'
import { addDays, format } from 'date-fns'

import { canonicalize, getEntry } from '@/content/contentIndex'
import type { DayPrayer, LiturgicalAct, PracticeManifest } from '@/content/manifestTypes'
import { getManifest } from '@/content/resolver'
import { type EventStoreState, resolveCompletions, type SlotState } from '@/db/events'
import type { Completion } from '@/db/schema'
import { isBackfill, prayedIdOf } from '@/features/plan-of-life/completion'
import { programFinishedOn, programRounds } from '@/features/plan-of-life/program'
import { parseSchedule } from '@/features/plan-of-life/schedule'
import { isSlotApplicableOnDate } from '@/features/plan-of-life/utils'
import type { LiturgicalSeason } from '@/lib/liturgical'

/** Whether praying `practiceId` is attending Mass or praying the Office. */
function catalogActOf(practiceId: string): LiturgicalAct | undefined {
  const id = canonicalize(practiceId, 'practice')
  return id ? getEntry(id)?.liturgicalAct : undefined
}

/**
 * The Masses and Offices among `completions` — the acts the Mass and Office
 * doors read — judged by what was prayed, not the plan practice it was logged
 * under. Backfilled days aren't prayers the user marked, so they never count.
 */
export function liturgicalActs(
  completions: Iterable<Completion>,
  actOf: (practiceId: string) => LiturgicalAct | undefined = catalogActOf,
): Act[] {
  const acts: Act[] = []
  for (const c of completions) {
    if (isBackfill(c)) continue
    const kind = actOf(prayedIdOf(c))
    if (kind) acts.push({ kind, date: c.date })
  }
  return acts
}

function catalogDayPrayerOf(practiceId: string): DayPrayer | undefined {
  const id = canonicalize(practiceId, 'practice')
  return id ? getEntry(id)?.dayPrayer : undefined
}

/** The three prayers along the day that, all prayed, keep it as the rosary alone does. */
export const dayPrayers: readonly Exclude<DayPrayer, 'rosary'>[] = ['offering', 'midday', 'examen']

/**
 * Which of the day's prayers — the morning offering, the midday prayer, the
 * examination of conscience and the rosary, in any of their forms — were
 * prayed on each date. Backfilled days aren't prayers the user marked, so they
 * never count.
 */
export function dayPrayersByDate(
  completions: Iterable<Completion>,
  prayerOf: (practiceId: string) => DayPrayer | undefined = catalogDayPrayerOf,
): Map<string, Set<DayPrayer>> {
  const byDate = new Map<string, Set<DayPrayer>>()
  for (const c of completions) {
    if (isBackfill(c)) continue
    const prayer = prayerOf(prayedIdOf(c))
    if (prayer) byDate.set(c.date, (byDate.get(c.date) ?? new Set()).add(prayer))
  }
  return byDate
}

/** Whether a day's prayers keep it: the rosary, or all three along the day. */
export function dayKept(prayed: ReadonlySet<DayPrayer>): boolean {
  return prayed.has('rosary') || dayPrayers.every((p) => prayed.has(p))
}

/** The days kept with the rosary or with all three: each counts as the Office does. */
export function prayedDayActs(completions: Iterable<Completion>): Act[] {
  return [...dayPrayersByDate(completions)]
    .filter(([, prayed]) => dayKept(prayed))
    .map(([date]) => ({ kind: 'prayedDay', date }))
}

export type Plan = Pick<
  EventStoreState,
  'slots' | 'cursors' | 'completions' | 'completionsByPractice'
>

/**
 * The novenas in the plan finished well enough to give the card each names,
 * dated the day each settled, with the card each gives. Read from the program's
 * current run: a novena begun again forgets the run before, whose card was by
 * then redeemed or lapsed. Backfilled days aren't prayers, so they never count.
 */
export function novenaActs(
  plan: Plan,
  today: Date,
  manifestOf: (practiceId: string) => PracticeManifest | undefined = getManifest,
): { acts: Act[]; cards: Record<string, string[]> } {
  const acts: Act[] = []
  const cards: Record<string, string[]> = {}
  const seen = new Set<string>()
  for (const slot of plan.slots.values()) {
    const practiceId = slot.practice_id
    if (seen.has(practiceId)) continue
    seen.add(practiceId)
    const manifest = manifestOf(practiceId)
    if (!manifest?.program || manifest.program.days || !manifest.holyCard) continue
    const prayed = resolveCompletions(plan.completionsByPractice.get(practiceId), plan.completions)
      .filter((c) => !isBackfill(c))
      .map((c) => c.date)
    const date = programFinishedOn({
      program: manifest.program,
      schedule: parseSchedule(slot.schedule),
      cursor: plan.cursors.get(`program/${practiceId}`) ?? null,
      completionDatesAsc: [...new Set(prayed)].sort(),
      today,
    })
    if (!date) continue
    acts.push({ kind: 'novenaFinished', novena: practiceId, date })
    cards[practiceId] = [manifest.holyCard].flat()
  }
  return { acts, cards }
}

/**
 * The dates a practice was prayed. A day ticked afterwards — from the
 * checklist, or on a day the date scrubber went back to — counts as the others
 * do; a day a program filled in after missing it doesn't.
 */
export function daysKept(
  plan: Pick<Plan, 'completions' | 'completionsByPractice'>,
  practiceId: string,
): Set<string> {
  return new Set(
    resolveCompletions(plan.completionsByPractice.get(practiceId), plan.completions)
      .filter((c) => !isBackfill(c))
      .map((c) => c.date),
  )
}

/** How many of a round's days were kept. */
export function roundDaysKept(plan: Plan, practiceId: string, days: string[]): number {
  const kept = daysKept(plan, practiceId)
  return days.filter((d) => kept.has(d)).length
}

/**
 * The rounds kept whole of the plan's programs dated by a rule (the Ember
 * days), each dated its last day, with the card each round gives. A card
 * unredeemed lapses within days, so the rounds listed around today are enough.
 */
export function roundActs(
  plan: Plan,
  today: Date,
  manifestOf: (practiceId: string) => PracticeManifest | undefined = getManifest,
): { acts: Act[]; cards: Record<string, string> } {
  const todayStr = format(today, 'yyyy-MM-dd')
  const acts: Act[] = []
  const cards: Record<string, string> = {}
  // A round is kept by marking its days, in the plan or not.
  for (const practiceId of plan.completionsByPractice.keys()) {
    const program = manifestOf(practiceId)?.program
    if (!program?.days) continue
    Object.assign(cards, program.holyCard)
    for (const round of programRounds(program, today)) {
      const last = round.days.at(-1) as string
      if (last > todayStr || roundDaysKept(plan, practiceId, round.days) < round.days.length)
        continue
      acts.push({ kind: 'emberDaysFinished', ember: round.key as EmberSeason, date: last })
    }
  }
  return { acts, cards }
}

/**
 * The plan's devotions that give holy cards one after another (a lineage: the
 * Rosary, the Angelus…), with each day their slots scheduled, kept or not. A
 * form counts toward its group's primary, whose manifest names the cards.
 * Days count from the first the devotion was prayed; today counts once kept.
 * The day's calendar isn't to hand, so a holy-days-of-obligation slot
 * schedules nothing here; the season is, and keeps a Lent-only slot to Lent.
 */
export function lineageOccurrences(
  plan: Pick<Plan, 'slots' | 'completions' | 'completionsByPractice'>,
  today: Date,
  seasonOf: (day: Date) => LiturgicalSeason,
  manifestOf: (practiceId: string) => PracticeManifest | undefined = getManifest,
): { occurrences: Occurrence[]; lineages: Record<string, string[]> } {
  const lineages: Record<string, string[]> = {}
  const slots = new Map<string, SlotState[]>()
  const kept = new Map<string, Set<string>>()
  for (const slot of plan.slots.values()) {
    if (!slot.enabled) continue
    const manifest = manifestOf(slot.practice_id)
    if (!manifest || manifest.program) continue
    const owner = manifest.alternativeTo?.id ?? slot.practice_id
    const cards = manifestOf(owner)?.holyCard
    if (!cards) continue
    lineages[owner] = [cards].flat()
    slots.set(owner, [...(slots.get(owner) ?? []), slot])
    const days = kept.get(owner) ?? new Set<string>()
    for (const d of daysKept(plan, slot.practice_id)) days.add(d)
    kept.set(owner, days)
  }

  const todayStr = format(today, 'yyyy-MM-dd')
  const occurrences: Occurrence[] = []
  for (const [owner, ownSlots] of slots) {
    const days = kept.get(owner) ?? new Set<string>()
    const first = [...days].sort()[0]
    if (!first) continue
    for (let d = new Date(`${first}T00:00:00`); ; d = addDays(d, 1)) {
      const date = format(d, 'yyyy-MM-dd')
      const isKept = days.has(date)
      if (date > todayStr || (date === todayStr && !isKept)) break
      const ctx = { season: seasonOf(d) }
      if (isKept || ownSlots.some((s) => isSlotApplicableOnDate(s, date, ctx)))
        occurrences.push({ practice: owner, date, kept: isKept })
    }
  }
  return { occurrences, lineages }
}
