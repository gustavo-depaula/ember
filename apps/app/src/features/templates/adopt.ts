import { canonicalize } from '@/content/contentIndex'
import {
  isTemplatePlaceholder,
  type PlanOfLifeTemplateManifest,
  type PlanOfLifeTemplatePlaceholder,
  type PlanOfLifeTemplatePracticeRef,
} from '@/content/manifestTypes'
import { findGroupMemberInSet, getManifest } from '@/content/resolver'
import { type SlotState, useEventStore } from '@/db/events'
import {
  createPracticeWithSlot,
  createProgramCursor,
  updatePractice,
  updateSlot,
} from '@/db/repositories'
import { planSlots } from '@/features/plan-of-life/due'
import { calendarStart, traditionalStart } from '@/features/plan-of-life/program'
import { parseSchedule, type Schedule } from '@/features/plan-of-life/schedule'
import { getToday } from '@/hooks/useToday'
import { transfersForJurisdiction } from '@/lib/missal/loaders'
import { usePreferencesStore } from '@/stores/preferencesStore'

/** What was changed of a practice's days and hour on the template's page. */
export type WhenEdit = Partial<Pick<PlanOfLifeTemplatePracticeRef, 'schedule' | 'time'>>

/**
 * A practice of a template as its page holds it. The edit stays apart from the
 * template's own hour, by which the practice is matched to the rule's.
 */
export type DraftPractice = PlanOfLifeTemplatePracticeRef & { edit?: WhenEdit }

/** A template with what its page changed of it; a manifest is one with nothing changed. */
export type TemplateDraft = Omit<PlanOfLifeTemplateManifest, 'practices' | 'customs'> & {
  practices: (DraftPractice | PlanOfLifeTemplatePlaceholder)[]
  customs?: DraftPractice[]
}

/**
 * What adopting a template would do with each of its practices, by index (a
 * template may list one ref twice, as Opus Dei's two periods of prayer):
 *   - placeholder: named for fidelity, never adopted (the corpus lacks it)
 *   - already: in the rule as it stands
 *   - moves: in the rule, at `slot`, whose hour or days were changed on the page
 *   - replacesId: a sibling of the same `alternativeTo` group is in the rule,
 *     so adopting switches that practice to the tradition's variant
 *   - otherwise a new time with the template's tier
 * `time` and `schedule` are what the rule will hold: the page's edit, else what
 * the rule holds now, else the template's.
 */
export type Proposal =
  | { index: number; placeholder: true }
  | {
      index: number
      placeholder: false
      ref: string
      tier: PlanOfLifeTemplatePracticeRef['tier']
      time?: string
      schedule: Schedule
      slot?: SlotState
      already: boolean
      moves: boolean
      replacesId?: string
    }

export function proposalsOf(template: TemplateDraft, slots: SlotState[]): Proposal[] {
  const inRule = new Set(slots.map((s) => s.practice_id))
  const listed = template.practices.map((p) => {
    if (isTemplatePlaceholder(p)) return undefined
    // Templates name practices by bare id; the plan keeps the canonical one.
    const ref = canonicalize(p.ref, 'practice') ?? p.ref
    const replacesId = inRule.has(ref) ? undefined : findGroupMemberInSet(ref, inRule)
    return { p, ref, replacesId }
  })
  const slotAt = matchSlots(
    listed.map((l) => l && { practiceId: l.replacesId ?? l.ref, time: l.p.time }),
    slots,
  )
  return listed.map((l, index) => {
    if (!l) return { index, placeholder: true }
    const { p, ref, replacesId } = l
    const slot = slotAt.get(index)
    const kept = slot
      ? { time: slot.time ?? undefined, schedule: parseSchedule(slot.schedule) }
      : { time: p.time, schedule: p.schedule }
    const time = p.edit?.time ?? kept.time
    const schedule = p.edit?.schedule ?? kept.schedule
    const moves =
      !!slot && (time !== kept.time || JSON.stringify(schedule) !== JSON.stringify(kept.schedule))
    return {
      index,
      placeholder: false,
      ref,
      tier: p.tier,
      time,
      schedule,
      slot,
      already: !!slot && !moves && !replacesId,
      moves,
      replacesId,
    }
  })
}

/**
 * Which of the rule's slots stands for each listed practice, each slot for one:
 * a practice kept at two hours pairs each with the nearest the template names.
 */
function matchSlots(
  listed: ({ practiceId: string; time?: string } | undefined)[],
  slots: SlotState[],
): Map<number, SlotState> {
  const pairs = listed
    .flatMap((l, index) =>
      slots
        .filter((slot) => slot.practice_id === l?.practiceId)
        .map((slot) => ({ index, slot, apart: minutesApart(l?.time, slot.time) })),
    )
    .sort((a, b) => a.apart - b.apart)
  const matched = new Map<number, SlotState>()
  const taken = new Set<string>()
  for (const { index, slot } of pairs) {
    if (matched.has(index) || taken.has(slot.id)) continue
    matched.set(index, slot)
    taken.add(slot.id)
  }
  return matched
}

function minutesApart(a: string | undefined, b: string | null): number {
  if (!a || !b) return 24 * 60
  const minutes = (time: string) => {
    const [h, m] = time.split(':').map(Number)
    return h * 60 + m
  }
  return Math.abs(minutes(a) - minutes(b))
}

/**
 * The template as adopting it would leave the rule: a practice already kept
 * stands at its own hour and days. `kept` says whether any is.
 */
export function asKept(
  template: TemplateDraft,
  slots: SlotState[],
): { template: TemplateDraft; kept: boolean } {
  const customs = template.customs ?? []
  const all = [...template.practices, ...customs]
  const proposals = proposalsOf({ ...template, practices: all }, slots)
  const standing = <T extends TemplateDraft['practices'][number]>(p: T, index: number): T => {
    const proposal = proposals[index]
    return proposal.placeholder ? p : { ...p, time: proposal.time, schedule: proposal.schedule }
  }
  return {
    template: {
      ...template,
      practices: template.practices.map(standing),
      customs: template.customs?.map((c, i) => standing(c, template.practices.length + i)),
    },
    kept: proposals.some((p) => !p.placeholder && p.slot),
  }
}

/**
 * Adds a template's practices to the rule — only the proposals at `only`'s
 * indexes when given. What the rule already holds changes only in the days and
 * hour edited on the template's page, never in its tier.
 * Returns the slots it added and the practices it added.
 */
export async function adoptTemplate(
  template: TemplateDraft,
  only?: ReadonlySet<number>,
): Promise<{ slotKeys: string[]; added: string[] }> {
  const slotKeys: string[] = []
  const added: string[] = []
  for (const p of proposalsOf(template, planSlots(useEventStore.getState()))) {
    if (p.placeholder || p.already || (only && !only.has(p.index))) continue
    // As picking a form does: the practice stays, with its hours and tier.
    if (p.replacesId) await updatePractice(p.replacesId, { activeVariant: p.ref })
    if (p.slot) {
      if (p.moves) {
        await updateSlot(p.slot.id, {
          time: p.time ?? null,
          schedule: JSON.stringify(p.schedule),
        })
      }
      continue
    }
    const schedule = datedSchedule(p.ref, p.schedule)
    slotKeys.push(
      await createPracticeWithSlot(
        { id: p.replacesId ?? p.ref },
        { tier: p.tier, time: p.time, schedule: JSON.stringify(schedule) },
      ),
    )
    // As joining a program from its own page does.
    if (schedule.type === 'fixed-program') await createProgramCursor(p.ref)
    added.push(p.ref)
  }
  return { slotKeys, added }
}

/** The template with the customs at `chosen`'s indexes joined to its rule, to adopt together. */
export function withCustoms(template: TemplateDraft, chosen: ReadonlySet<number>): TemplateDraft {
  const customs = (template.customs ?? []).filter((_, i) => chosen.has(i))
  return customs.length ? { ...template, practices: [...template.practices, ...customs] } : template
}

/**
 * A template can't write down the day a yearly novena begins, so one kept each
 * year (`standing`) is dated as it's adopted: the next round its feast sets, or
 * the one under way.
 */
function datedSchedule(ref: string, schedule: Schedule): Schedule {
  if (schedule.type !== 'fixed-program' || !schedule.standing) return schedule
  const program = getManifest(ref)?.program
  if (!program?.ends) return schedule
  const today = getToday()
  const transfers = transfersForJurisdiction(usePreferencesStore.getState().jurisdiction)
  const startDate =
    traditionalStart(program, today, transfers) ?? calendarStart(program, today, transfers)
  return startDate ? { ...schedule, totalDays: program.totalDays, startDate } : schedule
}
