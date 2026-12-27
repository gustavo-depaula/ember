import { ChevronDown } from 'lucide-react-native'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme, useThemeName, XStack, YStack } from 'tamagui'

import { Typography } from '@/components'
import type { LocalizedText } from '@/content/types'
import { localizeContent } from '@/lib/i18n'

import type { JoiningHour } from '../offices'
import { formatSlotTime, hourHue } from '../ruleString'
import type { Schedule } from '../schedule'
import { DayThread } from './DayThread'
import { HourToggle } from './HourToggle'
import { InlineEdit } from './InlineEdit'
import {
  DaysField,
  draftOf,
  Hairline,
  isValid,
  RuleSheet,
  SheetAction,
  scheduleOf,
  TimeWheel,
} from './RuleSheets'
import { WhenPanel } from './WhenInPlace'

/** How a practice joins the rule: its bead slid along the day to its hour, and its days. */
export function AddSheet({
  open,
  onClose,
  title,
  schedule,
  time,
  ownDays,
  onConfirm,
}: {
  open: boolean
  onClose: () => void
  title: string
  schedule: Schedule
  /** Absent for a practice that suggests no hour. */
  time?: string
  /** The days of a program, which keeps its own: told, not asked. */
  ownDays?: string
  onConfirm: (when: { schedule: Schedule; time: string }) => void
}) {
  const { t, i18n } = useTranslation()
  const theme = useTheme()
  const [draft, setDraft] = useState(() => draftOf(schedule, time))
  const [turning, setTurning] = useState(false)

  // Each opening starts from what the practice asks.
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset only on open
  useEffect(() => {
    if (open) setDraft(draftOf(schedule, time))
    else setTurning(false)
  }, [open])

  const setTime = (next: string) => setDraft((d) => ({ ...d, time: next }))
  const label = formatSlotTime(draft.time, i18n.language)

  return (
    <RuleSheet open={open} onClose={onClose} title={title}>
      <Hairline />
      <XStack justifyContent="center" alignItems="center" gap={6} minHeight={52}>
        {/* As wide as the chevron, so the hour stands in the middle. */}
        <YStack width={20} />
        <InlineEdit
          testID="add-time"
          fontSize={36}
          label={label}
          a11y={t('a11y.ruleEditTime', { time: label })}
          open={turning}
          onPress={() => setTurning((x) => !x)}
        />
        <ChevronDown size={20} strokeWidth={1.75} color={theme.accentHover.val} />
      </XStack>
      {turning ? (
        <TimeWheel value={draft.time} onChange={setTime} onDone={() => setTurning(false)} />
      ) : null}
      <DayThread time={draft.time} onChange={setTime} />
      <Hairline />
      {ownDays ? (
        <YStack alignItems="center" paddingVertical="$md">
          <Typography tone="muted" textAlign="center">
            {ownDays}
          </Typography>
        </YStack>
      ) : (
        <DaysField draft={draft} setDraft={setDraft} />
      )}
      <Hairline />
      <SheetAction
        label={ownDays ? t('program.join') : t('rule.add')}
        disabled={!isValid(draft)}
        onPress={() =>
          onConfirm({ schedule: scheduleOf(draft, schedule.seasons), time: draft.time })
        }
      />
    </RuleSheet>
  )
}

export type OfferedHour = { id: string; label: LocalizedText; time: string; kept: boolean }

/** How an office joins the rule: which of its hours, each at its own time, and on which days. */
export function AddHoursSheet({
  open,
  onClose,
  title,
  schedule,
  hours,
  onConfirm,
}: {
  open: boolean
  onClose: () => void
  title: string
  schedule: Schedule
  /** Every hour of the office; `kept` ones, from when it was in the rule before, come chosen. */
  hours: OfferedHour[]
  onConfirm: (joining: { schedule: Schedule; hours: JoiningHour[] }) => void
}) {
  const { t, i18n } = useTranslation()
  const dark = useThemeName().startsWith('dark')
  const [draft, setDraft] = useState(() => draftOf(schedule, undefined))
  const [offered, setOffered] = useState(hours)
  const [turning, setTurning] = useState<string>()

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset only on open
  useEffect(() => {
    if (open) {
      setDraft(draftOf(schedule, undefined))
      setOffered(hours)
    } else setTurning(undefined)
  }, [open])

  const change = (id: string, next: Partial<OfferedHour>) =>
    setOffered((prev) => prev.map((h) => (h.id === id ? { ...h, ...next } : h)))
  const chosen = offered.filter((h) => h.kept)
  const all = chosen.length === offered.length

  return (
    <RuleSheet open={open} onClose={onClose} title={title}>
      <XStack justifyContent="space-between" alignItems="center" minHeight={44}>
        <Typography variant="label" textTransform="uppercase" letterSpacing={1.5}>
          {t('rule.whichHours')}
        </Typography>
        <InlineEdit
          testID="add-hours-all"
          label={t(all ? 'rule.noHours' : 'rule.allHours')}
          a11y={t(all ? 'rule.noHours' : 'rule.allHours')}
          onPress={() => setOffered((prev) => prev.map((h) => ({ ...h, kept: !all })))}
        />
      </XStack>
      <YStack>
        {offered.map((h, i) => {
          const name = localizeContent(h.label)
          const time = formatSlotTime(h.time, i18n.language)
          const field = h.kept && turning === h.id ? 'time' : undefined
          return (
            <YStack key={h.id}>
              <HourToggle
                testID={`add-hour-${h.id}`}
                index={i}
                count={offered.length}
                label={name}
                time={h.time}
                on={h.kept}
                onToggle={() => change(h.id, { kept: !h.kept })}
                when={
                  h.kept ? (
                    <InlineEdit
                      testID={`add-hour-time-${h.id}`}
                      label={time}
                      a11y={t('a11y.reminderTime', { name, time })}
                      open={!!field}
                      onPress={() => setTurning(field ? undefined : h.id)}
                    />
                  ) : undefined
                }
              />
              {field ? (
                <WhenPanel
                  index={i}
                  hue={hourHue(h.time, dark)}
                  last={i === offered.length - 1}
                  time={h.time}
                  field={field}
                  onOpen={() => setTurning(undefined)}
                  onChange={(next) => next.time && change(h.id, { time: next.time })}
                />
              ) : null}
            </YStack>
          )
        })}
      </YStack>
      <Hairline />
      <DaysField draft={draft} setDraft={setDraft} weekOnly />
      <Hairline />
      <SheetAction
        label={chosen.length ? t('rule.addHours', { count: chosen.length }) : t('rule.pickHour')}
        disabled={chosen.length === 0 || !isValid(draft)}
        onPress={() =>
          onConfirm({
            schedule: scheduleOf(draft, schedule.seasons),
            hours: chosen.map(({ id, time }) => ({ id, time })),
          })
        }
      />
    </RuleSheet>
  )
}
