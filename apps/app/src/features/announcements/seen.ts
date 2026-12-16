import { getPreference, setPreference } from '@/db/repositories/preferences'

// This device's own: an announcement seen here may still be news on another.
const seenKey = 'announcements.seen'

export const seenQueryKey = ['announcements-seen'] as const

export async function loadSeen(): Promise<Set<string>> {
  const stored = await getPreference(seenKey)
  return new Set(stored ? (JSON.parse(stored) as string[]) : [])
}

/**
 * Once shown and closed, either way, an opening card never shows again; a carousel card once
 * tapped moves to the carousel's end. Also kept: `program:<practice>`, met through any of its
 * announcements, which outlives the one that was met.
 */
export async function markSeen(ids: string[]): Promise<Set<string>> {
  const seen = await loadSeen()
  const fresh = ids.filter((id) => !seen.has(id))
  if (fresh.length === 0) return seen
  for (const id of fresh) seen.add(id)
  await setPreference(seenKey, JSON.stringify([...seen]))
  return seen
}
