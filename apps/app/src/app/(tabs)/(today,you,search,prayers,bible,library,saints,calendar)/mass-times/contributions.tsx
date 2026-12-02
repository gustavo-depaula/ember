import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { YStack } from 'tamagui'

import { PageHeader, ScreenLayout, Typography } from '@/components'
import { ContributionsList, useContributions } from '@/features/mass-times'

export default function ContributionsScreen() {
  const { t } = useTranslation()
  const contributions = useContributions()

  return (
    <ScreenLayout>
      <Stack.Screen options={{ title: t('massTimes.contributions.title') }} />
      <YStack gap="$lg" paddingVertical="$lg">
        <YStack gap="$xs">
          <PageHeader title={t('massTimes.contributions.title')} />
          <Typography variant="caption">{t('massTimes.contributions.subtitle')}</Typography>
        </YStack>
        {contributions.data ? <ContributionsList contributions={contributions.data} /> : null}
      </YStack>
    </ScreenLayout>
  )
}
