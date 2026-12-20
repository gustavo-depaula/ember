import { Redirect, useLocalSearchParams } from 'expo-router'
import { getManifest } from '@/content/resolver'
import { PracticeFlow } from '@/features/practices/components/PracticeFlow'
import { practiceHref } from '@/features/practices/practiceHref'

export default function PrayScreen() {
  const { practiceId, programDay, slotKey, read, dayDate } = useLocalSearchParams<{
    practiceId: string
    programDay?: string
    slotKey?: string
    // Opened to read ahead, not to pray: no Amen, so nothing is logged.
    read?: string
    // The day prayed for, when not today: a missed program day prayed late, or
    // the day Today's scrubber had moved to. The page is that day's (the tab
    // stack provides it as the viewed day), and its Amen logs that date.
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
    // Keyed so switching variant in place (setParams) starts the flow fresh.
    <PracticeFlow
      key={practiceId}
      practiceId={practiceId ?? ''}
      programDay={parsedProgramDay}
      slotKey={slotKey}
      readOnly={read === '1'}
      dayDate={dayDate}
    />
  )
}
