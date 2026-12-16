import { Image } from 'expo-image'
import { useTranslation } from 'react-i18next'
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { XStack, YStack } from 'tamagui'

import { AnimatedPressable, Typography } from '@/components'
import i18n from '@/lib/i18n'

import { programNight, tonightLine } from './audience'
import type { Announcement, AnnouncementProgram, Copy } from './types'

// The card is a night piece in either theme: its painting fades into the dark it sits on.
const night = '#0E0D0C'
const cream = '#F5EEE1'
const soft = '#D9CDB8'
const gold = '#E6C158'
const goneGold = '#8C7A52'
const faint = '#A89A82'

/**
 * One announcement, centered over the dimmed app: its painting across the top, fading into the
 * card; under it the label, the title, what it is, the program's nights as stars (those gone dim,
 * tonight lit, those to come open) with tonight's line, and a way in or aside.
 */
export function AnnouncementCard({
  announcement,
  copy,
  onOpen,
  onDismiss,
}: {
  announcement: Announcement
  copy: Copy
  onOpen: () => void
  onDismiss: () => void
}) {
  const { t } = useTranslation()
  const { height } = useWindowDimensions()
  const action = copy.action ?? t('announcement.open')
  const { image, program } = announcement
  const now = new Date()
  const tonight = program && tonightLine(program, i18n.language, now)
  return (
    <Modal transparent visible animationType="fade" statusBarTranslucent onRequestClose={onDismiss}>
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0, 0, 0, 0.6)' }]}
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityLabel={t('a11y.closeAnnouncement')}
      />
      <View
        pointerEvents="box-none"
        style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}
      >
        <YStack
          width="100%"
          maxWidth={420}
          // The painting takes what the words leave of four fifths of the screen.
          height={image ? Math.min(height * 0.8, 720) : undefined}
          justifyContent="flex-end"
          backgroundColor={night}
          borderRadius={22}
          overflow="hidden"
          shadowColor="#000"
          shadowOffset={{ width: 0, height: 16 }}
          shadowOpacity={0.4}
          shadowRadius={32}
          elevation={12}
          accessibilityViewIsModal
        >
          {image ? (
            <View style={styles.picture}>
              <Image
                source={{ uri: image }}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                accessibilityIgnoresInvertColors
              />
              <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="none">
                <Defs>
                  <LinearGradient id="announcement-fade" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor={night} stopOpacity={0.3} />
                    <Stop offset="0.25" stopColor={night} stopOpacity={0} />
                    <Stop offset="0.6" stopColor={night} stopOpacity={0} />
                    <Stop offset="1" stopColor={night} stopOpacity={1} />
                  </LinearGradient>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#announcement-fade)" />
              </Svg>
            </View>
          ) : null}
          <AnimatedPressable
            onPress={onDismiss}
            accessibilityRole="button"
            accessibilityLabel={t('a11y.closeAnnouncement')}
            style={styles.close}
          >
            <Typography color={cream} fontSize={16} lineHeight={20}>
              ✕
            </Typography>
          </AnimatedPressable>
          <YStack paddingHorizontal={22} paddingTop={image ? 0 : 28} paddingBottom={8}>
            {copy.label ? (
              <Typography variant="label" color={gold} fontSize={11} textAlign="center">
                {copy.label}
              </Typography>
            ) : null}
            <Typography
              variant="sacred-title"
              color={cream}
              fontSize={28}
              lineHeight={32}
              marginTop={8}
            >
              {copy.title}
            </Typography>
            <Typography color={soft} fontSize={16} lineHeight={22} textAlign="center" marginTop={8}>
              {copy.body}
            </Typography>
            {program ? <Nights program={program} now={now} /> : null}
            {tonight ? (
              <Typography color={gold} fontSize={16} lineHeight={22} textAlign="center">
                <Typography variant="label" color={gold} fontSize={12} letterSpacing={1}>
                  {t('announcement.tonight')}
                </Typography>
                {` · ${tonight}`}
              </Typography>
            ) : null}
          </YStack>
          <YStack alignItems="center" paddingHorizontal={22} paddingBottom={6}>
            <AnimatedPressable
              onPress={onOpen}
              accessibilityRole="button"
              accessibilityLabel={action}
              style={{ alignSelf: 'stretch', paddingTop: 12 }}
            >
              <YStack
                height={50}
                borderRadius={25}
                backgroundColor={gold}
                alignItems="center"
                justifyContent="center"
              >
                <Typography variant="label" letterSpacing={1.5} color="#1B1610">
                  {action}
                </Typography>
              </YStack>
            </AnimatedPressable>
            <AnimatedPressable
              onPress={onDismiss}
              accessibilityRole="button"
              accessibilityLabel={t('announcement.notNow')}
              style={{ minHeight: 48, justifyContent: 'center' }}
            >
              <Typography color={faint} fontSize={16} fontStyle="italic">
                {t('announcement.notNow')}
              </Typography>
            </AnimatedPressable>
          </YStack>
        </YStack>
      </View>
    </Modal>
  )
}

/** The program's nights by the day of the month: gone dim and full, tonight lit, to come open. */
function Nights({ program, now }: { program: AnnouncementProgram; now: Date }) {
  const tonight = programNight(program, now)
  if (tonight === undefined) return null
  const [y, m, d] = program.startsOn.split('-').map(Number)
  return (
    <XStack
      justifyContent="space-between"
      alignItems="flex-end"
      marginTop={16}
      marginBottom={8}
      marginHorizontal={4}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {Array.from({ length: program.days }, (_, i) => {
        const day = new Date(y, m - 1, d + i).getDate()
        const state = (() => {
          if (i < tonight) return { glyph: '✦', color: goneGold, size: 17 }
          if (i === tonight) return { glyph: '✦', color: gold, size: 22 }
          return { glyph: '✧', color: '#B9A578', size: 19 }
        })()
        return (
          <YStack key={day} alignItems="center" gap={2}>
            <Typography
              color={state.color}
              fontSize={state.size}
              lineHeight={state.size * 1.3}
              style={
                i === tonight
                  ? {
                      textShadowColor: gold,
                      textShadowRadius: 10,
                      textShadowOffset: { width: 0, height: 0 },
                    }
                  : undefined
              }
            >
              {state.glyph}
            </Typography>
            <Typography
              variant="label"
              fontSize={11}
              letterSpacing={0}
              color={i === tonight ? gold : i < tonight ? goneGold : faint}
            >
              {day}
            </Typography>
          </YStack>
        )
      })}
    </XStack>
  )
}

const styles = StyleSheet.create({
  picture: { position: 'absolute', left: 0, right: 0, top: 0, height: '56%' },
  close: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
})
