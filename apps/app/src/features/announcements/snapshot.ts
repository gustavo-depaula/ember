import Constants from 'expo-constants'
import { Platform } from 'react-native'

import { getManifest } from '@/content/resolver'
import { type EventStoreState, useEventStore } from '@/db/events'
import { planSlots } from '@/features/plan-of-life/due'
import { programCursor, projectProgramAtDate } from '@/features/plan-of-life/program'
import { parseSchedule } from '@/features/plan-of-life/schedule'
import { sortedCompletionDates } from '@/features/plan-of-life/utils'
import i18n from '@/lib/i18n'

import { practicesAsked, type Snapshot } from './audience'
import type { Announcement, ProgramState } from './types'

// Joined is a place in the plan; finished, every day of the round prayed. A
// program left out of the plan, or never begun, counts as not joined.
function programState(state: EventStoreState, practiceId: string, today: Date): ProgramState {
  const slot = planSlots(state).find((s) => s.practice_id === practiceId)
  const program = getManifest(practiceId)?.program
  if (!slot) return 'not-joined'
  if (!program) return 'joined'
  const schedule = parseSchedule(slot.schedule)
  const projection = projectProgramAtDate({
    program,
    schedule,
    cursor: programCursor(program, schedule, state.cursors.get(`program/${practiceId}`), today),
    completionDatesAsc: sortedCompletionDates(
      state.completionsByPractice.get(practiceId),
      state.completions,
    ),
    realToday: today,
    targetDate: today,
  })
  return projection.isComplete ? 'finished' : 'joined'
}

/** This person and device as the audiences of `announcements` ask about them, now. */
export function takeSnapshot(announcements: Announcement[], now: Date): Snapshot {
  const state = useEventStore.getState()
  return {
    language: i18n.language,
    platform: Platform.OS,
    version: Constants.expoConfig?.version ?? '',
    now: now.getTime(),
    programs: Object.fromEntries(
      practicesAsked(announcements).map((id) => [id, programState(state, id, now)]),
    ),
    planPractices: new Set(planSlots(state).map((s) => s.practice_id)),
  }
}
