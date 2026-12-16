import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as Notifications from 'expo-notifications'
import { type Href, usePathname, useRootNavigationState, useRouter, useSegments } from 'expo-router'
import { useEffect, useState } from 'react'

import { relay } from '@/features/sync/relay'
import i18n from '@/lib/i18n'
import { track } from '@/lib/usage'
import { usePreferencesStore } from '@/stores/preferencesStore'

import { AnnouncementCard } from './AnnouncementCard'
import { copyFor, pickAnnouncement } from './audience'
import { syncPushToken } from './push'
import { loadSeen, markSeen, seenQueryKey } from './seen'
import { takeSnapshot } from './snapshot'
import type { Announcement } from './types'

// At most one announcement a launch: once one is shown, or the app was opened
// from one's push, nothing else is offered until the next.
let announcedThisLaunch = false

/**
 * The announcements the admin desk publishes: the card on Today, the pushes
 * tapped, and this device's push token kept with the relay. Mounted once at the
 * root.
 */
export function AnnouncementHost() {
  const router = useRouter()
  const queryClient = useQueryClient()
  // Read once: a launch that began in onboarding, or before it, is never
  // interrupted, even after onboarding ends.
  const [onboarded] = useState(() => usePreferencesStore.getState().onboarding === 'done')
  // Only on Today itself, never over a prayer, a reader, or a screen opened from a link.
  const pathname = usePathname()
  const segments: string[] = useSegments()
  const onToday = pathname === '/' && segments[1] === '(today)'
  const navReady = !!useRootNavigationState()?.key

  // A failed fetch is counted by the query cache (keyed 'announcements') and
  // otherwise shows nothing: the card is optional and nothing is lost.
  const { data: announcements } = useQuery({
    queryKey: ['announcements'],
    queryFn: async () => (await relay.announcements()).announcements,
    staleTime: 5 * 60_000,
    enabled: onboarded,
  })
  const { data: seen } = useQuery({
    queryKey: seenQueryKey,
    queryFn: loadSeen,
    staleTime: Number.POSITIVE_INFINITY,
  })
  const seenMutation = useMutation({
    mutationKey: ['announcement-seen'],
    mutationFn: markSeen,
    onSuccess: (next) => queryClient.setQueryData(seenQueryKey, next),
  })
  const markAsSeen = seenMutation.mutate

  const [current, setCurrent] = useState<Announcement>()
  const [pendingRoute, setPendingRoute] = useState<string>()

  useEffect(() => {
    if (announcedThisLaunch || !onToday || !announcements || !seen) return
    const next = pickAnnouncement(announcements, takeSnapshot(announcements, new Date()), seen)
    if (!next) return
    announcedThisLaunch = true
    setCurrent(next)
    track('announcement_shown', { id: next.id })
  }, [onToday, announcements, seen])

  // A push tapped, live or the one that launched the app.
  useEffect(() => {
    const opened = (response: Notifications.NotificationResponse | null) => {
      const data = response?.notification.request.content.data
      if (typeof data?.announcement !== 'string') return
      announcedThisLaunch = true
      markAsSeen(data.announcement)
      track('announcement_opened', { id: data.announcement, from: 'push' })
      // Before onboarding is done the app holds only onboarding: nowhere to go yet.
      if (typeof data.route === 'string' && onboarded) setPendingRoute(data.route)
    }
    void Notifications.getLastNotificationResponseAsync().then((response) => {
      opened(response)
      // Kept, it would be read again by any later mount as if tapped anew.
      if (response) Notifications.clearLastNotificationResponse()
    })
    const sub = Notifications.addNotificationResponseReceivedListener(opened)
    return () => sub.remove()
  }, [markAsSeen, onboarded])

  // A cold start's tap arrives before the navigator can take a route.
  useEffect(() => {
    if (!pendingRoute || !navReady) return
    router.push(pendingRoute as Href)
    setPendingRoute(undefined)
  }, [pendingRoute, navReady, router])

  useEffect(() => {
    syncPushToken()
    // The relay sends each push in its language, so a new one is told at once.
    i18n.on('languageChanged', syncPushToken)
    return () => i18n.off('languageChanged', syncPushToken)
  }, [])

  const copy = current && copyFor(current, i18n.language)
  if (!current || !copy) return undefined

  const close = () => {
    markAsSeen(current.id)
    setCurrent(undefined)
  }

  return (
    <AnnouncementCard
      copy={copy}
      image={current.image}
      onOpen={() => {
        track('announcement_opened', { id: current.id })
        close()
        if (current.route) router.push(current.route as Href)
      }}
      onDismiss={() => {
        track('announcement_dismissed', { id: current.id })
        close()
      }}
    />
  )
}
