import { useRouter } from 'expo-router'
import { Settings } from 'lucide-react-native'
import { useTranslation } from 'react-i18next'
import { Pressable } from 'react-native'
import { useTheme, XStack, YStack } from 'tamagui'

import {
  PageFlourish,
  ScreenLayout,
  SectionDivider,
  Split,
  Typography,
  useWidthClass,
} from '@/components'
import { LibraryFeed } from '@/features/library'
import { unseenOutcomes, useContributions } from '@/features/mass-times'
import { ChronicleDayRow } from '@/features/memoria'
import { FootLink, RuleOfLifeSections, YouMasthead } from '@/features/plan-of-life'
import { useChronicle } from '@/features/plan-of-life/useRuleRecord'
import { AccountCard } from '@/features/sync'
import { useDeferredTabMount } from '@/hooks/useDeferredTabMount'

const flourishDark = require('../../../../assets/textures/notch_you_dark.png')
const flourishLight = require('../../../../assets/textures/notch_you_light.png')
const flourishAspect = 2172 / 457
const flourishLightAspect = 2172 / 386

export default function YouScreen() {
  return useDeferredTabMount() ? <YouPage /> : undefined
}

function YouPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const theme = useTheme()
  const chronicle = useChronicle()
  const week = chronicle?.dates.slice(0, 7).map(chronicle.dayAt)
  // With room the week's chronicle stands beside the rule and the shelf
  // instead of beneath them.
  const { expanded } = useWidthClass()
  // Mass-times corrections sent from here, once there are any.
  const contributions = useContributions().data ?? []
  const unseen = unseenOutcomes(contributions).length

  const chronicleSection = (
    <YStack>
      <Typography variant="label" paddingBottom="$xs">
        {t('you.chronicle')}
      </Typography>
      {week?.some((day) => day.beads.length || day.extras.length) ? (
        week.map((day) => <ChronicleDayRow key={day.date} day={day} />)
      ) : (
        <Typography tone="muted" fontStyle="italic">
          {t('memoria.emptyState')}
        </Typography>
      )}
      <FootLink label={t('you.chronicleSeeAll')} chevron onPress={() => router.push('/memoria')} />
      {contributions.length ? (
        <FootLink
          label={
            unseen
              ? `${t('massTimes.contributions.title')} · ${t('massTimes.contributions.new', { count: unseen })}`
              : t('massTimes.contributions.title')
          }
          chevron
          onPress={() => router.push('/mass-times/contributions')}
        />
      ) : null}
    </YStack>
  )

  return (
    <ScreenLayout measure="wide">
      <PageFlourish
        dark={flourishDark}
        light={flourishLight}
        aspectRatio={flourishAspect}
        lightAspectRatio={flourishLightAspect}
      />
      <YStack gap="$lg" paddingTop="$sm" paddingBottom="$lg">
        <XStack alignItems="center" justifyContent="space-between">
          <YouMasthead />
          <Pressable
            onPress={() => router.push('/settings')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t('settings.title')}
          >
            <Settings size={28} color={theme.accent?.val} />
          </Pressable>
        </XStack>

        <AccountCard />

        {expanded ? (
          <Split asideSide="right" asideWidth={368} gap={28} ruled aside={chronicleSection}>
            <YStack gap="$lg">
              <RuleOfLifeSections />
              <LibraryFeed />
            </YStack>
          </Split>
        ) : (
          <>
            <RuleOfLifeSections />
            <LibraryFeed />
            <SectionDivider />
            {chronicleSection}
          </>
        )}
      </YStack>
    </ScreenLayout>
  )
}
