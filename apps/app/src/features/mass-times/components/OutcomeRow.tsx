import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Text, XStack, YStack } from 'tamagui'

import { Typography } from '@/components'

import type { Contribution } from '../contributions'

// The glyph beside an outcome: a gold star for a correction applied, quieter marks otherwise.
const marks: Record<Contribution['status'], string> = {
  accepted: '✦',
  duplicate: '◦',
  rejected: '–',
  pending: '·',
}

/** A correction sent and what came of it, ruled from the one above; `children` add detail below. */
export function OutcomeRow({
  contribution,
  first,
  children,
}: {
  contribution: Contribution
  first: boolean
  children?: ReactNode
}) {
  const { t } = useTranslation()
  const { status } = contribution
  return (
    <XStack
      gap="$md"
      paddingVertical="$md"
      borderTopWidth={first ? 0 : 0.5}
      borderColor="$borderColor"
    >
      <Text
        width={22}
        textAlign="center"
        fontSize={18}
        lineHeight={26}
        color={status === 'accepted' ? '$accent' : '$colorSecondary'}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {marks[status]}
      </Text>
      <YStack flex={1} gap={2}>
        <Typography variant="interface" fontSize="$4">
          {contribution.churchName}
        </Typography>
        <Typography tone="muted" fontSize="$3">
          {t(`massTimes.contributions.outcome.${status}`)}
        </Typography>
        {children}
      </YStack>
    </XStack>
  )
}
