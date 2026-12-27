import { BottomSheet } from '@expo/ui/community/bottom-sheet'
import type { TFunction } from 'i18next'
import { Check } from 'lucide-react-native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, ScrollView, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTheme, XStack, YStack } from 'tamagui'
import { pullDown } from '@/components/NativeSheet'
import { PracticeIcon } from '@/components/PracticeIcon'
import { Typography } from '@/components/typography'
import type { PlanOfLifeTemplatePlaceholder } from '@/content/manifestTypes'
import { getManifest } from '@/content/resolver'
import { useSlots } from '@/features/plan-of-life'
import { formatSlotTime } from '@/features/plan-of-life/ruleString'
import { parseSchedule } from '@/features/plan-of-life/schedule'
import { localizeContent } from '@/lib/i18n'
import { type Proposal, proposalsOf, type TemplateDraft } from './adopt'
import { cadenceLabel } from './cadence'
import { useAdoptTemplate } from './hooks'
import { resolvePracticeIcon, resolvePracticeName } from './resolvePractice'

/**
 * Cherry-pick adopt. Each proposed practice falls into one of five buckets:
 *   - placeholder: shown but never adoptable (corpus doesn't host it yet)
 *   - already: exact-ref match in rule — disabled, "already in your rule"
 *   - moves: in the rule, at an hour or days changed on the template's page
 *   - replaces: a different member of the same alternativeTo group is in rule;
 *     adopting this row flips the existing practice's active_variant to the
 *     tradition's variant, as picking a form on the practice's plan page does
 *   - adoptable: new ref, creates a fresh practice + slot
 * Confirm runs the checked rows; what else the rule holds is never touched.
 */
export function AdoptSheet({
  template,
  open,
  onClose,
  onAdopted,
}: {
  template: TemplateDraft
  open: boolean
  onClose: () => void
  onAdopted?: () => void
}) {
  const { t, i18n } = useTranslation()
  const theme = useTheme()
  const insets = useSafeAreaInsets()
  const { height: windowHeight } = useWindowDimensions()
  const slots = useSlots()
  const adopt = useAdoptTemplate()

  const proposed = proposalsOf(template, slots).map((p) => {
    if (p.placeholder) {
      const raw = template.practices[p.index] as PlanOfLifeTemplatePlaceholder
      return { ...p, name: localizeContent(raw.name), icon: raw.icon ?? 'prayer' }
    }
    return {
      ...p,
      name: resolvePracticeName(p.ref),
      icon: resolvePracticeIcon(p.ref),
      replacesLabel: p.replacesId ? variantDisplayName(p.replacesId) : undefined,
      change: p.moves ? changeLabel(p, t, i18n.language) : undefined,
    }
  })

  const actionable = proposed.filter(
    (p): p is Extract<(typeof proposed)[number], { placeholder: false }> =>
      !p.placeholder && !p.already,
  )

  const [checked, setChecked] = useState<Set<number>>(() => new Set(actionable.map((p) => p.index)))

  const selected = actionable.filter((p) => checked.has(p.index))
  const selectedCount = selected.length
  const selectedSwaps = selected.filter((p) => p.replacesId).length
  const selectedAdds = selectedCount - selectedSwaps

  function toggle(index: number) {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  async function confirm() {
    if (selectedCount === 0 || adopt.isPending) return
    await adopt.mutateAsync({ template, only: checked })
    // TODO: pin template.collections — deferred; practice adoption is the priority.
    onClose()
    onAdopted?.()
  }

  const ctaLabel = (() => {
    if (selectedCount === 0) return t('templates.adoptCtaEmpty')
    if (selected.some((p) => p.moves)) {
      return t('templates.adoptCtaChanges', { count: selectedCount })
    }
    if (selectedSwaps === 0) return t('templates.adoptCta', { count: selectedAdds })
    if (selectedAdds === 0) {
      return t('templates.adoptCtaSwapOnly', { count: selectedSwaps, swaps: selectedSwaps })
    }
    return t('templates.adoptCtaWithSwaps', { count: selectedAdds, swaps: selectedSwaps })
  })()

  return (
    <BottomSheet
      index={open ? 0 : -1}
      snapPoints={['70%']}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={{ backgroundColor: theme.background?.val }}
    >
      <YStack
        paddingTop="$lg"
        paddingBottom={insets.bottom + 24}
        gap="$md"
        height={windowHeight * 0.7}
      >
        <YStack paddingHorizontal="$lg" gap="$xs">
          <Typography variant="label" textTransform="uppercase" letterSpacing={1.5}>
            {t('templates.adoptTitle', { name: localizeContent(template.name) })}
          </Typography>
          <Typography variant="whisper">{t('templates.adoptHint')}</Typography>
        </YStack>

        <ScrollView
          {...pullDown(onClose)}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
        >
          <YStack paddingHorizontal="$lg" gap="$xs">
            {proposed.map((p) => {
              const disabled = p.placeholder || p.already
              const isChecked = !disabled && checked.has(p.index)
              const alters = !p.placeholder && (p.moves || !!p.replacesId)
              const caption = (() => {
                if (p.placeholder) return t('templates.comingSoon')
                if (p.already) return t('templates.alreadyInRule')
                const swap = p.replacesId && t('templates.willReplace', { name: p.replacesLabel })
                return [swap, p.change].filter(Boolean).join(' · ') || cadenceLabel(p.schedule, t)
              })()
              return (
                <Pressable
                  key={`${p.placeholder ? 'ph' : p.ref}-${p.index}`}
                  onPress={() => !disabled && toggle(p.index)}
                  disabled={disabled}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isChecked, disabled }}
                  accessibilityLabel={p.name}
                >
                  <XStack
                    alignItems="center"
                    gap="$md"
                    paddingVertical="$sm"
                    opacity={disabled ? 0.45 : 1}
                  >
                    <Checkbox checked={isChecked} disabled={disabled} />
                    <PracticeIcon name={p.icon} size={20} />
                    <YStack flex={1} gap={1}>
                      <Typography variant="interface" numberOfLines={1}>
                        {p.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        tone={alters ? undefined : 'muted'}
                        color={alters ? '$accent' : undefined}
                      >
                        {caption}
                      </Typography>
                    </YStack>
                  </XStack>
                </Pressable>
              )
            })}
          </YStack>
        </ScrollView>

        <YStack paddingHorizontal="$lg">
          <Pressable
            onPress={confirm}
            disabled={selectedCount === 0 || adopt.isPending}
            accessibilityRole="button"
            accessibilityLabel={ctaLabel}
          >
            <YStack
              backgroundColor="$accent"
              borderRadius="$md"
              padding="$md"
              alignItems="center"
              opacity={selectedCount === 0 || adopt.isPending ? 0.5 : 1}
            >
              <Typography variant="label" fontSize="$3" color="$background">
                {ctaLabel}
              </Typography>
            </YStack>
          </Pressable>
        </YStack>
      </YStack>
    </BottomSheet>
  )
}

/** What a changed row had and will have: "7h → 8h", its days too when they changed. */
function changeLabel(
  { slot, time, schedule }: Extract<Proposal, { placeholder: false }>,
  t: TFunction,
  locale: string,
): string {
  if (!slot) return ''
  const hour = (value?: string | null) =>
    value ? formatSlotTime(value, locale) : t('templates.anytime')
  const pairs = [
    [cadenceLabel(parseSchedule(slot.schedule), t), cadenceLabel(schedule, t)],
    [hour(slot.time), hour(time)],
  ]
  return pairs
    .filter(([from, to]) => from !== to)
    .map(([from, to]) => `${from} → ${to}`)
    .join(', ')
}

/**
 * Label to show in "Replaces: {name}" — prefers the variant label
 * ("Traditional", "Sacred Heart") when the practice is part of an
 * alternativeTo group, since otherwise all variants would share the same name.
 */
function variantDisplayName(ref: string): string {
  const manifest = getManifest(ref)
  if (manifest?.alternativeTo) return localizeContent(manifest.alternativeTo.label)
  return resolvePracticeName(ref)
}

/** A small square that fills gold with a check when selected — no boxed pill. */
function Checkbox({ checked, disabled }: { checked: boolean; disabled: boolean }) {
  const theme = useTheme()
  return (
    <YStack
      width={22}
      height={22}
      borderRadius={4}
      borderWidth={1.5}
      borderColor={checked ? '$accent' : '$borderColor'}
      backgroundColor={checked ? '$accent' : 'transparent'}
      alignItems="center"
      justifyContent="center"
      opacity={disabled ? 0.5 : 1}
    >
      {checked && <Check size={15} color={theme.background?.val} strokeWidth={3} />}
    </YStack>
  )
}
