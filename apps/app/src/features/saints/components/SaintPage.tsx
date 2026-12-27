import { memo, type ReactNode, useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, ScrollView, StyleSheet } from 'react-native'
import Animated, {
  runOnJS,
  useAnimatedProps,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { initialWindowMetrics, useSafeAreaInsets } from 'react-native-safe-area-context'
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg'
import { Text, View, XStack, YStack } from 'tamagui'

import { AnimatedPressable, PageWidth } from '@/components'
import { Typography } from '@/components/typography'
import { useShelf } from '@/features/books/shelf'
import type { SaintEntry } from '../data/catalog'
import { useSaintsCatalog } from '../data/catalog'
import { useCopies } from '../data/collection'
import { useSaintCollect } from '../useSaintCollect'
import { useEncyclopediaArticle, useSaintLife } from '../useSaintLife'
import { useWaysToReceive } from '../useWaysToReceive'
import { ReceiveChapter } from './ReceiveChapter'
import { SaintCard, saintCardWidth } from './SaintCard'
import {
  CardsChapter,
  FeastChapter,
  LifeChapter,
  PrayChapter,
  WritingsChapter,
} from './SaintChapters'

// The hero is a dark stage whatever the theme: the card is lit against it.
const night = '#17120E'
const cream = '#F5EEE1'
const creamMuted = '#DACAB2'
const gold = '#C9A84C'
const chipIdle = '#B9A98F'

// The docked card in the collapsed bar, and the bar's two rows.
const dockWidth = 34
const dockLeft = 16
const barRow = 60
const chipsRow = 36
// The floating tab bar's height over the safe area, and how much of the page
// below the hero stays in view at rest.
const tabBarHeight = 64
const peek = 96
const pagePadding = 24
// The page below the hero reads as a column; the hero and the tinted bands
// still run the screen's width.
const pageMeasure = 720
const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']
// Each page's measured name block, so a page mounted again (the card's screen
// taking over from the redeem screen's copy of it) lays its card out at the
// final size from its first frame instead of resizing it once measured.
const nameHeights = new Map<string, number>()

/**
 * Where a page's card rests: as large as the screen allows with the name under
 * it and the page's first lines showing above the tab bar, which floats over
 * the viewer — a hero that fills the screen reads as all there is. The opening
 * envelope glides its card onto this spot.
 */
export function heroCard(width: number, height: number, insets: { top: number }, nameHeight = 96) {
  const top = insets.top + 58
  // The device's own bottom inset, not the screen's: the screen's takes in the
  // tab bar while it shows, and the card must rest on the same spot on the
  // redeem screen, which hides the bar, as on the page that replaces it.
  const bottom = initialWindowMetrics?.insets.bottom ?? 0
  const below = 20 + nameHeight + 24 + peek + bottom + tabBarHeight
  const cardWidth = Math.min(saintCardWidth(width), Math.floor((height - top - below) / 1.5))
  return { top, width: cardWidth, height: cardWidth * 1.5 }
}

type Chapter = {
  key: string
  title: string
  chip: string
  meta?: string
  /** Set on a tinted band, apart from the reading around it. */
  band?: boolean
  body: ReactNode
}

/**
 * One card's page. The card is the hero of a page you scroll: as it goes, the
 * card shrinks into the corner of a slim bar that keeps the saint's name and
 * the chapters in reach. Below: the words on the card, a contents list, and
 * the chapters the card has (life, prayers, reading, feast, related cards).
 */
export const SaintPage = memo(function SaintPage({
  saint,
  width,
  height,
  visible,
  onOpenCard,
}: {
  saint: SaintEntry
  width: number
  height: number
  /** The pager's current page: its card's art downloads first. */
  visible: boolean
  onOpenCard: (id: string) => void
}) {
  const { t } = useTranslation()
  const insets = useSafeAreaInsets()
  const { byId } = useSaintsCatalog()
  const shelf = useShelf()
  const copies = useCopies(saint.id)
  const held = copies.length > 0
  // The first copy: how the card first came.
  const firstCopy = copies.reduce<(typeof copies)[number] | undefined>(
    (first, c) => (!first || c.won < first.won ? c : first),
    undefined,
  )
  const ways = useWaysToReceive(saint)
  const life = useSaintLife(saint.lifeChapter)
  // A card with a life tells it; one without (a feast, a Mass part, a vestment)
  // opens its Catholic Encyclopedia article instead.
  const article = useEncyclopediaArticle(saint.lifeChapter ? undefined : saint.encyclopedia)
  const feast = useSaintCollect(saint.proper)

  const chapters = (() => {
    const out: Chapter[] = []
    // A feast, an angel, a season, a part of the Mass or a vestment has no life
    // to tell; a card of several saints tells several.
    const lifeKey = (() => {
      if (saint.kind || ['lord', 'lady', 'angels', 'church'].includes(saint.shelf)) return 'about'
      return saint.several ? 'lives' : 'life'
    })()
    if (life || article || feast?.about || saint.reflection) {
      out.push({
        key: 'life',
        title: t(`saints.page.${lifeKey}`),
        chip: t(`saints.page.chip.${lifeKey}`),
        meta: (() => {
          const minutes = (life ?? article)?.minutes
          return minutes ? t('saints.page.minutes', { count: minutes }) : undefined
        })(),
        body: <LifeChapter saint={saint} life={life} article={article} about={feast?.about} />,
      })
    }
    if (saint.pray.length > 0) {
      out.push({
        key: 'pray',
        title: t('saints.page.prayers'),
        chip: t('saints.page.chip.prayers'),
        meta: String(saint.pray.reduce((n, s) => n + s.refs.length, 0)),
        body: <PrayChapter shelves={saint.pray} />,
      })
    }
    // The saint's own books come from their author's reading guide, so the card
    // lists none of them again among its other readings.
    const authors = shelf.authors.filter((a) => a.saint === saint.id)
    const own = new Set(authors.flatMap((a) => a.books.map((b) => b.id)))
    const read = saint.read
      .map((s) => ({ ...s, refs: s.refs.filter((ref) => !own.has(ref)) }))
      .filter((s) => s.refs.length > 0)
    if (own.size > 0 || read.length > 0 || saint.collections.length > 0) {
      const count =
        own.size + read.reduce((n, s) => n + s.refs.length, 0) + saint.collections.length
      out.push({
        key: 'read',
        title: t('saints.page.reading'),
        chip: t('saints.page.chip.reading'),
        meta: String(count),
        body: <WritingsChapter authors={authors} shelves={read} collections={saint.collections} />,
      })
    }
    if (feast) {
      out.push({
        key: 'feast',
        title: t('saints.page.feast'),
        chip: t('saints.page.chip.feast'),
        meta: saint.feastLabel,
        band: true,
        body: <FeastChapter saint={saint} feast={feast} />,
      })
    }
    const cards = saint.relatedCards.map((id) => byId[id]).filter((c): c is SaintEntry => !!c)
    if (cards.length > 0) {
      out.push({
        key: 'cards',
        title: t('saints.page.cards'),
        chip: t('saints.page.chip.cards'),
        meta: String(cards.length),
        body: <CardsChapter cards={cards} onOpenCard={onOpenCard} />,
      })
    }
    // How the card is won: the first thing to know of a card not yet held, and
    // for a held one how it came, after everything else.
    if (ways && (ways.length > 0 || firstCopy)) {
      const receive: Chapter = {
        key: 'receive',
        title: t(held ? 'saints.page.received' : 'saints.page.receive'),
        chip: t(held ? 'saints.page.chipReceived' : 'saints.page.chipReceive'),
        body: <ReceiveChapter saint={saint.id} ways={ways} copy={firstCopy} />,
      }
      if (held) out.push(receive)
      else out.unshift(receive)
    }
    return out
  })()
  const hasChips = chapters.length > 1
  const side = Math.max(pagePadding, (width - pageMeasure) / 2)

  const [nameHeight, setNameHeight] = useState(() => nameHeights.get(saint.id) ?? 96)
  const {
    top: cardTop,
    width: cardWidth,
    height: cardHeight,
  } = heroCard(width, height, insets, nameHeight)
  const full = cardTop + cardHeight + 20 + nameHeight + 24
  const slim = insets.top + barRow + (hasChips ? chipsRow : 0)
  const range = full - slim
  const dockScale = dockWidth / cardWidth
  // Where the card's centre travels to dock, from where it rests.
  const dx = dockLeft + dockWidth / 2 - width / 2
  const dy = insets.top + 4 + (dockWidth * 1.5) / 2 - (cardTop + cardHeight / 2)

  const scrollRef = useAnimatedRef<Animated.ScrollView>()
  const y = useSharedValue(0)
  // The last chapter is often too short to reach the top; at the page's foot it is the one read.
  const atEnd = useSharedValue(false)
  const onScroll = useAnimatedScrollHandler((e) => {
    y.value = e.contentOffset.y
    atEnd.value = e.contentOffset.y + e.layoutMeasurement.height >= e.contentSize.height - 8
  })

  // Each chapter's top within the scroll, for the chips: which one is being
  // read, and where a tap on one lands.
  const tops = useRef<number[]>([])
  const topsShared = useSharedValue<number[]>([])
  const [active, setActive] = useState(0)
  const [docked, setDocked] = useState(false)
  const setTop = useCallback(
    (index: number, top: number) => {
      tops.current[index] = top
      topsShared.value = [...tops.current]
    },
    [topsShared],
  )

  useAnimatedReaction(
    () => {
      let index = 0
      for (let i = 0; i < topsShared.value.length; i++) {
        if (topsShared.value[i] - slim - 48 <= y.value) index = i
      }
      return atEnd.value ? Math.max(0, topsShared.value.length - 1) : index
    },
    (index, previous) => {
      if (index !== previous) runOnJS(setActive)(index)
    },
  )
  useAnimatedReaction(
    () => y.value >= range - 1,
    (isDocked, previous) => {
      if (isDocked !== previous) runOnJS(setDocked)(isDocked)
    },
  )

  const goTo = (index: number) => {
    const top = tops.current[index]
    if (top !== undefined) scrollRef.current?.scrollTo({ y: top - slim + 4, animated: true })
  }

  const heroStyle = useAnimatedStyle(() => ({ height: Math.max(slim, full - y.value) }))
  const cardStyle = useAnimatedStyle(() => {
    const e = eased(y.value / range)
    return {
      transform: [
        { translateX: dx * e },
        { translateY: dy * e },
        { scale: 1 + (dockScale - 1) * e },
      ],
    }
  })
  // The live card answers a finger only at rest: once the page moves it is
  // on its way to the bar, and a drag is a scroll.
  const cardProps = useAnimatedProps(() => ({
    pointerEvents: y.value > 6 ? ('none' as const) : ('auto' as const),
  }))
  // The name cannot travel with the card without crossing it, so the large one
  // rides under the card and fades, and a small one fades in beside the dock.
  const nameStyle = useAnimatedStyle(() => {
    const t = clamp(y.value / range)
    const e = eased(y.value / range)
    const scale = 1 + (dockScale - 1) * e
    return {
      opacity: clamp(1 - t * 2.4),
      transform: [
        { translateY: cardTop + cardHeight / 2 + dy * e + (cardHeight * scale) / 2 + 20 },
      ],
    }
  })
  const dockedNameStyle = useAnimatedStyle(() => ({
    opacity: clamp((y.value / range - 0.7) / 0.3),
  }))
  const chipsStyle = useAnimatedStyle(() => ({ opacity: clamp((y.value / range - 0.8) / 0.2) }))

  return (
    <View width={width} height={height} backgroundColor="$background">
      <Animated.ScrollView
        ref={scrollRef}
        // The neighbouring saints are mounted to either side.
        scrollsToTop={visible}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: full, paddingBottom: insets.bottom + 120 }}
      >
        {held && saint.prayerExcerpt && (
          <YStack alignItems="center" gap="$sm" paddingHorizontal={side + 12} paddingTop="$xl">
            <Text fontFamily="$heading" fontSize={17} color="$accent">
              ✠
            </Text>
            <Typography
              variant="interface"
              fontStyle="italic"
              fontSize="$4"
              lineHeight={30}
              textAlign="center"
            >
              {saint.prayerExcerpt}
            </Typography>
          </YStack>
        )}

        {hasChips && (
          <YStack
            marginHorizontal={side}
            marginTop="$xl"
            paddingVertical="$xs"
            borderTopWidth={1}
            borderBottomWidth={1}
            borderColor="$color"
          >
            {chapters.map((chapter, i) => (
              <AnimatedPressable
                key={chapter.key}
                onPress={() => goTo(i)}
                accessibilityRole="button"
                accessibilityLabel={chapter.title}
              >
                <XStack alignItems="baseline" paddingVertical={6}>
                  <Text fontFamily="$heading" fontSize={12} color="$colorBurgundy" width={30}>
                    {numerals[i]}
                  </Text>
                  <Typography variant="interface" fontSize="$3" flex={1}>
                    {chapter.title}
                  </Typography>
                  {chapter.meta && <Typography variant="annotation">{chapter.meta}</Typography>}
                </XStack>
              </AnimatedPressable>
            ))}
          </YStack>
        )}

        {chapters.map((chapter, i) => (
          <YStack
            key={chapter.key}
            onLayout={(e) => setTop(i, e.nativeEvent.layout.y)}
            paddingHorizontal={side}
            paddingTop="$xl"
            paddingBottom={chapter.band ? '$xl' : 0}
            marginTop={chapter.band ? '$xl' : '$sm'}
            backgroundColor={chapter.band ? '$backgroundSurface' : 'transparent'}
            gap="$md"
          >
            <YStack alignItems="center" gap={2}>
              {hasChips && (
                <Text fontFamily="$heading" fontSize={14} letterSpacing={3} color="$accent">
                  {numerals[i]}
                </Text>
              )}
              <Typography variant="sacred-title" fontSize={22} lineHeight={28}>
                {chapter.title}
              </Typography>
            </YStack>
            <PageWidth width={width - side * 2}>{chapter.body}</PageWidth>
          </YStack>
        ))}
      </Animated.ScrollView>

      {/* Over the scroll, and open to it: a touch on the dark stage scrolls the
          page beneath; only the card and the chips take one for themselves. */}
      <Animated.View style={[styles.hero, heroStyle]} pointerEvents="box-none">
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width={width} height={full}>
            <Defs>
              <RadialGradient id="stage" cx="50%" cy="30%" rx="110%" ry="65%">
                <Stop offset="0" stopColor="#3A2C1E" />
                <Stop offset="1" stopColor={night} />
              </RadialGradient>
            </Defs>
            <Rect width={width} height={full} fill="url(#stage)" />
          </Svg>
        </View>

        <Animated.View
          style={[styles.name, { width }, nameStyle]}
          pointerEvents="none"
          onLayout={(e) => {
            const measured = e.nativeEvent.layout.height
            nameHeights.set(saint.id, measured)
            setNameHeight(measured)
          }}
        >
          <Text fontFamily="$title" fontSize={28} lineHeight={34} color={cream} textAlign="center">
            {saint.name}
          </Text>
          {saint.feastLabel && (
            <Text
              fontFamily="$heading"
              fontSize={11}
              letterSpacing={2}
              textTransform="uppercase"
              color={creamMuted}
              marginTop={4}
            >
              {saint.feastLabel}
            </Text>
          )}
          {saint.patronOf && (
            <Typography
              variant="interface"
              fontStyle="italic"
              fontSize={17}
              color={creamMuted}
              textAlign="center"
              marginTop={2}
            >
              {saint.patronOf}
            </Typography>
          )}
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            { left: (width - cardWidth) / 2, top: cardTop, width: cardWidth, height: cardHeight },
            cardStyle,
          ]}
          animatedProps={cardProps}
        >
          <SaintCard saint={saint} width={cardWidth} priority={visible ? 'high' : 'low'} />
        </Animated.View>

        <Animated.View
          style={[
            styles.dockedName,
            { top: insets.top + 4, height: dockWidth * 1.5 },
            dockedNameStyle,
          ]}
          pointerEvents="none"
        >
          <Text fontFamily="$title" fontSize={16} color={cream} numberOfLines={1}>
            {saint.name}
          </Text>
        </Animated.View>

        {/* The docked card is a picture; a tap on it brings the live one back. */}
        {docked && (
          <Pressable
            onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
            style={[styles.dockTap, { top: insets.top, height: barRow }]}
            accessibilityRole="button"
            accessibilityLabel={t('saints.page.backToCard')}
          />
        )}

        {hasChips && (
          <Animated.View
            style={[styles.chips, chipsStyle]}
            pointerEvents={docked ? 'auto' : 'none'}
          >
            <ScrollView
              horizontal
              scrollsToTop={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsContent}
            >
              {chapters.map((chapter, i) => (
                <Pressable
                  key={chapter.key}
                  onPress={() => goTo(i)}
                  style={[styles.chip, i === active && styles.chipActive]}
                  accessibilityRole="button"
                  accessibilityLabel={chapter.title}
                >
                  <Text
                    fontFamily="$heading"
                    fontSize={11}
                    letterSpacing={1.5}
                    textTransform="uppercase"
                    color={i === active ? gold : chipIdle}
                  >
                    {chapter.chip}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </Animated.View>
        )}
      </Animated.View>
    </View>
  )
})

function clamp(v: number) {
  'worklet'
  return Math.min(1, Math.max(0, v))
}

// Smoothstep: the card leaves the centre slowly and docks quickly.
function eased(v: number) {
  'worklet'
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

const styles = StyleSheet.create({
  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    backgroundColor: night,
  },
  card: { position: 'absolute' },
  name: {
    position: 'absolute',
    top: 0,
    left: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  dockedName: {
    position: 'absolute',
    left: dockLeft + dockWidth + 12,
    right: 72,
    justifyContent: 'center',
  },
  dockTap: { position: 'absolute', left: 0, right: 72 },
  chips: { position: 'absolute', left: 0, right: 0, bottom: 0, height: chipsRow },
  chipsContent: { paddingHorizontal: dockLeft, gap: 20 },
  chip: {
    height: chipsRow,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  chipActive: { borderBottomColor: gold },
})
