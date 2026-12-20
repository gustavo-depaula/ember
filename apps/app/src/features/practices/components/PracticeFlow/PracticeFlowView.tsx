// biome-ignore-all lint/suspicious/noArrayIndexKey: static prayer sections never reorder

import { type UseQueryResult, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'expo-router'
import { lazy, Suspense, useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Pressable, type ScrollView } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { Text, YStack } from 'tamagui'
import {
  AnimatedPressable,
  PrimitiveBlock,
  ReaderFrame,
  ScreenLayout,
  Typography,
  useWidthClass,
} from '@/components'
import { ImageViewerProvider } from '@/components/ImageViewerContext'
import { OutlineProvider, useOutline } from '@/components/outline'
import { PageLanguageProvider } from '@/components/prayer/PageLanguage'
import type { PracticeManifest } from '@/content/manifestTypes'
import { PreprocessProvider } from '@/content/preprocessRuntime'
import { useChurchHere } from '@/features/mass-times'
import { PracticeHeader } from '@/features/practices/components/PracticeHeader'
import { usePracticePageLanguage } from '@/features/practices/language/usePracticeLanguages'
import { useProgressiveCount } from '@/hooks/useProgressiveCount'
import { useReadingMargin } from '@/hooks/useReadingStyle'
import { useToday, useViewedDay } from '@/hooks/useToday'
import { localizeContent } from '@/lib/i18n'
import { formatLocalized } from '@/lib/i18n/dateLocale'
import { useTurnsWhileFocused } from '@/lib/screenOrientation'
import { type Counts, corpusRef, track } from '@/lib/usage'
import { usePreferencesStore } from '@/stores/preferencesStore'
import { usePractice } from './hooks/usePractice'
import type { usePracticeCompletion } from './hooks/usePracticeCompletion'
import type { PracticeContent } from './hooks/usePracticeContent'
import {
  PracticeActionIcons,
  PracticeActionSheets,
  PracticeVariant,
  usePracticeActions,
} from './PracticeActions'
import { PracticeContentsRail, PracticeToolsRail } from './PracticeRails'
import { derivePracticeFlowStatus } from './status'

// Loaded when a program ends, not with every prayer: it brings the holy card's envelope (and the
// envelope's paper texture) with it.
const ProgramCompleteModal = lazy(() =>
  import('@/features/practices/components/ProgramCompleteModal').then((m) => ({
    default: m.ProgramCompleteModal,
  })),
)

type CompletionApi = ReturnType<typeof usePracticeCompletion>

type Props = {
  practiceId: string
  programDayProp: number | undefined
  readOnly: boolean
  contentQuery: UseQueryResult<PracticeContent>
  completion: CompletionApi
  onSelectOverride: (overrideKey: string, nextId: string) => void
}

// Stable identity: useProgressiveCount resets on every new sections array, so a
// fresh `[]` per render would loop forever.
const noSections: PracticeContent['primitives'] = []

export function PracticeFlowView({
  practiceId,
  programDayProp,
  readOnly,
  contentQuery,
  completion,
  onSelectOverride,
}: Props) {
  const router = useRouter()
  const { manifest, flow, flowQuery, programDay } = usePractice(practiceId, programDayProp)

  // A program's day opened from its contents to be read, not prayed today.
  const readDay = readOnly ? programDayProp : undefined

  const status = derivePracticeFlowStatus({
    manifest,
    flow,
    flowQuery,
    contentQuery,
  })

  switch (status.kind) {
    case 'loading':
      // derivePracticeFlowStatus guarantees manifest is defined here.
      if (!manifest) return null
      return <PracticeLoading manifest={manifest} readDay={readDay} />
    case 'missing':
      return <PracticeMissing onBack={() => router.back()} />
    case 'content-error':
      return <PracticeContentError onRetry={() => contentQuery.refetch()} />
    case 'ready':
      // derivePracticeFlowStatus guarantees manifest is defined here.
      if (!manifest) return null
      return (
        <PracticeReady
          manifest={manifest}
          practiceId={practiceId}
          programDay={programDay}
          readDay={readDay}
          readOnly={readOnly}
          sections={contentQuery.data?.primitives ?? noSections}
          completion={completion}
          onSelectOverride={onSelectOverride}
        />
      )
  }
}

function PracticeReady({
  manifest,
  practiceId,
  programDay,
  readDay,
  readOnly,
  sections,
  completion,
  onSelectOverride,
}: {
  manifest: PracticeManifest
  practiceId: string
  programDay: number | undefined
  readDay: number | undefined
  readOnly: boolean
  sections: PracticeContent['primitives']
  completion: CompletionApi
  onSelectOverride: (overrideKey: string, nextId: string) => void
}) {
  const { t } = useTranslation()
  const router = useRouter()
  const now = useViewedDay()
  const realToday = useToday()
  const isFutureDate = now.getTime() > realToday.getTime()
  const readingMargin = useReadingMargin()
  const practiceName = localizeContent(manifest.name)
  const caption = usePageCaption(manifest, readDay)
  const actions = usePracticeActions(manifest)
  const canComplete = manifest.completion !== 'manual' && !isFutureDate && !readOnly
  // Following the Mass in the pew: when you're at a church, the Amém can say where too.
  const isMass = manifest.liturgicalAct === 'mass'
  // The daily liturgy read at Mass: its end can mark the Mass instead.
  const followsMass = !isMass && !!manifest.followsMass
  const asksWhere = canComplete && (isMass || followsMass)
  const { data: churchHere } = useChurchHere(asksWhere)
  // The lookup is cached across screens, so a disabled query still hands back the last answer:
  // only a Mass, or what follows one, may use it.
  const church = asksWhere ? churchHere : undefined

  // Mount the primitive tree in chunks: long practices (Mass, offices) render
  // hundreds of blocks, and mounting them all at once blocks the JS thread
  // through the whole navigation. Keyed by array identity so a language or
  // translation switch restarts the chunking.
  const visibleCount = useProgressiveCount(sections.length, sections)

  // Runtime for lazily preprocessing a select branch the user switches to.
  const queryClient = useQueryClient()
  const page = usePracticePageLanguage(manifest)
  // On its side the page sets its two languages in columns.
  useTurnsWhileFocused()
  const contentLanguage = page.primary
  const translation = usePreferencesStore((s) => s.translation)
  const jurisdiction = usePreferencesStore((s) => s.jurisdiction)
  const secondaryLang = page.secondary
  const vernacular = usePreferencesStore((s) => s.contentLanguage)
  const preprocessCtx = useMemo(
    () => ({
      queryClient,
      prefs: { lang: contentLanguage, translation, jurisdiction, secondaryLang, vernacular },
      date: now,
      programDay,
    }),
    [
      queryClient,
      contentLanguage,
      translation,
      jurisdiction,
      secondaryLang,
      vernacular,
      now,
      programDay,
    ],
  )

  // On a wide window the page's divisions and its tools stand in rails beside
  // the text.
  const { rails } = useWidthClass()
  const scroller = useRef<ScrollView>(null)
  const { registry, entries: outline, jumpTo } = useOutline(scroller, rails)
  const read = useReadDepth(practiceId)

  return (
    <PreprocessProvider value={preprocessCtx}>
      <PageLanguageProvider value={page}>
        <ImageViewerProvider>
          <ReaderFrame
            left={<PracticeContentsRail outline={outline} actions={actions} onJump={jumpTo} />}
            right={<PracticeToolsRail actions={actions} />}
          >
            <YStack flex={1}>
              <ScreenLayout scrollRef={scroller} onReach={read.onReach}>
                <YStack gap="$lg" paddingVertical="$lg">
                  <PracticeHeader
                    name={practiceName}
                    caption={caption}
                    variant={<PracticeVariant actions={actions} />}
                    // The tools rail carries these where it is shown.
                    actions={rails ? undefined : <PracticeActionIcons actions={actions} />}
                    onBack={() => router.back()}
                  />

                  <YStack gap="$md" paddingHorizontal={readingMargin} paddingTop="$md">
                    <OutlineProvider registry={registry}>
                      {sections.slice(0, visibleCount).map((primitive, index) => (
                        <PrimitiveBlock
                          key={`${primitive.type}-${index}`}
                          primitive={primitive}
                          practiceId={practiceId}
                          onSelectOverride={onSelectOverride}
                        />
                      ))}
                    </OutlineProvider>
                  </YStack>

                  {canComplete && (
                    <YStack paddingHorizontal={readingMargin} paddingTop="$lg" gap="$sm">
                      <EndButton
                        primary
                        label={completion.isCompleting ? t('office.completing') : t('office.amen')}
                        accessibilityLabel={t('office.amen')}
                        busy={completion.isCompleting}
                        onPress={() => {
                          read.end('amen')
                          completion.handleComplete()
                        }}
                      />
                      {followsMass && (
                        <EndButton
                          label={t('practice.wentToMass')}
                          busy={completion.isCompleting}
                          onPress={() => {
                            read.end('mass')
                            completion.handleComplete({ asMass: true })
                          }}
                        />
                      )}
                      {church ? (
                        <EndButton
                          label={t(
                            followsMass
                              ? 'practice.wentToMassCheckIn'
                              : 'massTimes.amenAndCheckInLabel',
                          )}
                          place={church.name}
                          accessibilityLabel={t(
                            followsMass
                              ? 'massTimes.wentToMassCheckIn'
                              : 'massTimes.amenAndCheckIn',
                            { name: church.name },
                          )}
                          busy={completion.isCompleting}
                          onPress={() => {
                            read.end(followsMass ? 'mass-check-in' : 'check-in')
                            completion.handleComplete({ checkInAt: church, asMass: followsMass })
                          }}
                        />
                      ) : null}
                    </YStack>
                  )}

                  <YStack paddingBottom="$lg" />
                </YStack>

                {completion.showCompleteModal && manifest.program && (
                  <Suspense fallback={null}>
                    <ProgramCompleteModal
                      practiceId={practiceId}
                      manifest={{ ...manifest, program: manifest.program }}
                      practiceName={practiceName}
                      showRestart={manifest.program.completionBehavior === 'offer-restart'}
                      onRestart={completion.onRestart}
                      onDone={completion.dismissCompleteModal}
                    />
                  </Suspense>
                )}
              </ScreenLayout>

              <PracticeActionSheets actions={actions} />
            </YStack>
          </ReaderFrame>
        </ImageViewerProvider>
      </PageLanguageProvider>
    </PreprocessProvider>
  )
}

// The day the page is for. A program's day opened to be read is that day of the
// program, whatever today is: today's date over it would say it is today's.
function usePageCaption(manifest: PracticeManifest, readDay: number | undefined) {
  const { t } = useTranslation()
  const now = useViewedDay()
  const caption =
    manifest.program && readDay !== undefined
      ? t('program.dayOf', { day: readDay + 1, total: manifest.program.totalDays })
      : formatLocalized(now, t('practice.headerDate'))
  return caption.toLocaleLowerCase()
}

// The real header over a skeleton of the page, so nothing above the fold moves
// when the prayers arrive. External fetches (Compendium → vatican.va, Bible
// chapters → a publisher's site) can hold this for several seconds.
function PracticeLoading({
  manifest,
  readDay,
}: {
  manifest: PracticeManifest
  readDay: number | undefined
}) {
  const { t } = useTranslation()
  const router = useRouter()
  const caption = usePageCaption(manifest, readDay)
  const readingMargin = useReadingMargin()
  const actions = usePracticeActions(manifest)
  return (
    <YStack flex={1}>
      <ScreenLayout>
        <YStack gap="$lg" paddingVertical="$lg">
          <PracticeHeader
            name={localizeContent(manifest.name)}
            caption={caption}
            variant={<PracticeVariant actions={actions} />}
            actions={<PracticeActionIcons actions={actions} />}
            onBack={() => router.back()}
          />
          <YStack
            paddingHorizontal={readingMargin}
            paddingTop="$md"
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={t('practice.loadingContent')}
          >
            <PageSkeleton />
          </YStack>
        </YStack>
      </ScreenLayout>
      <PracticeActionSheets actions={actions} />
    </YStack>
  )
}

// A printed page in outline: rubric, section title, justified paragraphs with a
// short last line, a centred rule between sections. Ink wash, breathing slowly.
function PageSkeleton() {
  const breath = useSharedValue(1)

  useEffect(() => {
    breath.value = withRepeat(
      withTiming(0.45, { duration: 1100, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    )
  }, [breath])

  const style = useAnimatedStyle(() => ({ opacity: breath.value }))

  return (
    <Animated.View style={style}>
      <YStack gap="$xl">
        <SkeletonSection lines={['100%', '100%', '100%', '62%']} rubric />
        <YStack alignSelf="center" width={96} height={0.5} backgroundColor="$borderColor" />
        <SkeletonSection lines={['100%', '100%', '100%', '100%', '38%']} />
      </YStack>
    </Animated.View>
  )
}

function SkeletonSection({ lines, rubric = false }: { lines: `${number}%`[]; rubric?: boolean }) {
  return (
    <YStack gap="$md">
      {rubric && <SkeletonLine width="28%" height={9} color="$colorBurgundy" opacity={0.35} />}
      <SkeletonLine width="52%" height={20} />
      <YStack gap={14} paddingTop="$xs">
        {lines.map((width, index) => (
          <SkeletonLine key={index} width={width} height={9} />
        ))}
      </YStack>
    </YStack>
  )
}

function SkeletonLine({
  width,
  height,
  color = '$color',
  opacity = 0.1,
}: {
  width: `${number}%`
  height: number
  color?: '$color' | '$colorBurgundy'
  opacity?: number
}) {
  return (
    <YStack
      width={width}
      height={height}
      borderRadius={2}
      backgroundColor={color}
      opacity={opacity}
    />
  )
}

function PracticeMissing({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()
  return (
    <ScreenLayout>
      <YStack flex={1} alignItems="center" justifyContent="center" gap="$md" padding="$lg">
        <Text fontFamily="$body" fontSize="$3" color="$colorSecondary" textAlign="center">
          {t('practice.noContent')}
        </Text>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
        >
          <Text fontFamily="$body" fontSize="$2" color="$accent">
            {t('common.back')}
          </Text>
        </Pressable>
      </YStack>
    </ScreenLayout>
  )
}

function PracticeContentError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()
  return (
    <ScreenLayout>
      <YStack flex={1} alignItems="center" justifyContent="center" gap="$md" padding="$lg">
        <Text fontFamily="$body" fontSize="$3" color="$colorSecondary" textAlign="center">
          {t('practice.contentLoadFailed')}
        </Text>
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          accessibilityLabel={t('common.retry')}
        >
          <Text fontFamily="$body" fontSize="$2" color="$accent">
            {t('common.retry')}
          </Text>
        </Pressable>
      </YStack>
    </ScreenLayout>
  )
}

/**
 * A button at the end of a prayer. Every one is Amen's size and type, so the
 * choices beside it read as equals and are as easy to reach; Amen alone is
 * filled. `place` names the church a check-in records.
 */
function EndButton({
  label,
  accessibilityLabel,
  place,
  primary,
  busy,
  onPress,
}: {
  label: string
  accessibilityLabel?: string
  place?: string
  primary?: boolean
  busy: boolean
  onPress: () => void
}) {
  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={busy}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
    >
      <YStack
        backgroundColor={primary ? '$accent' : '$backgroundSurface'}
        borderRadius="$md"
        borderWidth={1}
        borderColor={primary ? '$accentSubtle' : '$borderColor'}
        paddingVertical="$md"
        paddingHorizontal="$md"
        alignItems="center"
        opacity={busy ? 0.6 : 1}
      >
        <Typography variant="section-title" color={primary ? '$background' : '$color'}>
          {label}
        </Typography>
        {place ? (
          <Typography variant="annotation" numberOfLines={1}>
            {place}
          </Typography>
        ) : null}
      </YStack>
    </AnimatedPressable>
  )
}

// How far down a prayer someone read, and how they left it: by its Amen, by
// marking the Mass it follows, by checking in, or just leaving. Counted once,
// as the screen closes, in quarters of the page. The page mounts in chunks, so
// the furthest point seen is measured against the page as it finally stood: a
// first chunk shorter than the screen is not the whole prayer read.
function useReadDepth(practiceId: string) {
  const furthest = useRef(0)
  const height = useRef(0)
  const ended = useRef<Counts['prayer_read']['end']>('left')
  useEffect(() => {
    const id = corpusRef(practiceId, 'practice')
    return () => {
      if (!id || height.current <= 0) return
      const seen = Math.min(1, furthest.current / height.current)
      const depth = seen >= 0.97 ? 100 : Math.floor(seen * 4) * 25
      track('prayer_read', { id, depth: String(depth), end: ended.current })
    }
  }, [practiceId])
  return useMemo(
    () => ({
      onReach: (seenTo: number, pageHeight: number) => {
        furthest.current = Math.max(furthest.current, seenTo)
        height.current = pageHeight
      },
      end: (how: Counts['prayer_read']['end']) => {
        ended.current = how
      },
    }),
    [],
  )
}
