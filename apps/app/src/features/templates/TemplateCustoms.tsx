import { useTranslation } from 'react-i18next'
import { useThemeName, YStack } from 'tamagui'

import { Typography } from '@/components'
import type { PlanOfLifeTemplatePracticeRef } from '@/content/manifestTypes'
import { HourToggle } from '@/features/plan-of-life/components/HourToggle'
import {
  useWhenInPlace,
  WhenLinks,
  WhenPanel,
} from '@/features/plan-of-life/components/WhenInPlace'
import { hourHue, scheduleDaysLabel } from '@/features/plan-of-life/ruleString'

import { resolvePracticeName } from './resolvePractice'

const groupOf = (c: PlanOfLifeTemplatePracticeRef) => {
  switch (c.schedule.type) {
    case 'daily':
      return 'daily'
    case 'days-of-week':
      return 'weekly'
    case 'yearly':
    case 'fixed-program':
      return 'yearly'
    default:
      return 'monthly'
  }
}

const firstDay = (c: PlanOfLifeTemplatePracticeRef) =>
  c.schedule.type === 'days-of-week' ? (c.schedule.days[0] ?? 0) : 0

/**
 * A tradition's customs as open beads beside its rule, each day's first, then
 * the week's, the month's and the year's: a tap brings one onto the string, another lets it
 * go. `chosen` holds the indexes into `customs` that are on; one that is on
 * has its days and hour changed in place. `listed` is the template's own list,
 * by which they are grouped and ordered, so a change never moves a line.
 */
export function TemplateCustoms({
  listed,
  customs,
  chosen,
  onToggle,
  onChange,
}: {
  listed: PlanOfLifeTemplatePracticeRef[]
  customs: PlanOfLifeTemplatePracticeRef[]
  chosen: ReadonlySet<number>
  onToggle: (index: number) => void
  onChange: (
    index: number,
    when: Partial<Pick<PlanOfLifeTemplatePracticeRef, 'schedule' | 'time'>>,
  ) => void
}) {
  const { t } = useTranslation()
  const dark = useThemeName().startsWith('dark')
  const { fieldOf, open } = useWhenInPlace(customs, (c) => c.ref)
  const indexed = listed.map((custom, index) => ({ custom, index }))
  const groups = (['daily', 'weekly', 'monthly', 'yearly'] as const)
    .map((group) => ({
      group,
      items: indexed
        .filter(({ custom }) => groupOf(custom) === group)
        .sort(
          (a, b) =>
            firstDay(a.custom) - firstDay(b.custom) ||
            (a.custom.time ?? '').localeCompare(b.custom.time ?? ''),
        ),
    }))
    .filter((g) => g.items.length > 0)

  return (
    <YStack gap="$xs">
      <Typography variant="label" tone="muted" textTransform="uppercase" letterSpacing={1.5}>
        {t('templates.customs')}
      </Typography>
      <Typography variant="caption">{t('templates.customsLede')}</Typography>
      {groups.map(({ group, items }) => (
        <YStack key={group} paddingTop="$sm">
          <Typography variant="label" tone="muted" textTransform="uppercase" letterSpacing={1.5}>
            {t(`templates.customsGroup.${group}`)}
          </Typography>
          {items.map(({ index }, i) => {
            const custom = customs[index]
            const id = `${custom.ref}-${index}`
            const on = chosen.has(index)
            const field = on ? fieldOf(id) : undefined
            const name = resolvePracticeName(custom.ref)
            return (
              <YStack key={id}>
                <HourToggle
                  testID={`template-custom-${custom.ref}`}
                  index={i}
                  count={items.length}
                  label={name}
                  time={custom.time}
                  days={scheduleDaysLabel(custom.schedule, t)}
                  when={
                    on ? (
                      <WhenLinks
                        testID={id}
                        name={name}
                        schedule={custom.schedule}
                        time={custom.time}
                        field={field}
                        onOpen={(next) => open(id, next)}
                      />
                    ) : undefined
                  }
                  on={on}
                  onToggle={() => onToggle(index)}
                />
                {field ? (
                  <WhenPanel
                    index={i}
                    hue={hourHue(custom.time ?? null, dark)}
                    last={i === items.length - 1}
                    schedule={custom.schedule}
                    time={custom.time}
                    field={field}
                    onOpen={(next) => open(id, next)}
                    onChange={(when) => onChange(index, when)}
                  />
                ) : null}
              </YStack>
            )
          })}
        </YStack>
      ))}
    </YStack>
  )
}
