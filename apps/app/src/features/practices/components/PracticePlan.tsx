import { useMutation } from '@tanstack/react-query'
import { addDays, format, parseISO } from 'date-fns'
import { useRouter } from 'expo-router'
import type { TFunction } from 'i18next'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { findGroupMemberInSet } from '@/content/resolver'
import type { PracticeManifest } from '@/content/types'
import { useEventStore } from '@/db/events'
import { createProgramCursor } from '@/db/repositories'
import {
  useCreatePractice,
  useEnableSlotsForPractice,
  useSlotsForPractice,
  useUpdateSlot,
} from '@/features/plan-of-life'
import {
  AddHoursSheet,
  AddSheet,
  type OfferedHour,
} from '@/features/plan-of-life/components/AddSheet'
import { defaultSlotOf, nextHalfHour } from '@/features/plan-of-life/defaultSlot'
import { autoPinForPlan, resyncReminders } from '@/features/plan-of-life/hooks'
import { type JoiningHour, joinOffice, officeHours } from '@/features/plan-of-life/offices'
import { selectEnrollmentSchedule } from '@/features/plan-of-life/program'
import { scheduleDaysLabel } from '@/features/plan-of-life/ruleString'
import { normalizeSchedule, parseSchedule, type Schedule } from '@/features/plan-of-life/schedule'
import { localizeContent } from '@/lib/i18n'
import { formatLocalized } from '@/lib/i18n/dateLocale'

/**
 * A practice's place in the plan of life: whether it (or a sibling variant) is
 * already there, and how to add it. Adding opens `<PracticePlanEditor>`, which
 * asks the days and hour it joins with, or which hours of an office; nothing
 * is written until it is confirmed. A program keeps its own days, so it is asked
 * only the hour; once enrolled its day list opens — unless that page is where it
 * was added from (`openOnBegin: false`).
 */
export function usePracticePlan(
  manifest: PracticeManifest | undefined,
  { openOnBegin = true }: { openOnBegin?: boolean } = {},
) {
  const router = useRouter()
  // Routes carry the bare id ("rosary") while the plan keys practices by the
  // canonical one ("practice/rosary"); reading the plan by the bare id missed
  // the practice entirely and every "Add to plan" added it again.
  const planId = manifest?.id ?? ''
  const slots = useSlotsForPractice(planId)
  const firstSlot = slots[0]
  const isDirectlyInPlan = slots.some((s) => s.enabled === 1)

  const practices = useEventStore((s) => s.practices)
  const groupMemberInPlan = useMemo(() => {
    if (!planId || isDirectlyInPlan) return undefined
    const activeIds = new Set<string>()
    for (const [id, p] of practices) {
      if (!p.archived) activeIds.add(id)
    }
    return findGroupMemberInSet(planId, activeIds)
  }, [planId, isDirectlyInPlan, practices])

  const createPractice = useCreatePractice()
  const updateSlot = useUpdateSlot()
  const enableSlots = useEnableSlotsForPractice()
  const [asking, setAsking] = useState<Asking>()
  // The sheet slides away with what it was asking still on it.
  const [open, setOpen] = useState(false)

  const join = useMutation({
    mutationFn: (joining: Parameters<typeof joinOffice>[1]) => joinOffice(planId, joining),
    onSuccess: () => {
      resyncReminders()
      autoPinForPlan(planId)
    },
  })

  // An office asks which of its hours; any other practice, its days and hour.
  const ask = useMutation({
    mutationFn: () => officeHours(planId),
    onSuccess: (hours) => {
      const kept = slots.find((s) => s.pins) ?? firstSlot
      const schedule = kept
        ? parseSchedule(kept.schedule)
        : normalizeSchedule(slotDefaults?.schedule ?? { type: 'daily' })
      const tier = kept?.tier ?? ownSlot.tier
      if (hours.length > 0) {
        setAsking({
          kind: 'hours',
          schedule,
          hours: hours.map((h) => {
            const before = slots.find((s) => s.pins?.[h.as] === h.id)
            return {
              id: h.id,
              label: h.label,
              time: before?.time ?? h.time ?? nextHalfHour(),
              kept: !!before,
            }
          }),
          add: (joining) => join.mutate({ ...joining, tier }),
        })
      } else {
        setAsking({
          kind: 'when',
          schedule,
          time: firstSlot?.time ?? ownSlot.time,
          add: (when) => {
            const data = { schedule: JSON.stringify(when.schedule), time: when.time }
            if (!firstSlot)
              return createPractice.mutate({
                id: planId,
                activeVariant: planId,
                slot: { ...ownSlot, ...data },
              })
            updateSlot.mutate(
              { id: firstSlot.id, data },
              { onSuccess: () => enableSlots.mutate(planId) },
            )
          },
        })
      }
      setOpen(true)
    },
  })

  const slotDefaults = manifest?.defaults?.slots?.[0]
  const ownSlot = defaultSlotOf(manifest)

  function openProgram() {
    router.push({ pathname: '/practices/[manifestId]/program', params: { manifestId: planId } })
  }

  // `startDate` is the day a program kept to the calendar begins — ahead of
  // today for one joined before its feast. A program that waits, or keeps its
  // own days of the month, has no start to choose.
  // `standing` joins it for every time the calendar brings it round; otherwise
  // a program dated by a rule is joined for the one round beginning `startDate`.
  function enrollment(
    program: NonNullable<PracticeManifest['program']>,
    startDate?: string,
    standing = false,
  ): Schedule {
    const enrolled = selectEnrollmentSchedule(
      program.progressPolicy,
      normalizeSchedule(slotDefaults?.schedule ?? { type: 'daily' }),
      program.totalDays,
      startDate ?? format(new Date(), 'yyyy-MM-dd'),
    )
    return {
      ...enrolled,
      ...(standing ? { standing: true } : {}),
      ...(enrolled.type === 'ember-days' && !standing ? { only: startDate } : {}),
    }
  }

  function beginProgram(schedule: Schedule, time: string) {
    const data = { schedule: JSON.stringify(schedule), time }
    const onSuccess = async () => {
      await createProgramCursor(planId)
      if (openOnBegin) openProgram()
    }
    // A program begun before left its slot behind: it takes the program's
    // calendar as it's switched on. Left on its old rule, a novena's days would
    // only advance by prayers, and a day missed would never show.
    if (firstSlot) {
      updateSlot.mutate(
        { id: firstSlot.id, data },
        { onSuccess: () => enableSlots.mutate(planId, { onSuccess }) },
      )
      return
    }
    createPractice.mutate({ id: planId, slot: { ...ownSlot, ...data } }, { onSuccess })
  }

  function addToPlan({ startDate, standing }: { startDate?: string; standing?: boolean } = {}) {
    if (!planId || !manifest) return
    const { program } = manifest
    if (program) {
      // Its days are the program's own; only the hour is asked.
      const schedule = enrollment(program, startDate, standing)
      setAsking({
        kind: 'when',
        schedule,
        time: firstSlot?.time ?? ownSlot.time,
        programLength: program.totalDays,
        add: ({ time }) => beginProgram(schedule, time),
      })
      return setOpen(true)
    }
    // Several times of its own, set up before, come back as they were.
    const hasHours = slots.some((s) => s.pins)
    if (slots.length > 1 && !hasHours) return enableSlots.mutate(planId)
    ask.mutate()
  }

  return {
    isProgram: !!manifest?.program,
    openProgram,
    isInPlan: isDirectlyInPlan || !!groupMemberInPlan,
    /** The id the plan knows this practice by — a sibling variant's when that one was added. */
    planPracticeId: groupMemberInPlan ?? planId,
    addToPlan,
    name: manifest ? localizeContent(manifest.name) : '',
    asking,
    isAsking: open,
    closeAsking: () => setOpen(false),
  }
}

type When = { schedule: Schedule; time: string }
type Asking =
  | {
      kind: 'when'
      schedule: Schedule
      time?: string
      /** How many days a program has; absent for any other practice. */
      programLength?: number
      add: (when: When) => void
    }
  | {
      kind: 'hours'
      schedule: Schedule
      hours: OfferedHour[]
      add: (joining: { schedule: Schedule; hours: JoiningHour[] }) => void
    }

/** A program's days as its sheet tells them: its dates when it has them, else its length and rule. */
function programDays(schedule: Schedule, count: number, t: TFunction): string {
  if (schedule.type === 'fixed-program') {
    const start = parseISO(schedule.startDate)
    const say = (date: Date) => formatLocalized(date, t('program.dateFormat'))
    return t('program.daysFromTo', { count, from: say(start), to: say(addDays(start, count - 1)) })
  }
  const monthly = schedule.type === 'nth-weekday' || schedule.type === 'day-of-month'
  const length = t(monthly ? 'program.durationMonths' : 'program.durationDays', { count })
  return [length, scheduleDaysLabel(schedule, t)].filter(Boolean).join(' · ')
}

/** Asks how a practice joins the rule: its days and hour, a program's hour, or an office's hours. */
export function PracticePlanEditor({ plan }: { plan: ReturnType<typeof usePracticePlan> }) {
  const { t } = useTranslation()
  const { asking } = plan
  if (!asking) return undefined
  const sheet = {
    open: plan.isAsking,
    onClose: plan.closeAsking,
    title: plan.name,
    schedule: asking.schedule,
  }
  if (asking.kind === 'hours')
    return (
      <AddHoursSheet
        {...sheet}
        hours={asking.hours}
        onConfirm={(joining) => {
          asking.add(joining)
          plan.closeAsking()
        }}
      />
    )
  return (
    <AddSheet
      {...sheet}
      time={asking.time}
      ownDays={
        asking.programLength ? programDays(asking.schedule, asking.programLength, t) : undefined
      }
      onConfirm={(when) => {
        asking.add(when)
        plan.closeAsking()
      }}
    />
  )
}
