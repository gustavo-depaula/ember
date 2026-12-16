import { z } from 'zod'
import type { Db } from './support'

// Announcements: a card the app shows on opening, or one at the head of Today's carousel, written on the admin desk and served from here.
// The relay knows nothing of the person reading: it hands every live announcement to every app,
// and each app keeps those its own state qualifies it for (its language, its plan of life, where
// it stands in a program). A push can only be aimed by what a push token says of its device:
// language, platform and version.
//
// Written against `Db` like support.ts, so the admin Worker runs the same queries on its RELAY
// binding, and the desk's page can import the types.

export const copyLanguages = ['pt-BR', 'en-US'] as const
export type CopyLanguage = (typeof copyLanguages)[number]

const copySchema = z.object({
  // The small capitals over the title.
  label: z.string().trim().min(1).max(60).optional(),
  title: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(1000),
  action: z.string().trim().min(1).max(40).optional(),
})

const practiceId = z.string().trim().min(1).max(120)

export const audienceSchema = z.object({
  languages: z.array(z.enum(copyLanguages)).min(1).optional(),
  platforms: z
    .array(z.enum(['ios', 'android']))
    .min(1)
    .optional(),
  minVersion: z
    .string()
    .regex(/^\d+\.\d+\.\d+$/, 'a version is x.y.z')
    .optional(),
  program: z
    .object({ practice: practiceId, state: z.enum(['not-joined', 'joined', 'finished']) })
    .optional(),
  plan: z.object({ practice: practiceId, has: z.boolean() }).optional(),
})

// A program the announcement walks through by date, as the novena does: the app marks each night
// gone, tonight and to come, says tonight's line, and opens tonight's day.
const programSchema = z.object({
  practice: practiceId,
  startsOn: z.iso.date(),
  days: z.number().int().min(1).max(60),
  // One short line a night, in each language, e.g. "Santo Irineu · Eis que virá o Rei".
  nights: z
    .object({
      'pt-BR': z.array(z.string().trim().max(80)).max(60).optional(),
      'en-US': z.array(z.string().trim().max(80)).max(60).optional(),
    })
    .optional(),
})

export const placements = ['card', 'carousel'] as const
export type Placement = (typeof placements)[number]

export const announcementSchema = z
  .object({
    id: z
      .string()
      .max(64)
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'an id is a slug: a-z, 0-9 and single hyphens'),
    // The card over Today, once; or a card at the head of Today's carousel for as long as it runs.
    placement: z.enum(placements),
    priority: z.number().int().min(-1000).max(1000),
    startsAt: z.number().int().positive().optional(),
    endsAt: z.number().int().positive().optional(),
    content: z.object({ 'pt-BR': copySchema.optional(), 'en-US': copySchema.optional() }),
    image: z
      .url({ protocol: /^https$/ })
      .max(500)
      .optional(),
    route: z
      .string()
      .max(200)
      .regex(/^\/\S*$/, 'a route is an app path, starting with /')
      .optional(),
    program: programSchema.optional(),
    audience: audienceSchema,
  })
  .refine((a) => a.content['pt-BR'] || a.content['en-US'], {
    message: 'write the copy in at least one language',
    path: ['content'],
  })
  .refine((a) => !a.startsAt || !a.endsAt || a.startsAt < a.endsAt, {
    message: 'it must end after it starts',
    path: ['endsAt'],
  })

export type Copy = z.infer<typeof copySchema>
export type AnnouncementProgram = z.infer<typeof programSchema>
export type Audience = z.infer<typeof audienceSchema>
export type Announcement = z.infer<typeof announcementSchema>

export const announcementStatuses = ['draft', 'live', 'ended'] as const
export type AnnouncementStatus = (typeof announcementStatuses)[number]

/** What the desk sees of an announcement: what the app is served, and its life on the desk. */
export type AnnouncementRecord = Announcement & {
  status: AnnouncementStatus
  createdAt: number
  updatedAt: number
  pushedAt?: number
  pushedCount?: number
  /** Installs that reported each, from the usage counts. */
  counts: { shown: number; opened: number; dismissed: number }
}

type Row = {
  id: string
  status: AnnouncementStatus
  placement: Placement
  priority: number
  starts_at: number | null
  ends_at: number | null
  content: string
  image: string | null
  route: string | null
  program: string | null
  audience: string
  created_at: number
  updated_at: number
  pushed_at: number | null
  pushed_count: number | null
}

// The app reads absent fields as absent, so a null never goes out.
function served(row: Row): Announcement {
  return {
    id: row.id,
    placement: row.placement,
    priority: row.priority,
    ...(row.starts_at === null ? {} : { startsAt: row.starts_at }),
    ...(row.ends_at === null ? {} : { endsAt: row.ends_at }),
    content: JSON.parse(row.content),
    ...(row.image === null ? {} : { image: row.image }),
    ...(row.route === null ? {} : { route: row.route }),
    ...(row.program === null ? {} : { program: JSON.parse(row.program) }),
    audience: JSON.parse(row.audience),
  }
}

/** What `GET /announcements` serves: live, inside its window, the highest priority first. */
export async function liveAnnouncements(db: Db, now = Date.now()): Promise<Announcement[]> {
  const { results } = await db
    .prepare(
      `SELECT * FROM announcements WHERE status = 'live'
        AND (starts_at IS NULL OR starts_at <= ?1) AND (ends_at IS NULL OR ends_at > ?1)
        ORDER BY priority DESC, updated_at DESC`,
    )
    .bind(now)
    .all<Row>()
  return results.map(served)
}

// ── Push tokens ─────────────────────────────────────────────────────────────

// What Notifications.getExpoPushTokenAsync hands the app. Expo's push service is the only one
// the desk sends through, so anything else could never be delivered.
export const pushTokenSchema = z.string().regex(/^Expo(nent)?PushToken\[[^\]]{1,200}\]$/)

export type PushRegistration = {
  token: string
  platform: 'ios' | 'android'
  language: string
  version: string
  install?: string
}

/** A device's push token, registered again on each launch: a token that failed is new again. */
export async function registerPushToken(
  db: Db,
  r: PushRegistration,
  now = Date.now(),
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO push_tokens (token, install, platform, language, version, created_at, seen_at)
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6)
        ON CONFLICT (token) DO UPDATE SET install = excluded.install, platform = excluded.platform,
          language = excluded.language, version = excluded.version, seen_at = excluded.seen_at,
          failed_at = NULL`,
    )
    .bind(r.token, r.install ?? null, r.platform, r.language, r.version, now)
    .run()
}

export async function forgetPushToken(db: Db, token: string): Promise<void> {
  await db.prepare('DELETE FROM push_tokens WHERE token = ?').bind(token).run()
}

// ── The desk ────────────────────────────────────────────────────────────────

const shownEvents = {
  announcement_shown: 'shown',
  announcement_opened: 'opened',
  announcement_dismissed: 'dismissed',
} as const

export async function listAnnouncements(db: Db): Promise<AnnouncementRecord[]> {
  const { results } = await db
    .prepare(
      `SELECT * FROM announcements
        ORDER BY CASE status WHEN 'live' THEN 0 WHEN 'draft' THEN 1 ELSE 2 END, updated_at DESC`,
    )
    .all<Row>()
  if (results.length === 0) return []
  // Bounded by day, which the analytics index leads with; nothing can be shown before it exists.
  const since = new Date(Math.min(...results.map((r) => r.created_at)) - 86_400_000)
    .toISOString()
    .slice(0, 10)
  const counts = await db
    .prepare(
      `SELECT json_extract(props, '$.id') AS id, name, COUNT(DISTINCT install) AS n FROM analytics
        WHERE day >= ? AND name IN (${Object.keys(shownEvents)
          .map((name) => `'${name}'`)
          .join(', ')})
        GROUP BY 1, 2`,
    )
    .bind(since)
    .all<{ id: string; name: keyof typeof shownEvents; n: number }>()
  return results.map((row) => {
    const of = (what: (typeof shownEvents)[keyof typeof shownEvents]) =>
      counts.results.find((c) => c.id === row.id && shownEvents[c.name] === what)?.n ?? 0
    return {
      ...served(row),
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      ...(row.pushed_at === null ? {} : { pushedAt: row.pushed_at }),
      ...(row.pushed_count === null ? {} : { pushedCount: row.pushed_count }),
      counts: { shown: of('shown'), opened: of('opened'), dismissed: of('dismissed') },
    }
  })
}

export async function getAnnouncement(db: Db, id: string): Promise<AnnouncementRecord | undefined> {
  return (await listAnnouncements(db)).find((a) => a.id === id)
}

const columns = (a: Announcement) => [
  a.placement,
  a.priority,
  a.startsAt ?? null,
  a.endsAt ?? null,
  JSON.stringify(a.content),
  a.image ?? null,
  a.route ?? null,
  a.program ? JSON.stringify(a.program) : null,
  JSON.stringify(a.audience),
]

/** A new announcement, as a draft. Undefined when the id is taken. */
export async function createAnnouncement(
  db: Db,
  a: Announcement,
  now = Date.now(),
): Promise<AnnouncementRecord | undefined> {
  const made = await db
    .prepare(
      `INSERT INTO announcements (id, status, placement, priority, starts_at, ends_at, content, image,
          route, program, audience, created_at, updated_at)
        VALUES (?, 'draft', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING RETURNING id`,
    )
    .bind(a.id, ...columns(a), now, now)
    .all()
  return made.results.length ? getAnnouncement(db, a.id) : undefined
}

/** Rewrites an announcement in whatever status it is in. Undefined when there is none. */
export async function updateAnnouncement(
  db: Db,
  a: Announcement,
  now = Date.now(),
): Promise<AnnouncementRecord | undefined> {
  const done = await db
    .prepare(
      `UPDATE announcements SET placement = ?, priority = ?, starts_at = ?, ends_at = ?, content = ?,
          image = ?, route = ?, program = ?, audience = ?, updated_at = ? WHERE id = ? RETURNING id`,
    )
    .bind(...columns(a), now, a.id)
    .all()
  return done.results.length ? getAnnouncement(db, a.id) : undefined
}

export async function setAnnouncementStatus(
  db: Db,
  id: string,
  status: AnnouncementStatus,
  now = Date.now(),
): Promise<AnnouncementRecord | undefined> {
  const done = await db
    .prepare('UPDATE announcements SET status = ?, updated_at = ? WHERE id = ? RETURNING id')
    .bind(status, now, id)
    .all()
  return done.results.length ? getAnnouncement(db, id) : undefined
}

/** Only a draft goes: one that was live has counts and pushes worth keeping. */
export async function deleteAnnouncement(db: Db, id: string): Promise<boolean> {
  const gone = await db
    .prepare(`DELETE FROM announcements WHERE id = ? AND status = 'draft' RETURNING id`)
    .bind(id)
    .all()
  return gone.results.length > 0
}

// ── Pushing ─────────────────────────────────────────────────────────────────

/** The copy a device in this language reads, if the announcement has one for it. */
export function copyLanguage(language: string): CopyLanguage | undefined {
  if (language.startsWith('pt')) return 'pt-BR'
  if (language.startsWith('en')) return 'en-US'
  return undefined
}

function newer(version: string, than: string): boolean {
  const a = version.split('.').map((n) => Number.parseInt(n, 10) || 0)
  const b = than.split('.').map((n) => Number.parseInt(n, 10) || 0)
  for (let i = 0; i < 3; i++) {
    if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0)
  }
  return true
}

type Device = { language: string; platform: string; version: string }

// The rules a token can answer: its language (which must also have copy), its platform and its
// version. Program and plan live on the device alone.
export function reaches(a: Announcement, device: Device): boolean {
  const language = copyLanguage(device.language)
  if (!language || !a.content[language]) return false
  if (a.audience.languages && !a.audience.languages.includes(language)) return false
  if (
    a.audience.platforms &&
    !a.audience.platforms.includes(device.platform as 'ios' | 'android')
  ) {
    return false
  }
  return !a.audience.minVersion || newer(device.version, a.audience.minVersion)
}

export async function pushReach(db: Db, a: Announcement): Promise<number> {
  const { results } = await db
    .prepare(
      `SELECT language, platform, version, COUNT(*) AS n FROM push_tokens WHERE failed_at IS NULL
        GROUP BY 1, 2, 3`,
    )
    .all<Device & { n: number }>()
  return results.filter((row) => reaches(a, row)).reduce((sum, row) => sum + row.n, 0)
}

export const expoPushUrl = 'https://exp.host/--/api/v2/push/send'
const batchSize = 100

type Ticket =
  | { status: 'ok'; id: string }
  | { status: 'error'; message: string; details?: { error?: string } }

/**
 * Sends a live announcement to every device whose token it reaches, in the copy of each one's
 * language unless `override` replaces it, through Expo's push service. Tokens Expo says are no
 * longer registered are marked failed, so the next push skips them and the nightly prune drops
 * them. What was sent is recorded on the announcement even if a later batch is refused, so the
 * desk shows a push that went out halfway.
 */
export async function pushAnnouncement(
  db: Db,
  id: string,
  {
    override = {},
    accessToken,
    send = fetch,
    now = Date.now(),
  }: {
    override?: { title?: string; body?: string }
    accessToken?: string
    send?: typeof fetch
    now?: number
  } = {},
): Promise<{ sent: number; failed: number }> {
  const a = await getAnnouncement(db, id)
  if (!a) throw new Error(`No announcement ${id}.`)
  if (a.status !== 'live') throw new Error('Only a live announcement can be pushed.')
  const { results } = await db
    .prepare('SELECT token, language, platform, version FROM push_tokens WHERE failed_at IS NULL')
    .all<Device & { token: string }>()
  const messages = results
    .filter((device) => reaches(a, device))
    .map((device) => {
      const copy = a.content[copyLanguage(device.language) as CopyLanguage] as Copy
      return {
        to: device.token,
        title: override.title?.trim() || copy.title,
        body: override.body?.trim() || copy.body,
        sound: 'default',
        data: { announcement: a.id, ...(a.route ? { route: a.route } : {}) },
      }
    })

  let sent = 0
  let failed = 0
  const record = () =>
    db
      .prepare('UPDATE announcements SET pushed_at = ?, pushed_count = ? WHERE id = ?')
      .bind(now, sent, a.id)
      .run()
  for (let start = 0; start < messages.length; start += batchSize) {
    const batch = messages.slice(start, start + batchSize)
    const response = await send(expoPushUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: JSON.stringify(batch),
    })
    const answer = (await response.json().catch(() => ({}))) as {
      data?: Ticket[]
      errors?: { message: string }[]
    }
    if (!response.ok || !Array.isArray(answer.data)) {
      if (sent > 0) await record()
      const why = answer.errors?.map((e) => e.message).join('; ') || response.statusText
      throw new Error(`Expo refused the push after ${sent} were sent: ${why}`)
    }
    const gone: string[] = []
    answer.data.forEach((ticket, i) => {
      if (ticket.status === 'ok') {
        sent++
        return
      }
      failed++
      if (ticket.details?.error === 'DeviceNotRegistered') gone.push(batch[i].to)
    })
    if (gone.length) {
      await db
        .prepare(
          'UPDATE push_tokens SET failed_at = ? WHERE token IN (SELECT value FROM json_each(?))',
        )
        .bind(now, JSON.stringify(gone))
        .run()
    }
  }
  // A push that found no one is no push: the desk keeps showing the last real one.
  if (messages.length) await record()
  return { sent, failed }
}
