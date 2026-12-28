import { useFocusEffect, useRouter } from 'expo-router'
import { ChevronRight } from 'lucide-react-native'
import { useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, ScrollView, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text, useTheme, XStack, YStack } from 'tamagui'

import { PracticeIcon, Typography } from '@/components'
import { createSheet, NativeSheet } from '@/components/NativeSheet'
import { lightTap } from '@/lib/haptics'
import { normPractice, normsOfAlways } from '../normsOfAlways'

const sheet = createSheet()

export const openNormsOfAlways = sheet.open

export function NormsOfAlwaysSheet({ dayDate, readOnly }: { dayDate?: string; readOnly: boolean }) {
  const { t } = useTranslation()
  const router = useRouter()
  const theme = useTheme()
  const insets = useSafeAreaInsets()
  const { height: screenHeight, fontScale } = useWindowDimensions()
  const returnToList = useRef(false)
  const rowHeight = 54 * Math.max(1, fontScale)
  const fraction = Math.min(
    0.9,
    (100 + rowHeight * normsOfAlways.length + insets.bottom) / screenHeight,
  )

  useFocusEffect(
    useCallback(() => {
      if (!returnToList.current) return
      returnToList.current = false
      sheet.open()
    }, []),
  )

  return (
    <NativeSheet sheet={sheet} fraction={fraction}>
      {({ scroll, height }) => (
        <YStack paddingTop="$xl" gap="$md" height={height}>
          <Typography variant="screen-title" fontSize="$5" paddingHorizontal="$lg">
            {t('home.normsOfAlways.title')}
          </Typography>
          <ScrollView {...scroll}>
            <YStack paddingHorizontal="$lg" paddingBottom={insets.bottom}>
              {normsOfAlways.map((norm) => {
                const { practiceId, icon } = normPractice[norm]
                const name = t(`home.normsOfAlways.items.${norm}.name`)
                return (
                  <Pressable
                    key={norm}
                    accessibilityRole="button"
                    accessibilityLabel={name}
                    onPress={() => {
                      lightTap()
                      returnToList.current = true
                      sheet.close()
                      router.push({
                        pathname: '/pray/[practiceId]',
                        params: {
                          practiceId,
                          ...(dayDate && { dayDate }),
                          ...(readOnly && { read: '1' }),
                        },
                      })
                    }}
                  >
                    <XStack
                      minHeight={rowHeight}
                      gap="$md"
                      alignItems="center"
                      paddingHorizontal="$xs"
                    >
                      <PracticeIcon name={icon} size={22} />
                      <Text flex={1} fontFamily="$body" fontSize="$4" color="$color">
                        {name}
                      </Text>
                      <ChevronRight size={16} color={theme.accentSubtle.val} />
                    </XStack>
                  </Pressable>
                )
              })}
            </YStack>
          </ScrollView>
        </YStack>
      )}
    </NativeSheet>
  )
}
