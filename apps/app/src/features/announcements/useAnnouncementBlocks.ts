import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { type Href, useRouter } from 'expo-router'
import { useEffect, useMemo } from 'react'

import { toneForKey } from '@/features/explore/bgColor'
import type { FeatureBlockData } from '@/features/explore/FeatureBlock'
import i18n from '@/lib/i18n'
import { track } from '@/lib/usage'

import {
  carouselAnnouncements,
  copyFor,
  metAlready,
  routeFor,
  seenIds,
  tonightLine,
} from './audience'
import { loadSeen, markSeen, seenQueryKey } from './seen'
import { takeSnapshot } from './snapshot'
import { useAnnouncements } from './useAnnouncements'

// Counted once a launch, however often Today draws the carousel.
const shownThisLaunch = new Set<string>()

type Placed = { block: FeatureBlockData; id: string; met: boolean }

/**
 * The desk's carousel cards for this person, as blocks: `first` for the head of Today's
 * carousel, `last` for its end, where a card goes once this person has met it (tapped it, or
 * opened or closed the opening card of its program). One that walks a program says tonight's
 * line and opens tonight's day.
 */
export function useAnnouncementBlocks(today: Date): {
  first: FeatureBlockData[]
  last: FeatureBlockData[]
} {
  const router = useRouter()
  const queryClient = useQueryClient()
  const announcements = useAnnouncements()
  const { data: seen } = useQuery({
    queryKey: seenQueryKey,
    queryFn: loadSeen,
    staleTime: Number.POSITIVE_INFINITY,
  })
  const { mutate: markAsSeen } = useMutation({
    mutationKey: ['announcement-seen'],
    mutationFn: markSeen,
    onSuccess: (next) => queryClient.setQueryData(seenQueryKey, next),
  })
  const dayKey = today.toDateString()
  // biome-ignore lint/correctness/useExhaustiveDependencies: keyed on the day, not the instant
  const placed = useMemo((): Placed[] => {
    // Without `seen` a met card would open at the head and jump to the end.
    if (!announcements || !seen) return []
    const now = new Date()
    return carouselAnnouncements(announcements, takeSnapshot(announcements, now)).flatMap((a) => {
      const copy = copyFor(a, i18n.language)
      const route = routeFor(a, now)
      if (!copy || !route) return []
      const tonight = a.program && tonightLine(a.program, i18n.language, now)
      const block: FeatureBlockData = {
        key: `announcement-${a.id}`,
        label: copy.label ?? '',
        title: copy.title,
        subtitle: tonight ?? copy.body,
        image: a.image ? { uri: a.image } : undefined,
        tone: toneForKey(a.id),
        onPress: () => {
          track('announcement_opened', { id: a.id, from: 'carousel' })
          markAsSeen(seenIds(a))
          router.push(route as Href)
        },
      }
      return [{ block, id: a.id, met: metAlready(a, seen) }]
    })
  }, [announcements, seen, dayKey, router, markAsSeen])

  useEffect(() => {
    for (const { id } of placed) {
      if (shownThisLaunch.has(id)) continue
      shownThisLaunch.add(id)
      track('announcement_shown', { id, from: 'carousel' })
    }
  }, [placed])

  return {
    first: placed.filter((p) => !p.met).map((p) => p.block),
    last: placed.filter((p) => p.met).map((p) => p.block),
  }
}
