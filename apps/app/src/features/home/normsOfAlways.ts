import { bareId } from '@/content/contentIndex'

/**
 * The norms kept all day rather than at an hour, as the Opus Dei plan of life
 * has them. Wording comes from opusdei.org's public pages only.
 */
export const normsOfAlways = [
  'presence',
  'love',
  'aspirations',
  'spiritualCommunions',
  'thanksgiving',
  'reparation',
] as const

export type NormOfAlways = (typeof normsOfAlways)[number]

export const normPractice: Record<NormOfAlways, { practiceId: string; icon: string }> = {
  presence: { practiceId: 'presence-of-god', icon: 'prayer' },
  love: { practiceId: 'acts-of-love', icon: 'sacred-heart' },
  aspirations: { practiceId: 'aspirations', icon: 'candle' },
  spiritualCommunions: { practiceId: 'spiritual-communions', icon: 'eucharist' },
  thanksgiving: { practiceId: 'acts-of-thanksgiving', icon: 'hand-heart' },
  reparation: { practiceId: 'acts-of-reparation', icon: 'cross' },
}

const turnMinutes = 120

/** The norm the card brings to mind now: a different one every two hours. */
export function normAt(minuteOfDay: number): NormOfAlways {
  return normsOfAlways[Math.floor(minuteOfDay / turnMinutes) % normsOfAlways.length]
}

// Practices only the Opus Dei template puts in a plan. The app keeps no record
// of which template was adopted, so holding any of them marks the plan.
const obraOnly = new Set([
  'preces-opus-dei',
  'mental-prayer-opus-dei',
  'morning-offering-opus-dei',
  'three-hail-marys-opus-dei',
  'holy-water-opus-dei',
  'saturday-mortification-opus-dei',
])

export function followsObraPlan(practiceIds: string[]): boolean {
  return practiceIds.some((id) => obraOnly.has(bareId(id)))
}
