import { getPreference, setPreference } from '@/db/repositories/preferences'

// This device's own: an announcement seen here may still be news on another.
const seenKey = 'announcements.seen'

export const seenQueryKey = ['announcements-seen'] as const

export async function loadSeen(): Promise<Set<string>> {
  const stored = await getPreference(seenKey)
  return new Set(stored ? (JSON.parse(stored) as string[]) : [])
}

/** Once shown and closed, either way, an announcement never shows again. */
export async function markSeen(id: string): Promise<Set<string>> {
  const seen = await loadSeen()
  if (seen.has(id)) return seen
  seen.add(id)
  await setPreference(seenKey, JSON.stringify([...seen]))
  return seen
}
