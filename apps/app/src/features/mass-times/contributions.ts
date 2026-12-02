import { getPreference, setPreference } from '@/db/repositories/preferences'
import { type CorrectionOutcome, fetchOutcomes } from '@/lib/mass-times'

// The corrections this install sent, kept so it can tell the person what came of each: the
// backend answers how a correction was settled to whoever holds its id, and only this device
// does. Kept in the device's own preferences, beside what it has already shown.

export type Contribution = {
  id: string
  churchId: string
  churchName: string
  sentAt: string
  comment?: string
  status: CorrectionOutcome['status']
  settledAt?: string
  // Its outcome was shown on Today, or told by a notification while the app was closed.
  seen?: boolean
  notified?: boolean
}

const key = 'mass-times.contributions'
// The address last left on the form, offered again next time.
const emailKey = 'mass-times.contact-email'

export async function loadContributions(): Promise<Contribution[]> {
  const stored = await getPreference(key)
  return stored ? (JSON.parse(stored) as Contribution[]) : []
}

async function save(list: Contribution[]): Promise<Contribution[]> {
  await setPreference(key, JSON.stringify(list))
  return list
}

/** Newest first. */
export async function recordContribution(
  sent: Omit<Contribution, 'status' | 'sentAt'>,
): Promise<Contribution[]> {
  const list = await loadContributions()
  return save([{ ...sent, status: 'pending', sentAt: new Date().toISOString() }, ...list])
}

/**
 * Asks after the corrections still pending and keeps what the desk decided. A settled one is not
 * asked after again: the desk can undo a resolution, but what the person was told stands.
 */
export async function refreshContributions(): Promise<Contribution[]> {
  const list = await loadContributions()
  const pending = list.filter((c) => c.status === 'pending')
  if (pending.length === 0) return list
  const outcomes = new Map((await fetchOutcomes(pending.map((c) => c.id))).map((o) => [o.id, o]))
  const settled = list.map((c) => {
    const outcome = outcomes.get(c.id)
    if (c.status !== 'pending' || !outcome || outcome.status === 'pending') return c
    return { ...c, status: outcome.status, settledAt: outcome.reviewedAt }
  })
  return settled.some((c, i) => c !== list[i]) ? save(settled) : list
}

/** Settled since the person last looked. */
export function unseenOutcomes(list: Contribution[]): Contribution[] {
  return list.filter((c) => c.status !== 'pending' && !c.seen)
}

async function mark(ids: string[], flag: 'seen' | 'notified'): Promise<Contribution[]> {
  const list = await loadContributions()
  return save(list.map((c) => (ids.includes(c.id) ? { ...c, [flag]: true } : c)))
}

export const markSeen = (ids: string[]) => mark(ids, 'seen')
export const markNotified = (ids: string[]) => mark(ids, 'notified')

export const loadContactEmail = () => getPreference(emailKey)
export const saveContactEmail = (email: string) => setPreference(emailKey, email)

/** Nothing left to ask the desk about, nor to tell: the background check can stop. */
export const allTold = (list: Contribution[]) =>
  list.every((c) => c.status !== 'pending' && (c.seen || c.notified))
