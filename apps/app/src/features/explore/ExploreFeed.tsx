import { format } from 'date-fns'
import type { Href } from 'expo-router'
import { useRouter } from 'expo-router'
import { type ReactNode, useContext, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useGridCells, useWidthClass } from '@/components'
import { oneEditionPerWork } from '@/content/books'
import { bareId, getEntriesByKind, getEntry, isMetaId } from '@/content/contentIndex'
import type { CatalogEntry } from '@/content/manifestTypes'
import { useCatalogVersion } from '@/content/useCatalogVersion'
import { useAnnouncementBlocks } from '@/features/announcements/useAnnouncementBlocks'
import { useCelebrationDisplay } from '@/features/calendar'
import { collectionHref, warmCollection } from '@/features/collections'
import { coverFor } from '@/features/covers'
import { usePrayedOn } from '@/features/plan-of-life'
import { practiceHref } from '@/features/practices/practiceHref'
import {
  todayKey,
  usePendingHolyCards,
  useSaintOfDayBookImage,
  useSaintOfDayIndex,
} from '@/features/saints'
import { useOnViewedDay, useViewedDay, ViewedDayContext } from '@/hooks/useToday'
import { localizeContent } from '@/lib/i18n'
import { getLiturgicalSeason } from '@/lib/liturgical'
import { useGospelOfTheDay } from '@/lib/missal/use-gospel-of-the-day'
import { useOfTransfers } from '@/lib/missal/useOfTransfers'
import { usePreferencesStore } from '@/stores/preferencesStore'
import { ArtCarousel } from './ArtCarousel'
import { artFor } from './artMap'
import { toneForCelebration, toneForKey, toneForSeason } from './bgColor'
import { evangelistArtFor } from './evangelistArt'
import { FeatureBlock, type FeatureBlockData } from './FeatureBlock'
import { FeaturedCarousel } from './FeaturedCarousel'
import { FeatureTile } from './FeatureTile'
import { HolyCardEnvelopes } from './HolyCardEnvelopes'
import { useMeditationSubtitle } from './meditationSubtitle'
import { pickFeatured, practiceRow, weekdayDevotion } from './pickFeatured'
import { useSaintOfDay } from './useSaintOfDay'

const dayMs = 86_400_000
// Temporarily off: the Celebration of the Day card is hidden from the carousel.
const showCelebrationCard = false
// Temporarily off: the For this Season card is hidden from the carousel.
const showSeasonCard = false
const bookHref = (id: string): Href => ({
  pathname: '/browse/book/[bookId]',
  params: { bookId: bareId(id) },
})

/**
 * The daily featured carousel (holy cards waiting → Gospel of the Day → Saint of the Day → today's
 * weekday devotion → For this Season → Featured Reading), heading Today.
 * Derived off the liturgical day and re-derived as deferred catalog manifests
 * warm (`useCatalogVersion`).
 */
export function ExploreFeatured({ leading }: { leading?: ReactNode }) {
  const router = useRouter()
  const onViewedDay = useOnViewedDay()
  const { t } = useTranslation()
  const catalogVersion = useCatalogVersion()
  const today = useViewedDay()
  const season = getLiturgicalSeason(today, 'of', useOfTransfers())
  const saint = useSaintOfDay()
  const celebrationDisplay = useCelebrationDisplay(saint?.celebration)
  const { data: gospel } = useGospelOfTheDay()
  const featured = pickFeatured(season, today)
  const envelopes = usePendingHolyCards()
  const dayIndex = Math.floor(today.getTime() / dayMs)

  // Re-derive only when the catalog warms in (catalogVersion), not on every
  // unrelated re-render (clock tick, theme, gospel/saint query settling).
  const contentLanguage = usePreferencesStore((s) => s.contentLanguage)
  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on catalogVersion
  const books = useMemo(
    () =>
      oneEditionPerWork(
        getEntriesByKind('book').filter(([id]) => !isMetaId(id)),
        contentLanguage,
      ),
    [catalogVersion, contentLanguage],
  )
  const goBook = (id: string) => router.push(bookHref(id))
  const goCollection = (id: string) => {
    warmCollection(id)
    router.push(collectionHref(id))
  }

  const announced = useAnnouncementBlocks(today)
  const blocks: FeatureBlockData[] = []

  if (gospel) {
    const preview =
      gospel.text.length > 130 ? `${gospel.text.slice(0, 130).trimEnd()}…` : gospel.text
    blocks.push({
      key: 'gospel',
      label: t('explore.dailyLiturgy'),
      title: gospel.citation ?? t('explore.dailyLiturgy'),
      subtitle: preview,
      image: evangelistArtFor(gospel.citation, dayIndex),
      tone: toneForKey('daily-liturgy'),
      onPress: () =>
        router.push(
          onViewedDay({
            pathname: '/pray/[practiceId]',
            params: { practiceId: 'daily-liturgy' },
          }),
        ),
    })
  }

  if (showCelebrationCard && saint) {
    blocks.push({
      key: 'celebration',
      label: t('explore.celebrationOfDay'),
      title: celebrationDisplay.name,
      subtitle: t(`calendar.rank.${saint.celebration.rank}`),
      tone: toneForCelebration(saint.celebration.entry.category, season),
      onPress: () => router.push(onViewedDay({ pathname: '/saints/today' })),
    })
  }

  // Saint of the Day — the fixed day-by-day saint from Pictorial Lives of the
  // Saints (distinct from the liturgical celebration above). Opens the
  // `saint-of-the-day` practice (today's life + reflection from the book).
  const saintIndex = useSaintOfDayIndex()
  const saintEntry = saintIndex?.[todayKey(today)]
  const saintBookImage = useSaintOfDayBookImage(saintEntry?.chapter)
  if (saintEntry) {
    const reflection = saintEntry.reflection ? localizeContent(saintEntry.reflection) : undefined
    blocks.push({
      key: 'saint',
      label: t('explore.saintOfDay'),
      title: localizeContent(saintEntry.name),
      subtitle: reflection ?? t('explore.saintReadingTagline'),
      image: saintBookImage,
      tone: toneForKey('saint-of-the-day'),
      onPress: () =>
        router.push(
          onViewedDay({
            pathname: '/pray/[practiceId]',
            params: { practiceId: 'saint-of-the-day' },
          }),
        ),
    })
  }

  const wd = weekdayDevotion(today)
  const wdColl = getEntry(wd.collectionId)
  if (wdColl) {
    blocks.push({
      key: 'weekday',
      label: t('explore.todaysDevotion'),
      title: localizeContent(wdColl.name ?? {}),
      // The name already carries the day's theme ("Domingo — A Trindade…"),
      // so the card reads on into the collection's own opening words.
      subtitle: wdColl.description
        ? localizeContent(wdColl.description).replace(/\*/g, '')
        : t(`explore.devotionTheme.${wd.themeKey}`),
      image: artFor(wd.collectionId),
      cover: coverFor(wdColl),
      coverTitle: localizeContent(wdColl.name ?? {}),
      tone: toneForKey(wd.collectionId),
      onPress: () => goCollection(wd.collectionId),
    })
  }

  const seasonColl = getEntry(featured.seasonCollectionId)
  if (showSeasonCard && seasonColl) {
    blocks.push({
      key: 'season',
      label: t('explore.forThisSeason'),
      title: localizeContent(seasonColl.name ?? {}),
      subtitle: t(featured.seasonTaglineKey),
      image: artFor(featured.seasonCollectionId),
      cover: coverFor(seasonColl),
      tone: toneForSeason(season),
      onPress: () => goCollection(featured.seasonCollectionId),
    })
  }

  if (books.length > 0) {
    // Rotate the featured reading weekly, not daily — the page shouldn't churn
    // for its own sake (the Saint of the Day carries the per-day freshness).
    const weekIndex = Math.floor(dayIndex / 7)
    const [bookId, bookEntry] = books[weekIndex % books.length]
    blocks.push({
      key: 'reading',
      label: t('explore.featuredReading'),
      title: localizeContent(bookEntry.name ?? bookEntry.title ?? {}),
      subtitle: bookEntry.author ? localizeContent(bookEntry.author) : undefined,
      image: artFor(bookId),
      cover: coverFor(bookEntry),
      tone: toneForKey(bookId),
      onPress: () => goBook(bookId),
    })
  }

  // Once met, the desk's cards stay, at the end.
  blocks.push(...announced.last)

  return (
    <FeaturedCarousel
      blocks={blocks}
      leading={[
        // The desk's own cards come first: they run for a season and say what is on now.
        ...announced.first.map(({ key, ...block }) => <FeatureBlock key={key} {...block} />),
        envelopes && envelopes.length > 0 && <HolyCardEnvelopes pending={envelopes} />,
        leading,
      ]}
    />
  )
}

/** The Daily Meditations row, shown on Today below the plan. */
export function DailyMeditations() {
  const { t } = useTranslation()
  const catalogVersion = useCatalogVersion()
  const today = useViewedDay()
  const featured = pickFeatured(getLiturgicalSeason(today, 'of', useOfTransfers()), today)
  const prayed = usePrayedOn(format(today, 'yyyy-MM-dd'))

  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on catalogVersion
  const meditations = useMemo(
    () => practiceRow(featured.meditationRow),
    [catalogVersion, featured.meditationRow],
  )

  if (meditations.length === 0) return null

  return (
    <ArtCarousel title={t('explore.dailyMeditations')}>
      {meditations.map(([id, entry, subtitleKey]) => (
        <MeditationTile
          key={id}
          id={id}
          entry={entry}
          subtitleKey={subtitleKey}
          prayed={prayed.has(bareId(id))}
        />
      ))}
    </ArtCarousel>
  )
}

/**
 * One Daily Meditations card. Lazily resolves today's meditation title/theme
 * (Alphonsus/Divine Intimacy chapter heading, the Opus Dei title, the Patristic
 * reading's source) and shows it as the subtitle, falling back to the card's
 * fixed tagline while loading or on web/error.
 */
function MeditationTile({
  id,
  entry,
  subtitleKey,
  prayed,
}: {
  id: string
  entry: CatalogEntry
  subtitleKey: string
  prayed: boolean
}) {
  const { t } = useTranslation()
  const dynamicSubtitle = useMeditationSubtitle(id)
  // Where the row wraps instead of scrolling, its cards share the column out
  // between them rather than leave a ragged end.
  const { medium } = useWidthClass()
  const { cell } = useGridCells(170, 14, 2)
  const router = useRouter()
  const viewed = useContext(ViewedDayContext)
  const onViewedDay = useOnViewedDay()
  // A meditation opens on the day Today shows; a program's page keeps its own dates.
  const href = practiceHref(bareId(id))
  const prayer = href.pathname === '/pray/[practiceId]'
  // On another day than today the card opens with a plain push: through the
  // iOS zoom link the meditation opens on today, not the day Today shows
  // (Android, which has no zoom, keeps the day either way).
  const otherDay = prayer && viewed !== undefined
  return (
    <FeatureTile
      width={medium ? cell : undefined}
      height={medium ? 264 : undefined}
      title={localizeContent(entry.name ?? {})}
      subtitle={dynamicSubtitle ?? t(subtitleKey)}
      image={artFor(id)}
      tone={toneForKey(id)}
      prayed={prayed}
      href={otherDay ? undefined : href}
      onPress={otherDay ? () => router.push(onViewedDay(href)) : undefined}
    />
  )
}
