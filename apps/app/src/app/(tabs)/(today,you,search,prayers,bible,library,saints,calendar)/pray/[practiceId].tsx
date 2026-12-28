import { Redirect, useLocalSearchParams } from 'expo-router'
import { getManifest } from '@/content/resolver'
import { PracticeFlow } from '@/features/practices/components/PracticeFlow'
import { practiceHref } from '@/features/practices/practiceHref'
import { ViewedDayContext } from '@/hooks/useToday'

export default function PrayScreen() {
  const { practiceId, programDay, slotKey, read, dayDate } = useLocalSearchParams<{
    practiceId: string
    programDay?: string
    slotKey?: string
    // Opened to read ahead, not to pray: no Amen, so nothing is logged.
    read?: string
    // The day prayed for, when not today: a missed program day prayed late, or
    // the day Today's scrubber had moved to. Its Amen logs that date.
    dayDate?: string
  }>()
  // A novena or course asked for by name alone, as a link from the website does:
  // which day to pray is for its page of days to say. Only its days there, and
  // the plan's own rows, open the prayer.
  if (practiceId && programDay === undefined && !slotKey && getManifest(practiceId)?.program) {
    return <Redirect href={practiceHref(practiceId)} />
  }
  const parsedProgramDay = programDay !== undefined ? Number(programDay) : undefined
  return (
    // The native stack can omit query params from screenLayout. Use the same
    // local date for the reader's caption, its content and its completion.
    <ViewedDayContext.Provider value={dayDate}>
      <PracticeFlow
        key={practiceId}
        practiceId={practiceId ?? ''}
        programDay={parsedProgramDay}
        slotKey={slotKey}
        readOnly={read === '1'}
        dayDate={dayDate}
      />
    </ViewedDayContext.Provider>
  )
}
