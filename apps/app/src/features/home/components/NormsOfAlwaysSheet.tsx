import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text, XStack, YStack } from 'tamagui'

import { AnimatedPressable, Typography } from '@/components'
import { createSheet, NativeSheet } from '@/components/NativeSheet'
import { useMinuteOfDay } from '@/hooks/useCurrentHour'
import { type NormOfAlways, normAt, normPractice, normsOfAlways } from '../normsOfAlways'

const sheet = createSheet()

export const openNormsOfAlways = sheet.open

/** The norms kept all day, to read: the one the card shows now marked, and a prayer where there is one. */
export function NormsOfAlwaysSheet() {
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()
  const now = normAt(useMinuteOfDay())

  return (
    <NativeSheet sheet={sheet} fraction={0.9}>
      {({ scroll, height }) => (
        <YStack paddingTop="$xl" gap="$sm" height={height}>
          <YStack paddingHorizontal="$lg" gap="$xs">
            <Typography variant="screen-title" fontSize="$5">
              {t('home.normsOfAlways.title')}
            </Typography>
            <Text fontFamily="$body" fontStyle="italic" fontSize="$2" color="$colorSecondary">
              {t('home.normsOfAlways.intro')}
            </Text>
          </YStack>
          <ScrollView showsVerticalScrollIndicator={false} {...scroll}>
            <YStack paddingHorizontal="$lg" paddingBottom={insets.bottom + 48}>
              {normsOfAlways.map((norm) => (
                <NormRow key={norm} norm={norm} current={norm === now} />
              ))}
            </YStack>
          </ScrollView>
        </YStack>
      )}
    </NativeSheet>
  )
}

function NormRow({ norm, current }: { norm: NormOfAlways; current: boolean }) {
  const { t } = useTranslation()
  const router = useRouter()
  const practiceId = normPractice[norm]
  const name = t(`home.normsOfAlways.items.${norm}.name`)

  return (
    <YStack
      paddingVertical="$md"
      gap="$xs"
      borderBottomWidth={1}
      borderStyle="dotted"
      borderColor="$borderColor"
    >
      <XStack alignItems="baseline" gap="$sm">
        <Text
          flex={1}
          fontFamily="$heading"
          fontSize="$4"
          color={current ? '$colorMutedBlue' : '$color'}
          accessibilityLabel={current ? `${name}, ${t('home.normsOfAlways.now')}` : name}
        >
          {name}
        </Text>
        {current && (
          <Text
            fontFamily="$heading"
            fontSize="$1"
            letterSpacing={2}
            color="$colorMutedBlue"
            textTransform="uppercase"
          >
            {t('home.normsOfAlways.now')}
          </Text>
        )}
      </XStack>
      <Text fontFamily="$body" fontSize="$3" color="$colorSecondary">
        {t(`home.normsOfAlways.items.${norm}.note`)}
      </Text>
      {practiceId && (
        <AnimatedPressable
          onPress={() => {
            sheet.close()
            router.push({ pathname: '/pray/[practiceId]', params: { practiceId } })
          }}
          accessibilityRole="button"
          hitSlop={12}
        >
          <Text fontFamily="$heading" fontSize="$2" color="$accent" paddingTop="$xs">
            {t('home.normsOfAlways.pray')}
          </Text>
        </AnimatedPressable>
      )}
    </YStack>
  )
}
