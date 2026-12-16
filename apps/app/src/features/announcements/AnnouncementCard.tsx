import { Image } from 'expo-image'
import { useTranslation } from 'react-i18next'
import { Modal, Pressable, StyleSheet, View } from 'react-native'
import { YStack } from 'tamagui'

import { Typography } from '@/components'
import { FootLink, PrayBar } from '@/features/plan-of-life'

import type { Copy } from './types'

/** One announcement, centered over the dimmed app: its picture, its word, and a way in or aside. */
export function AnnouncementCard({
  copy,
  image,
  onOpen,
  onDismiss,
}: {
  copy: Copy
  image?: string
  onOpen: () => void
  onDismiss: () => void
}) {
  const { t } = useTranslation()
  const action = copy.action ?? t('announcement.open')
  return (
    <Modal transparent visible animationType="fade" statusBarTranslucent onRequestClose={onDismiss}>
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0, 0, 0, 0.5)' }]}
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityLabel={t('a11y.closeAnnouncement')}
      />
      <View
        pointerEvents="box-none"
        style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}
      >
        <YStack
          width="100%"
          maxWidth={400}
          backgroundColor="$backgroundSurface"
          borderRadius="$md"
          overflow="hidden"
          shadowColor="$black"
          shadowOffset={{ width: 0, height: 8 }}
          shadowOpacity={0.18}
          shadowRadius={24}
          elevation={8}
          accessibilityViewIsModal
        >
          {image ? (
            <Image
              source={{ uri: image }}
              style={{ width: '100%', aspectRatio: 16 / 9 }}
              contentFit="cover"
              accessibilityIgnoresInvertColors
            />
          ) : null}
          <YStack paddingHorizontal="$lg" paddingTop="$lg" paddingBottom="$sm" gap="$sm">
            <Typography variant="sacred-title" fontSize="$5" lineHeight={34}>
              {copy.title}
            </Typography>
            <Typography fontSize="$3" lineHeight={24} textAlign="center">
              {copy.body}
            </Typography>
          </YStack>
          <YStack alignItems="center" paddingBottom="$sm">
            <PrayBar label={action} onPress={onOpen} />
            <FootLink label={t('announcement.notNow')} onPress={onDismiss} />
          </YStack>
        </YStack>
      </View>
    </Modal>
  )
}
