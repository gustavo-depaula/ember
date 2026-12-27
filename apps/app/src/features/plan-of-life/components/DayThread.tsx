import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PanResponder } from 'react-native'
import Svg, { Circle, Defs, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg'
import { useTheme, useThemeName, YStack } from 'tamagui'

import { Typography } from '@/components'
import { clockOf } from '@/features/explore/prayNowOrder'
import { selectionTick } from '@/lib/haptics'

import { enrichSlot } from '../getPracticeName'
import { usePinnedFlows, useSlots } from '../hooks'
import { formatSlotTime, hourHue, isProgramSlot } from '../ruleString'
import { dayMinutes } from '../timeBlocks'

const height = 92
const midline = 40
const wave = 9
const inset = 20
const step = 5
// The waking day, in the logical day's minutes. An hour outside it is set on
// the clock, and its bead waits at the thread's end.
const from = 5 * 60
const to = 24 * 60 - step

const marks = [6, 12, 18]
const hueStops = [6, 9, 12, 15, 19, 22]

/**
 * The day as a thread with the rule's prayers on it, and the bead being added
 * to slide along it to its hour: over the thread its place is seen, between the
 * prayer before and the one after.
 */
export function DayThread({ time, onChange }: { time: string; onChange: (time: string) => void }) {
  const { t, i18n } = useTranslation()
  const theme = useTheme()
  const dark = useThemeName().startsWith('dark')
  const slots = useSlots()
  usePinnedFlows(slots)
  const [width, setWidth] = useState(0)

  const now = dayMinutes(time)
  const rule = slots
    .flatMap((slot) =>
      slot.time && !isProgramSlot(slot) ? [{ slot, at: dayMinutes(slot.time) }] : [],
    )
    .sort((a, b) => a.at - b.at)
  const before = rule.filter(({ at }) => at <= now).at(-1)
  const after = rule.find(({ at }) => at > now)
  const nameOf = (entry: (typeof rule)[number]) => enrichSlot(entry.slot, t).name
  const place = (() => {
    if (before && after) return t('rule.between', { before: nameOf(before), after: nameOf(after) })
    if (before) return t('rule.afterPrayer', { name: nameOf(before) })
    if (after) return t('rule.beforePrayer', { name: nameOf(after) })
    return ''
  })()

  const within = (minutes: number) => Math.min(to, Math.max(from, minutes))
  const span = width - inset * 2
  const x = (minutes: number) => inset + ((within(minutes) - from) / (to - from)) * span
  const y = (minutes: number) =>
    midline + wave * Math.sin(((within(minutes) - from) / (to - from)) * Math.PI * 2)

  const set = (minutes: number) => {
    const next = clockOf(within(Math.round(minutes / step) * step))
    if (next === time) return
    selectionTick()
    onChange(next)
  }

  // The responder is made once and lives through the drag, so it reads the
  // render's own geometry through a ref.
  const slide = useRef({ span, now, set })
  slide.current = { span, now, set }
  const grabbed = useRef(0)
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      // The sheet's own scroll would take the drag half-way.
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        const at = from + ((e.nativeEvent.locationX - inset) / slide.current.span) * (to - from)
        // Taken by the bead it keeps its hour; anywhere else the bead comes to the finger.
        const held = Math.min(to, Math.max(from, slide.current.now))
        const near = Math.abs(at - held) < 60
        grabbed.current = near ? held : at
        if (!near) slide.current.set(at)
      },
      onPanResponderMove: (_, { dx }) =>
        slide.current.set(grabbed.current + (dx / slide.current.span) * (to - from)),
    }),
  )

  const points = Array.from({ length: 41 }, (_, i) => from + ((to - from) * i) / 40)
  const hue = hourHue(time, dark)

  return (
    <YStack>
      <Typography variant="caption" fontSize={16} textAlign="center" minHeight={22}>
        {place}
      </Typography>
      <YStack
        testID="day-thread"
        height={height}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={t('a11y.dayThread')}
        accessibilityValue={{ text: [formatSlotTime(time, i18n.language), place].join(', ') }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) =>
          set(now + (e.nativeEvent.actionName === 'increment' ? 15 : -15))
        }
        {...pan.panHandlers}
      >
        {width > 0 ? (
          // Touches belong to the thread: a touch on a bead would be told in the bead's own place.
          <Svg width={width} height={height} pointerEvents="none">
            <Defs>
              <LinearGradient id="day-thread" x1="0" y1="0" x2="1" y2="0">
                {hueStops.map((hour) => (
                  <Stop
                    key={hour}
                    offset={(hour * 60 - from) / (to - from)}
                    stopColor={hourHue(clockOf(hour * 60), dark)}
                    stopOpacity={0.7}
                  />
                ))}
              </LinearGradient>
            </Defs>
            <Path
              d={points.map((p, i) => `${i ? 'L' : 'M'}${x(p)},${y(p)}`).join(' ')}
              stroke="url(#day-thread)"
              strokeWidth={1.4}
              fill="none"
            />
            {rule.map(({ slot, at }) => (
              <Circle key={slot.id} cx={x(at)} cy={y(at)} r={5.5} fill={hourHue(slot.time, dark)} />
            ))}
            <Circle
              cx={x(now)}
              cy={y(now)}
              r={18}
              fill={theme.background.val}
              stroke={theme.accent.val}
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />
            <Circle cx={x(now)} cy={y(now)} r={12} fill={hue} />
            {marks.map((hour) => (
              <SvgText
                key={hour}
                x={x(hour * 60)}
                y={height - 6}
                textAnchor="middle"
                fontFamily="EBGaramond_400Regular_Italic"
                fontSize={14}
                fill={theme.colorSecondary.val}
              >
                {formatSlotTime(clockOf(hour * 60), i18n.language)}
              </SvgText>
            ))}
          </Svg>
        ) : null}
      </YStack>
    </YStack>
  )
}
