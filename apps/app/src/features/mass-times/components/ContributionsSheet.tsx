import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { YStack } from 'tamagui'

import { createSheet, NativeSheet } from '@/components/NativeSheet'
import { FootLink } from '@/features/plan-of-life'
import { EndingHead } from '@/features/practices/components/ProgramEnding'
import { GoldButton } from '@/features/sync/components/parts'

import { type Contribution, markSeen, unseenOutcomes } from '../contributions'
import { setContributions, useContributions, useOutcomeCheck } from '../useContributions'
import { OutcomeRow } from './OutcomeRow'

const sheet = createSheet()

/**
 * Rises over Today when the desk has settled corrections the person sent: thanks, then what came
 * of each. Shown once: the outcomes count as seen as it rises, and it keeps the ones it rose for.
 */
export function ContributionsSheet() {
  const { t } = useTranslation()
  const router = useRouter()
  const client = useQueryClient()
  const insets = useSafeAreaInsets()
  useOutcomeCheck()
  const unseen = unseenOutcomes(useContributions().data ?? [])
  const [shown, setShown] = useState<Contribution[]>([])
  const key = unseen.map((c) => c.id).join(',')

  // biome-ignore lint/correctness/useExhaustiveDependencies: rises for a new set of outcomes, read as the set changes
  useEffect(() => {
    if (unseen.length === 0) return
    setShown(unseen)
    sheet.open()
    void markSeen(unseen.map((c) => c.id)).then((list) => setContributions(client, list))
  }, [key, client])

  return (
    <NativeSheet sheet={sheet} fraction={0.6}>
      {({ scroll, height, bodyShown }) => (
        <YStack height={height} paddingTop="$xl">
          <ScrollView showsVerticalScrollIndicator={false} {...scroll}>
            <YStack paddingHorizontal="$lg" paddingBottom={insets.bottom + 48} gap="$lg">
              <EndingHead
                display
                name={t('massTimes.contributions.thanksLabel')}
                title={t('massTimes.contributions.thanksTitle')}
                lede={t('massTimes.contributions.thanksLede', { count: shown.length })}
              />
              {bodyShown ? (
                <YStack>
                  {shown.map((c, i) => (
                    <OutcomeRow key={c.id} contribution={c} first={i === 0} />
                  ))}
                </YStack>
              ) : null}
              <GoldButton label={t('massTimes.contributions.amen')} onPress={() => sheet.close()} />
              <YStack alignItems="center">
                <FootLink
                  label={t('massTimes.contributions.title')}
                  chevron
                  onPress={() => {
                    sheet.close()
                    router.push('/mass-times/contributions')
                  }}
                />
              </YStack>
            </YStack>
          </ScrollView>
        </YStack>
      )}
    </NativeSheet>
  )
}
