import { addMonths, subMonths } from 'date-fns'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Text, XStack, YStack } from 'tamagui'

import {
  AnimatedPressable,
  ScreenLayout,
  SectionDivider,
  Split,
  Typography,
  useWidthClass,
} from '@/components'
import { useMonthCelebrationMap, useYearCalendar } from '@/features/calendar'
import { CalendarGrid, DayDetail, WallCalendar } from '@/features/calendar/components'
import { useDayChoice, useToday } from '@/hooks/useToday'
import { formatLocalized } from '@/lib/i18n/dateLocale'
import { getCelebrationsForDate } from '@/lib/liturgical'

export default function CalendarScreen() {
  const { t } = useTranslation()
  const { medium, expanded } = useWidthClass()
  const now = useToday()
  // Until a month or day is picked, the calendar opens on today; a pick lapses
  // back to it with the day, as Today's scrubber does.
  const [picked, setPicked] = useDayChoice<{ year: number; month: number; day?: number }>()
  const current = picked ?? { year: now.getFullYear(), month: now.getMonth() + 1 }
  const selectedDay = picked ? picked.day : now.getDate()
  const setSelectedDay = (day: number) =>
    setPicked({ year: current.year, month: current.month, day })

  const { data: calendar, isError: calendarError, refetch } = useYearCalendar(current.year)
  const celebrationMap = useMonthCelebrationMap(current.year, current.month)

  const selectedDayCalendar = useMemo(() => {
    if (!selectedDay || !calendar) return undefined
    return getCelebrationsForDate(calendar, new Date(current.year, current.month - 1, selectedDay))
  }, [calendar, current.year, current.month, selectedDay])

  const goToPrev = () => {
    const prev = subMonths(new Date(current.year, current.month - 1), 1)
    setPicked({ year: prev.getFullYear(), month: prev.getMonth() + 1 })
  }

  const goToNext = () => {
    const next = addMonths(new Date(current.year, current.month - 1), 1)
    setPicked({ year: next.getFullYear(), month: next.getMonth() + 1 })
  }

  const monthLabel = formatLocalized(new Date(current.year, current.month - 1), 'MMMM yyyy')

  const Grid = medium ? WallCalendar : CalendarGrid
  const month = (
    <YStack gap="$md">
      <XStack justifyContent="space-between" alignItems="center" paddingHorizontal="$md">
        <AnimatedPressable
          onPress={goToPrev}
          accessibilityRole="button"
          accessibilityLabel={t('a11y.prevMonth')}
        >
          <Text fontFamily="$body" fontSize="$3" color="$accent" padding="$sm">
            ‹
          </Text>
        </AnimatedPressable>

        <Text fontFamily="$heading" fontSize="$3" color="$color" textTransform="capitalize">
          {monthLabel}
        </Text>

        <AnimatedPressable
          onPress={goToNext}
          accessibilityRole="button"
          accessibilityLabel={t('a11y.nextMonth')}
        >
          <Text fontFamily="$body" fontSize="$3" color="$accent" padding="$sm">
            ›
          </Text>
        </AnimatedPressable>
      </XStack>

      {calendarError && (
        <XStack
          marginHorizontal="$md"
          paddingVertical="$sm"
          paddingHorizontal="$md"
          borderRadius="$md"
          borderWidth={1}
          borderColor="$borderColor"
          backgroundColor="$backgroundSurface"
          alignItems="center"
          gap="$sm"
        >
          <Text flex={1} fontFamily="$body" fontSize="$2" color="$colorSecondary">
            {t('calendar.loadError')}
          </Text>
          <AnimatedPressable
            onPress={() => refetch()}
            accessibilityRole="button"
            accessibilityLabel={t('common.retry')}
            hitSlop={8}
          >
            <Text fontFamily="$heading" fontSize="$2" color="$accent">
              {t('common.retry')}
            </Text>
          </AnimatedPressable>
        </XStack>
      )}

      <Grid
        year={current.year}
        month={current.month}
        celebrations={celebrationMap}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
      />
    </YStack>
  )

  return (
    <ScreenLayout measure="wide">
      <YStack gap="$md" paddingVertical="$lg">
        <Typography variant="sacred-title" fontSize="$5" color="$accent" textAlign="center">
          {t('calendar.title')}
        </Typography>

        {expanded ? (
          // The wall calendar of the website: the month, and its chosen day beside it.
          <Split
            asideSide="right"
            asideWidth={300}
            gap={40}
            aside={<DayDetail day={selectedDayCalendar} />}
          >
            {month}
          </Split>
        ) : (
          <>
            {month}
            <SectionDivider />
            <DayDetail day={selectedDayCalendar} />
          </>
        )}
      </YStack>
    </ScreenLayout>
  )
}
