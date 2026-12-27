import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { XStack, YStack } from 'tamagui'

import { Typography } from '@/components'
import { dayKeys } from '@/config/constants'

import { nextHalfHour } from '../defaultSlot'
import { phrasing } from '../phrasing'
import { formatSlotTime, scheduleDaysLabel } from '../ruleString'
import { type Schedule, toggleWeekday, weekdaysOf } from '../schedule'
import { beadJoin, railWidth } from './BeadRow'
import { InlineEdit } from './InlineEdit'
import { Stamp, TimeWheel } from './RuleSheets'

type Field = 'days' | 'time'

/**
 * Which line of a string of beads has its days or hour open to change. While
 * one is open the lines keep the order they were in, so a bead whose hour is
 * being turned doesn't run from under the finger; closing it lets them settle.
 */
export function useWhenInPlace<T>(items: T[], idOf: (item: T) => string) {
  const [editing, setEditing] = useState<{ id: string; field: Field; order: string[] }>()
  const place = (item: T) => {
    const at = editing ? editing.order.indexOf(idOf(item)) : 0
    return at === -1 ? Number.POSITIVE_INFINITY : at
  }
  const ordered = editing ? [...items].sort((a, b) => place(a) - place(b)) : items
  return {
    ordered,
    fieldOf: (id: string) => (editing?.id === id ? editing.field : undefined),
    open: (id: string, field: Field | undefined) =>
      setEditing(field && { id, field, order: ordered.map(idOf) }),
  }
}

/** A line's days and hour, each opening `WhenPanel` under the line. */
export function WhenLinks({
  testID,
  name,
  schedule,
  time,
  field,
  onOpen,
}: {
  testID: string
  name: string
  schedule: Schedule
  time?: string
  field?: Field
  onOpen: (field: Field | undefined) => void
}) {
  const { t, i18n } = useTranslation()
  const movable = weekdaysOf(schedule) !== undefined
  // An every-day prayer names its days only while they can be changed.
  const days = scheduleDaysLabel(schedule, t) ?? (field ? t('rule.everyDay') : undefined)
  const hour = time ? formatSlotTime(time, i18n.language) : phrasing(i18n.language).noTime
  return (
    <XStack alignItems="center" gap="$sm" minHeight={44}>
      {/* A feast's or a date's days aren't its to move. */}
      {days && !movable ? (
        <Typography tone="muted" fontSize={15}>
          {days}
        </Typography>
      ) : null}
      {days && movable ? (
        <InlineEdit
          testID={`when-days-${testID}`}
          label={days}
          a11y={t('a11y.reminderDay', { name, day: days })}
          open={field !== undefined}
          onPress={() => onOpen(field ? undefined : 'days')}
        />
      ) : null}
      <InlineEdit
        testID={`when-time-${testID}`}
        label={hour}
        a11y={t('a11y.reminderTime', { name, time: hour })}
        open={field === 'time'}
        onPress={() => onOpen(field === 'time' ? undefined : 'time')}
      />
    </XStack>
  )
}

/** Under a line: its weekdays, and the wheel while its hour is turned. */
export function WhenPanel({
  index,
  hue,
  last,
  schedule,
  time,
  field,
  onOpen,
  onChange,
}: {
  index: number
  hue: string
  last: boolean
  /** Absent when only the hour is the line's own. */
  schedule?: Schedule
  time?: string
  field: Field
  onOpen: (field: Field | undefined) => void
  onChange: (change: { schedule?: Schedule; time?: string }) => void
}) {
  const days = schedule && weekdaysOf(schedule)
  return (
    <XStack>
      {/* The string runs on beside the panel to the next bead. */}
      {last ? null : (
        <YStack
          position="absolute"
          top={0}
          bottom={0}
          left={beadJoin(index) - 0.65}
          width={1.3}
          backgroundColor={hue}
          opacity={0.55}
        />
      )}
      <YStack flex={1} paddingLeft={railWidth} paddingBottom="$sm">
        {schedule && days ? (
          <WeekdayRow
            selected={days}
            onPress={(day) => onChange({ schedule: toggleWeekday(schedule, day) })}
          />
        ) : null}
        {field === 'time' ? (
          <TimeWheel
            value={time ?? nextHalfHour()}
            onChange={(next) => onChange({ time: next })}
            onDone={() => onOpen(days ? 'days' : undefined)}
          />
        ) : null}
      </YStack>
    </XStack>
  )
}

/** The week in one line, its chosen days inked; it narrows to the room it has. */
export function WeekdayRow({
  selected,
  onPress,
}: {
  selected: number[]
  onPress: (day: number) => void
}) {
  const { t } = useTranslation()
  return (
    <XStack justifyContent="center" gap={2}>
      {dayKeys.map((key, day) => (
        <YStack key={key} flex={1} maxWidth={44}>
          <Stamp
            role="checkbox"
            narrow
            testID={`when-weekday-${day}`}
            label={t(`day.${key}`).charAt(0)}
            a11yLabel={t(`day.${key}`)}
            selected={selected.includes(day)}
            onPress={() => onPress(day)}
          />
        </YStack>
      ))}
    </XStack>
  )
}
