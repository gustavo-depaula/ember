// How fresh a church's times are, as its page tells it. Times confirmed by a visitor, or corrected
// from the desk, in the last 60 days are fresh; otherwise the page says when they were last
// checked by anyone (an import counts) and that they may be out of date.

export const freshForDays = 60

export type Freshness =
  | { state: 'fresh'; confirmedAt?: Date; correctedAt?: Date }
  | { state: 'stale'; checkedAt?: Date }

export function freshness(
  church: { lastConfirmedAt?: string; lastCorrectedAt?: string; lastVerifiedAt?: string | null },
  now: Date,
): Freshness {
  const at = (iso: string | null | undefined) => (iso ? new Date(iso) : undefined)
  const confirmedAt = at(church.lastConfirmedAt)
  const correctedAt = at(church.lastCorrectedAt)
  const since = now.getTime() - freshForDays * 86_400_000
  const recent = (date: Date | undefined) => !!date && date.getTime() >= since
  if (recent(confirmedAt) || recent(correctedAt))
    return { state: 'fresh', confirmedAt, correctedAt }
  const checked = [confirmedAt, correctedAt, at(church.lastVerifiedAt)]
    .filter((date): date is Date => !!date)
    .sort((a, b) => b.getTime() - a.getTime())
  return { state: 'stale', checkedAt: checked[0] }
}
