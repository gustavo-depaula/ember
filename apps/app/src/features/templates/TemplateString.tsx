import { useTranslation } from 'react-i18next'
import { useTheme, useThemeName, YStack } from 'tamagui'

import { Typography } from '@/components'
import {
  isTemplatePlaceholder,
  type PlanOfLifeTemplateManifest,
  type PlanOfLifeTemplatePracticeRef,
} from '@/content/manifestTypes'
import { BeadRow } from '@/features/plan-of-life/components/BeadRow'
import {
  useWhenInPlace,
  WhenLinks,
  WhenPanel,
} from '@/features/plan-of-life/components/WhenInPlace'
import { beadRadius, hourHue, scheduleDaysLabel } from '@/features/plan-of-life/ruleString'
import { resolvePracticeName } from './resolvePractice'

type Entry = { p: PlanOfLifeTemplatePracticeRef; index: number }
type Change = (
  index: number,
  when: Partial<Pick<PlanOfLifeTemplatePracticeRef, 'schedule' | 'time'>>,
) => void

const byHour = ({ p: a }: Entry, { p: b }: Entry) =>
  Number(a.schedule.type !== 'daily') - Number(b.schedule.type !== 'daily') ||
  (a.time ?? '').localeCompare(b.time ?? '')

/**
 * A tradition's rule as the string it will make in the plan: a bead for each
 * practice in the hue of its hour, sized by its tier, its days and hour changed
 * in place. What it asks first, then (when it has any) what it holds out for
 * the days one can go further. `onChange` names a practice by its index in the
 * template.
 */
export function TemplateString({
  template,
  onChange,
}: {
  template: PlanOfLifeTemplateManifest
  onChange: Change
}) {
  const { t } = useTranslation()
  const practices = template.practices.flatMap((p, index): Entry[] =>
    isTemplatePlaceholder(p) ? [] : [{ p, index }],
  )
  const essential = practices.filter(({ p }) => p.tier === 'essential').sort(byHour)
  const beyond = practices.filter(({ p }) => p.tier !== 'essential').sort(byHour)
  const strings = beyond.length
    ? [
        { label: t('onboarding.essential'), entries: essential },
        { label: t('onboarding.beyond'), entries: beyond },
      ]
    : // Beside customs to pick, the rule is named for what it is.
      [{ label: template.customs?.length ? t('templates.norms') : undefined, entries: essential }]

  return (
    <YStack gap="$md">
      {strings.map(({ label, entries }) => (
        <YStack key={label ?? 'all'} gap="$xs">
          {label ? (
            <Typography variant="label" tone="muted" textTransform="uppercase" letterSpacing={1.5}>
              {label}
            </Typography>
          ) : null}
          <Beads entries={entries} onChange={onChange} />
        </YStack>
      ))}
    </YStack>
  )
}

function Beads({ entries, onChange }: { entries: Entry[]; onChange: Change }) {
  const { t } = useTranslation()
  const theme = useTheme()
  const dark = useThemeName().startsWith('dark')
  const { ordered, fieldOf, open } = useWhenInPlace(entries, ({ index }) => String(index))
  return (
    <YStack>
      {ordered.map(({ p, index }, i) => {
        const id = String(index)
        const field = fieldOf(id)
        const hue = hourHue(p.time ?? null, dark)
        const name = resolvePracticeName(p.ref)
        return (
          <YStack key={id}>
            <BeadRow
              index={i}
              count={ordered.length}
              hue={hue}
              radius={beadRadius[p.tier]}
              hollow={!!scheduleDaysLabel(p.schedule, t)}
              background={theme.background.val}
              name={name}
              when={
                <WhenLinks
                  testID={`${p.ref}-${id}`}
                  name={name}
                  schedule={p.schedule}
                  time={p.time}
                  field={field}
                  onOpen={(next) => open(id, next)}
                />
              }
            />
            {field ? (
              <WhenPanel
                index={i}
                hue={hue}
                last={i === ordered.length - 1}
                schedule={p.schedule}
                time={p.time}
                field={field}
                onOpen={(next) => open(id, next)}
                onChange={(when) => onChange(index, when)}
              />
            ) : null}
          </YStack>
        )
      })}
    </YStack>
  )
}
