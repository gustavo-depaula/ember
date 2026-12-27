import { useTranslation } from 'react-i18next'
import { Text as RNText, StyleSheet, View } from 'react-native'
import { Text, YStack } from 'tamagui'

import { AnimatedPressable } from '@/components'
import { CoverKicker, OrdoSheet } from '@/features/covers'
import { coverFonts, coverInk } from '@/features/covers/parts'
import { jewelTones } from '@/features/explore/bgColor'
import { useMinuteOfDay } from '@/hooks/useCurrentHour'
import { lightTap } from '@/lib/haptics'
import { normAt } from '../normsOfAlways'
import { openNormsOfAlways } from './NormsOfAlwaysSheet'
import { planCardSize } from './PlanOfLifeCard'

const pad = planCardSize * 0.09

/**
 * The norms kept all day, as a page beside the plan of life: one of them at a
 * time, turning with the hours. Nothing to tick, so it never takes the plan's
 * red or counts toward it.
 */
export function NormsOfAlwaysCard() {
  const { t } = useTranslation()
  const norm = normAt(useMinuteOfDay())

  return (
    <AnimatedPressable
      onPress={() => {
        lightTap()
        openNormsOfAlways()
      }}
      accessibilityRole="button"
      accessibilityLabel={`${t('home.normsOfAlways.title')}: ${t(`home.normsOfAlways.items.${norm}.name`)}`}
    >
      <YStack width={planCardSize} gap="$sm">
        <View style={[styles.shadow, { width: planCardSize, height: planCardSize }]}>
          <OrdoSheet tone={jewelTones.marian} s={planCardSize} />
          <View style={[styles.abs, styles.band]}>
            <CoverKicker s={planCardSize} color={coverInk.cream} scale={0.053}>
              {t('home.normsOfAlways.title').toLocaleUpperCase()}
            </CoverKicker>
          </View>
          <View style={[styles.abs, styles.body]}>
            <RNText allowFontScaling={false} numberOfLines={2} style={styles.name}>
              {t(`home.normsOfAlways.items.${norm}.name`)}
            </RNText>
            <RNText allowFontScaling={false} numberOfLines={4} style={styles.note}>
              {t(`home.normsOfAlways.items.${norm}.note`)}
            </RNText>
          </View>
        </View>
        <Text fontFamily="$heading" fontSize="$2" color="$color" numberOfLines={2}>
          {t('home.normsOfAlways.caption')}
        </Text>
      </YStack>
    </AnimatedPressable>
  )
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 9,
  },
  abs: { position: 'absolute' },
  band: {
    left: pad,
    right: pad,
    top: 0,
    height: planCardSize * 0.2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  body: { left: pad, right: pad, top: planCardSize * 0.26, gap: 6 },
  name: { fontFamily: coverFonts.title, fontSize: 19, lineHeight: 20, color: coverInk.text },
  note: {
    fontFamily: coverFonts.italic,
    fontSize: 12,
    lineHeight: 15,
    color: coverInk.textSoft,
  },
})
