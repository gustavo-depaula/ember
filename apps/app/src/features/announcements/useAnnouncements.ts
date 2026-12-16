import { useQuery } from '@tanstack/react-query'

import { relay } from '@/features/sync/relay'

/**
 * The live announcements, fetched once for the opening card and the carousel alike. A failed
 * fetch is counted by the query cache (keyed 'announcements') and otherwise shows nothing: an
 * announcement is optional and nothing is lost.
 */
export function useAnnouncements(enabled = true) {
  return useQuery({
    queryKey: ['announcements'],
    queryFn: async () => (await relay.announcements()).announcements,
    staleTime: 5 * 60_000,
    enabled,
  }).data
}
