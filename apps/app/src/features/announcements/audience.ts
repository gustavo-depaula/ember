import { differenceInCalendarDays, parseISO } from 'date-fns'

import type { Announcement, AnnouncementProgram, Audience, Copy, ProgramState } from './types'

/** The person and device an announcement is weighed against, read once when it would show. */
export type Snapshot = {
  language: string
  platform: string
  version: string
  now: number
  // Keyed by bare practice id; a practice absent here was never joined.
  programs: Record<string, ProgramState>
  planPractices: Set<string>
}

// The desk may name a practice by its corpus id; the plan knows it bare.
export function barePractice(id: string): string {
  return id.replace(/^practice\//, '')
}

const parts = (version: string) => version.split('.').map((n) => Number.parseInt(n, 10) || 0)

/** Compares x.y.z versions part by part; a missing part counts as 0. */
export function compareVersions(a: string, b: string): number {
  const [x, y] = [parts(a), parts(b)]
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const diff = (x[i] ?? 0) - (y[i] ?? 0)
    if (diff !== 0) return Math.sign(diff)
  }
  return 0
}

export function isInWindow(announcement: Announcement, now: number): boolean {
  if (announcement.startsAt !== undefined && now < announcement.startsAt) return false
  if (announcement.endsAt !== undefined && now >= announcement.endsAt) return false
  return true
}

/** The copy in the app's language; an announcement without one is not shown rather than shown in another. */
export function copyFor(announcement: Announcement, language: string): Copy | undefined {
  return announcement.content[language as keyof Announcement['content']]
}

export function matchesAudience(audience: Audience, snapshot: Snapshot): boolean {
  const { languages, platforms, minVersion, program, plan } = audience
  if (languages && !languages.some((l) => l === snapshot.language)) return false
  if (platforms && !platforms.some((p) => p === snapshot.platform)) return false
  if (minVersion && compareVersions(snapshot.version, minVersion) < 0) return false
  if (program) {
    const state = snapshot.programs[barePractice(program.practice)] ?? 'not-joined'
    if (state !== program.state) return false
  }
  if (plan && snapshot.planPractices.has(barePractice(plan.practice)) !== plan.has) return false
  return true
}

const reaches = (a: Announcement, snapshot: Snapshot) =>
  isInWindow(a, snapshot.now) &&
  !!copyFor(a, snapshot.language) &&
  matchesAudience(a.audience, snapshot)

/** The one card to show on opening: the first, in the relay's order, that is live, unseen, in this language and meant for this person. */
export function pickAnnouncement(
  announcements: Announcement[],
  snapshot: Snapshot,
  seen: Set<string>,
): Announcement | undefined {
  return announcements.find(
    (a) => a.placement !== 'carousel' && !seen.has(a.id) && reaches(a, snapshot),
  )
}

/** The carousel cards for this person, in the relay's order; a card leads somewhere or is left out. */
export function carouselAnnouncements(
  announcements: Announcement[],
  snapshot: Snapshot,
): Announcement[] {
  return announcements.filter(
    (a) =>
      a.placement === 'carousel' &&
      reaches(a, snapshot) &&
      routeFor(a, new Date(snapshot.now)) !== undefined,
  )
}

/** What `seen` keeps for an announcement met here: itself, and the program it walks. */
export function seenIds(announcement: Announcement): string[] {
  const program = announcement.program
  return program
    ? [announcement.id, `program:${barePractice(program.practice)}`]
    : [announcement.id]
}

/** Met already, by a tap on it or on any card of its program: it keeps its place at the carousel's end. */
export function metAlready(announcement: Announcement, seen: Set<string>): boolean {
  return seenIds(announcement).some((id) => seen.has(id))
}

/** Tonight's night of the program, from 0; undefined before its first day or after its last. */
export function programNight(program: AnnouncementProgram, now: Date): number | undefined {
  const night = differenceInCalendarDays(now, parseISO(program.startsOn))
  return night >= 0 && night < program.days ? night : undefined
}

/** Tonight's line in this language, when the desk wrote one. */
export function tonightLine(
  program: AnnouncementProgram,
  language: string,
  now: Date,
): string | undefined {
  const night = programNight(program, now)
  if (night === undefined) return undefined
  return (
    program.nights?.[language as keyof NonNullable<AnnouncementProgram['nights']>]?.[night] ||
    undefined
  )
}

/** Where the announcement leads: its route, else tonight's day of its program. */
export function routeFor(announcement: Announcement, now: Date): string | undefined {
  if (announcement.route) return announcement.route
  const program = announcement.program
  const night = program && programNight(program, now)
  if (!program || night === undefined) return undefined
  return `/pray/${barePractice(program.practice)}?programDay=${night}`
}

/** The practices the audiences ask about, so only their state is read. */
export function practicesAsked(announcements: Announcement[]): string[] {
  const ids = announcements.flatMap((a) => [
    a.audience.program?.practice,
    a.audience.plan?.practice,
  ])
  return [...new Set(ids.filter((id): id is string => !!id).map(barePractice))]
}
