import { type InferSelectModel, sql } from 'drizzle-orm'
import { index, integer, primaryKey, real, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { z } from 'zod'
import type { Proposal, Resolution } from './moderation'
import { wordCelebrations } from './validators'

// Source of truth for the Mass-Times directory. Domain types are inferred from these tables
// (no hand-written `type`s) and migrations are generated from them via drizzle-kit.
//
// Note on geohash collation: SQLite's default TEXT collation IS already BINARY, so the geohash
// index below is binary-collated for free — the prefix-range geo filters are sargable as-is.
// The FTS5 `church_fts` virtual table is intentionally NOT modelled here (drizzle-kit can't emit
// virtual tables); it lives in a hand-written migration and is queried via raw `sql`.

// A church owns its schedule + text + links. They are EMBEDDED as JSON columns on `church` (below),
// not separate tables: the server never queries inside a schedule (rrule expansion is on-device), so
// a church is always read whole. Embedding makes `/near` a single geohash scan and cuts row writes
// ~4× (no per-child rows/indexes). `service.id` is deterministic (`churchId:hash(slot)`) so a
// `correction` can still target one Mass.
export const serviceSchema = z.object({
  id: z.string(),
  kind: z.string().describe('mass | confession | adoration'),
  // A Mass slot where a Celebration of the Word (Celebração da Palavra) is held instead, always or
  // when no priest comes. Which one only shows on arrival, so there is no date to record it by.
  heldAsWordCelebration: z
    .enum(wordCelebrations)
    .optional()
    .describe(
      'Mass only. always: this slot is always a Celebration of the Word (Celebração da Palavra, led by lay ministers, no Mass); sometimes: it is a Mass on some days and a Celebration of the Word on others, and which only shows on arrival; absent: a Mass. Show it as a warning beside the time; the slot stays a Mass for filtering',
    ),
  rite: z
    .string()
    .optional()
    .describe('Mass only: latin_novus_ordo | latin_tridentine | byzantine | …'),
  language: z.string().optional().describe('ISO 639'),
  rrule: z.string().describe('iCal RRULE: one pattern at one time'),
  startTime: z.string().describe("'HH:MM' wall-clock in the church's timezone"),
  endTime: z.string().optional(),
  exdate: z.string().optional().describe('RRuleSet EXDATE: cancelled dates'),
  rdate: z.string().optional().describe('RRuleSet RDATE: one-off added dates'),
  locationNote: z.string().optional(),
  note: z.string().optional(),
  source: z.string().optional().describe('import | manual | user'),
  confidence: z.number().optional(),
})
export const churchTextSchema = z.object({
  kind: z.string().describe('mass_times | seasonal_mass_times | confession | adoration | info'),
  rawText: z.string(),
  sourceUpdatedAt: z.string().optional(),
})
export const churchLinkSchema = z.object({
  kind: z
    .string()
    .describe('website | instagram | facebook | whatsapp | youtube | livestream | donation'),
  url: z.string(),
})
export type Service = z.infer<typeof serviceSchema>
export type ChurchText = z.infer<typeof churchTextSchema>
export type ChurchLink = z.infer<typeof churchLinkSchema>

export const church = sqliteTable(
  'church',
  {
    id: text('id').primaryKey(), // human-friendly slug: name + city + disambiguator
    name: text('name').notNull(),
    longName: text('long_name'),
    address: text('address'),
    city: text('city'),
    region: text('region'),
    postalCode: text('postal_code'),
    country: text('country'),
    countryCode: text('country_code'),
    lat: real('lat').notNull(),
    lng: real('lng').notNull(),
    geohash: text('geohash').notNull(), // precomputed (len ~9); BINARY-collated index → sargable prefix ranges
    timezone: text('timezone').notNull(), // IANA; metadata, only consulted for cross-zone "open now"
    phoneE164: text('phone_e164'),
    email: text('email'),
    status: text('status'), // active | temporarily_closed | closed
    featured: integer('featured', { mode: 'boolean' }),
    // affiliation: all nullable; absent (unknown) for most churches; curated over time
    administration: text('administration'), // diocesan | religious_institute | society_apostolic_life | personal_prelature | ordinariate | independent | other
    institute: text('institute'), // FSSP, ICKSP, SSPX, OSB, OP, SJ, Opus Dei, ...
    canonicalStatus: text('canonical_status'), // full_communion | irregular | not_in_communion | (null = unknown)
    // The parish church this one belongs to: a chapel or community served by that parish's priest,
    // often on one shared bulletin. Null for a parish church itself, and for the many whose parish
    // nobody has recorded. One level only: a church with chapels has no parish of its own here.
    parishId: text('parish_id'),
    note: text('note'),
    hasStructuredSchedule: integer('has_structured_schedule', { mode: 'boolean' }),
    lastVerifiedAt: text('last_verified_at'), // ISO
    verifiedSource: text('verified_source'), // import | user | moderator
    updatedAt: text('updated_at'),
    // embedded owned content (see the note above); shipped to the device, expanded there
    services: text('services', { mode: 'json' }).$type<Service[]>(),
    texts: text('texts', { mode: 'json' }).$type<ChurchText[]>(),
    links: text('links', { mode: 'json' }).$type<ChurchLink[]>(),
  },
  (t) => [index('church_geohash_idx').on(t.geohash), index('church_parish_idx').on(t.parishId)],
)

// When each church last changed as the directory serves it, kept by triggers (migration 0009), for
// `changedSince` on the index. A stamp whose church is gone records its deletion.
export const churchChange = sqliteTable(
  'church_change',
  {
    id: text('id').primaryKey(),
    changedAt: text('changed_at').notNull(),
  },
  (t) => [index('church_change_at_idx').on(t.changedAt)],
)

// How many churches each geohash cell of length 1-5 holds, kept by triggers on `church` (see the
// hand-written half of its migration), so a zoomed-out map reads a few dozen rows here instead of
// counting churches. `kind` is a service kind, or '' for every church; the sums give the cell's
// centre of mass as lat_sum / count.
export const churchCell = sqliteTable(
  'church_cell',
  {
    precision: integer('precision').notNull(),
    cell: text('cell').notNull(),
    kind: text('kind').notNull(),
    count: integer('count').notNull(),
    latSum: real('lat_sum').notNull(),
    lngSum: real('lng_sum').notNull(),
  },
  (t) => [primaryKey({ columns: [t.precision, t.cell, t.kind] })],
)

export const correction = sqliteTable(
  'correction',
  {
    id: text('id').primaryKey(), // server-generated crypto.randomUUID()
    churchId: text('church_id').notNull(),
    serviceId: text('service_id'), // null for church-level / add-service
    kind: text('kind').notNull(), // edit_service | edit_church | add_service | flag_closed | note
    payload: text('payload').notNull(), // JSON { changes?, comment?, attachmentKeys? }, Zod-validated per kind
    fingerprint: text('fingerprint'),
    status: text('status').notNull().default('pending'), // pending | accepted | rejected | duplicate
    createdAt: text('created_at').notNull().default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
    reviewedAt: text('reviewed_at'),
    reviewedBy: text('reviewed_by'),
  },
  (t) => [
    index('correction_church_idx').on(t.churchId),
    index('correction_status_idx').on(t.status),
  ],
)

export const verificationEvent = sqliteTable(
  'verification_event',
  {
    id: text('id').primaryKey(), // crypto.randomUUID()
    churchId: text('church_id').notNull(),
    serviceId: text('service_id'),
    fingerprint: text('fingerprint').notNull(), // dedup: one per (church_id, fingerprint) per window
    createdAt: text('created_at').notNull().default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  },
  (t) => [index('verification_church_fp_idx').on(t.churchId, t.fingerprint)],
)

// Correction attachments (bulletin photos). INTERIM: stored as base64 in D1 because R2 isn't
// enabled on the account yet. Low volume (operator-reviewed corrections), capped small. Swap to
// R2 later by moving `data` out to object storage and keeping these ids as the keys.
export const attachment = sqliteTable(
  'attachment',
  {
    id: text('id').primaryKey(), // crypto.randomUUID(); referenced from correction.payload.attachmentKeys
    churchId: text('church_id').notNull(),
    contentType: text('content_type').notNull(),
    data: text('data').notNull(), // base64
    createdAt: text('created_at').notNull().default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  },
  (t) => [index('attachment_church_idx').on(t.churchId)],
)

// The admin panel's moderation desk (apps/admin) keeps its working state here, beside the
// directory it moderates: Claude's draft for each church with suggestions waiting, the review runs
// under way, and the log of applied resolutions that undo and the change messages are read from.
export const moderationReview = sqliteTable('moderation_review', {
  churchId: text('church_id').primaryKey(),
  proposal: text('proposal', { mode: 'json' }).$type<Proposal>().notNull(),
  sessionId: text('session_id').notNull(), // the Claude Code session, resumed while its container lives
  suggestionIds: text('suggestion_ids', { mode: 'json' }).$type<string[]>().notNull(),
  reviewedAt: text('reviewed_at').notNull(),
  costUsd: real('cost_usd'),
  brief: integer('brief').notNull(), // the version of the review brief it was written under
})

export const moderationRun = sqliteTable('moderation_run', {
  churchId: text('church_id').primaryKey(),
  id: text('id').notNull(), // crypto.randomUUID(); what the reviewer container reports under
  status: text('status').notNull(), // queued | running | failed
  suggestionIds: text('suggestion_ids', { mode: 'json' }).$type<string[]>().notNull(), // what it was shown
  activity: text('activity', { mode: 'json' }).$type<string[]>().notNull(),
  error: text('error'),
  updatedAt: text('updated_at').notNull(), // the reviewer's last sign of life
})

export const moderationChange = sqliteTable(
  'moderation_change',
  {
    id: text('id').primaryKey(),
    churchId: text('church_id').notNull(),
    churchName: text('church_name').notNull(),
    appliedAt: text('applied_at').notNull(),
    summary: text('summary').notNull(),
    // Every church the resolution touched, before and after; `before` is missing for one it created.
    records: text('records', { mode: 'json' })
      .$type<Array<{ before?: Church; after: Church }>>()
      .notNull(),
    resolution: text('resolution', { mode: 'json' }).$type<Resolution>().notNull(),
    basis: text('basis'), // what the change rested on: the summary of the review behind it
    undoneAt: text('undone_at'),
    sharedAt: text('shared_at'), // when it was passed on to other directories
  },
  (t) => [index('moderation_change_applied_idx').on(t.appliedAt)],
)

// Partner directories' tokens for sending suggestions (apps/backend lib/partners.ts), issued and
// revoked on the admin panel's Partners desk. Only the SHA-256 of a token is kept: the token itself
// is shown once, to hand to the partner, on the desk or through a one-time link. A link holds the
// token (`linkToken`) only until it is opened or expires, and is found by the hash of its secret.
export const partnerToken = sqliteTable(
  'partner_token',
  {
    id: text('id').primaryKey(),
    partner: text('partner').notNull(), // the name their suggestions carry, e.g. missas-app
    hash: text('hash').notNull(),
    createdAt: text('created_at').notNull(),
    revokedAt: text('revoked_at'),
    linkHash: text('link_hash'),
    linkToken: text('link_token'),
    linkExpiresAt: text('link_expires_at'),
    linkOpenedAt: text('link_opened_at'),
  },
  (t) => [
    index('partner_token_hash_idx').on(t.hash),
    index('partner_token_link_idx').on(t.linkHash),
  ],
)

// Lírio Católico's directory, which grew from the same scrape as ours and is followed for its hand
// edits (the admin panel's Lírio desk). `lirio_church` is his latest download, one row per church of
// his, joined to ours where we found it; `lirio_item` is what he changed on a church since the copy
// before, waiting for a moderator to carry it over (`pending`) or settled (`applied`, `skipped`).
export const lirioChurch = sqliteTable('lirio_church', {
  lirioId: integer('lirio_id').primaryKey(),
  record: text('record', { mode: 'json' }).$type<Record<string, unknown>>().notNull(),
  updated: text('updated'), // his `atualizado`
  churchId: text('church_id'), // ours, when it was found
})

export const lirioItem = sqliteTable(
  'lirio_item',
  {
    id: text('id').primaryKey(),
    lirioId: integer('lirio_id').notNull(),
    churchId: text('church_id'), // ours it concerns; missing for a church of his we don't hold
    status: text('status').notNull(), // pending | applied | skipped
    // His record as we last held it (missing for a church he added) and as he has it now (missing for
    // one he removed). A later download moves `after` on while the item waits.
    before: text('before', { mode: 'json' }).$type<Record<string, unknown>>(),
    after: text('after', { mode: 'json' }).$type<Record<string, unknown>>(),
    createdAt: text('created_at').notNull(),
    settledAt: text('settled_at'),
    changeId: text('change_id'), // the moderation_change an applied item wrote
    // Claude's draft for the item, and the review run under way (worker/lirio.ts: LirioReview, LirioRun).
    review: text('review', { mode: 'json' }).$type<Record<string, unknown>>(),
    run: text('run', { mode: 'json' }).$type<Record<string, unknown>>(),
  },
  (t) => [index('lirio_item_status_idx').on(t.status, t.lirioId)],
)

export type Church = InferSelectModel<typeof church>
export type Correction = InferSelectModel<typeof correction>
export type VerificationEvent = InferSelectModel<typeof verificationEvent>
export type Attachment = InferSelectModel<typeof attachment>
