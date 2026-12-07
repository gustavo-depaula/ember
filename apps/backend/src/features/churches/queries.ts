import type { Church } from '@ember/api'
import { church, churchCell, churchChange, moderationChange, verificationEvent } from '@ember/api'
import {
  and,
  asc,
  count,
  desc,
  eq,
  getTableColumns,
  gt,
  gte,
  inArray,
  isNull,
  type SQL,
  sql,
} from 'drizzle-orm'
import type { Db } from '../../db'
import { toPrefixMatchQuery } from '../../lib/fts'
import { type Bbox, prefixRanges } from '../../lib/geo'

// Geo prefilter: OR of half-open geohash prefix ranges. Built with the query builder (so rows map
// to camelCase typed Church) plus a raw `sql` fragment for the ranges — which stays sargable on the
// BINARY-collated geohash index. The caller haversine-refines the survivors.
export function churchesInGeohashRanges(
  db: Db,
  ranges: Array<[string, string]>,
  filters: { status?: string; institute?: string },
): Promise<Church[]> {
  const geoExpr = sql`(${sql.join(
    ranges.map(([lo, hi]) => sql`${church.geohash} >= ${lo} AND ${church.geohash} < ${hi}`),
    sql` OR `,
  )})`
  const conds = [geoExpr]
  if (filters.status) conds.push(eq(church.status, filters.status))
  if (filters.institute) conds.push(eq(church.institute, filters.institute))
  return db
    .select()
    .from(church)
    .where(and(...conds))
}

export type ViewportFilter = {
  ranges: Array<[string, string]>
  bbox: Bbox
  kind?: string
  rite?: string
  status?: string
  institute?: string
}

const inRanges = (
  column: typeof church.geohash | typeof churchCell.cell,
  ranges: Array<[string, string]>,
) =>
  sql`(${sql.join(
    ranges.map(([lo, hi]) => sql`(${column} >= ${lo} AND ${column} < ${hi})`),
    sql` OR `,
  )})`

// Services are embedded JSON; a church qualifies when any of its services matches.
function offers(kind?: string, rite?: string): SQL | undefined {
  if (!kind && !rite) return undefined
  const k = kind ? sql`json_extract(value, '$.kind') = ${kind}` : sql`1`
  const r = rite ? sql`json_extract(value, '$.rite') = ${rite}` : sql`1`
  return sql`EXISTS (SELECT 1 FROM json_each(${church.services}) WHERE ${k} AND ${r})`
}

// Geohash ranges (the indexed prune) + the exact box + service filters, in SQL — so clusters and the
// capped list all see the same set, and a kind filter applies before any cap.
function viewportWhere(f: ViewportFilter): SQL {
  return and(
    inRanges(church.geohash, f.ranges),
    sql`${church.lat} BETWEEN ${f.bbox.minLat} AND ${f.bbox.maxLat}`,
    sql`${church.lng} BETWEEN ${f.bbox.minLng} AND ${f.bbox.maxLng}`,
    f.status ? eq(church.status, f.status) : undefined,
    f.institute ? eq(church.institute, f.institute) : undefined,
    offers(f.kind, f.rite),
  ) as SQL
}

// With `limit`, the scan stops at that many churches: asking for one more than fits tells a caller
// the box overflows without counting it.
export function churchesInViewport(db: Db, f: ViewportFilter, limit?: number): Promise<Church[]> {
  const rows = db.select().from(church).where(viewportWhere(f))
  return limit === undefined ? rows : rows.limit(limit)
}

export type CellCount = {
  cell: string
  count: number
  lat: number
  lng: number
  // Only for a one-church cell.
  churchId?: string
  churchName?: string
}

// Churches grouped by geohash cell of length `precision`: count + centroid per cell. `churchId`
// and `churchName` are only meaningful for a one-church cell (MIN over a single row is that row).
export function cellCounts(db: Db, f: ViewportFilter, precision: number): Promise<CellCount[]> {
  const cell = sql<string>`substr(${church.geohash}, 1, ${precision})`
  return db
    .select({
      cell,
      count: count(),
      lat: sql<number>`avg(${church.lat})`,
      lng: sql<number>`avg(${church.lng})`,
      churchId: sql<string>`min(${church.id})`,
      churchName: sql<string>`min(${church.name})`,
    })
    .from(church)
    .where(viewportWhere(f))
    .groupBy(cell)
}

// The same counts read from `church_cell`, which the triggers on `church` keep: a row per cell
// instead of a scan of its churches. A cell is counted whole, so one straddling the box's edge
// includes its churches just outside.
export function storedCellCounts(
  db: Db,
  q: { precision: number; ranges: Array<[string, string]>; kind?: string },
): Promise<CellCount[]> {
  return db
    .select({
      cell: churchCell.cell,
      count: churchCell.count,
      lat: sql<number>`${churchCell.latSum} / ${churchCell.count}`,
      lng: sql<number>`${churchCell.lngSum} / ${churchCell.count}`,
    })
    .from(churchCell)
    .where(
      and(
        eq(churchCell.precision, q.precision),
        eq(churchCell.kind, q.kind ?? ''),
        inRanges(churchCell.cell, q.ranges),
      ),
    )
}

// Who the churches in these cells are: `church_cell` counts a one-church cell without naming it.
export function churchesInCells(
  db: Db,
  q: { ranges: Array<[string, string]>; kind?: string },
): Promise<Pick<Church, 'id' | 'name' | 'geohash'>[]> {
  return db
    .select({ id: church.id, name: church.name, geohash: church.geohash })
    .from(church)
    .where(and(inRanges(church.geohash, q.ranges), offers(q.kind)))
}

// A tile's churches as a list reads them: the schedule, without the longer texts and links that
// only a church's own page shows.
export type TileChurch = Omit<Church, 'texts' | 'links'>

export function churchesInTile(db: Db, cell: string): Promise<TileChurch[]> {
  const { texts: _texts, links: _links, ...columns } = getTableColumns(church)
  return db
    .select(columns)
    .from(church)
    .where(inRanges(church.geohash, prefixRanges([cell])))
}

export type ChurchIndexRow = Pick<
  Church,
  | 'id'
  | 'name'
  | 'longName'
  | 'city'
  | 'region'
  | 'countryCode'
  | 'hasStructuredSchedule'
  | 'updatedAt'
>

// The catalogue in id order, keyset-paged: each page is one range scan of the primary key, so
// walking every church costs the table once however deep the walk goes. Rows are the few columns a
// sitemap or a place listing needs, not the embedded schedule.
export function churchIndexPage(db: Db, page: IndexPage): Promise<ChurchIndexRow[]> {
  return db
    .select({
      id: church.id,
      name: church.name,
      longName: church.longName,
      city: church.city,
      region: church.region,
      countryCode: church.countryCode,
      hasStructuredSchedule: church.hasStructuredSchedule,
      updatedAt: church.updatedAt,
    })
    .from(church)
    .where(indexWhere(page))
    .orderBy(asc(church.id))
    .limit(page.limit)
}

/** The same walk with whole rows, for a build that renders every church it lists. */
export function churchIndexFullPage(db: Db, page: IndexPage): Promise<Church[]> {
  return db.select().from(church).where(indexWhere(page)).orderBy(asc(church.id)).limit(page.limit)
}

// The churches stamped at or after `since`, a page at a time by id: each with its record, or none
// when it has been deleted since.
export function churchChangedPage(
  db: Db,
  page: { since: string; after?: string; limit: number },
): Promise<{ id: string; church: Church | null }[]> {
  const changed = gte(churchChange.changedAt, page.since)
  return db
    .select({ id: churchChange.id, church })
    .from(churchChange)
    .leftJoin(church, eq(church.id, churchChange.id))
    .where(page.after ? and(changed, gt(churchChange.id, page.after)) : changed)
    .orderBy(asc(churchChange.id))
    .limit(page.limit)
}

export type IndexPage = { after?: string; scheduled?: boolean; countries?: string[]; limit: number }

function indexWhere(page: IndexPage) {
  const conds: SQL[] = []
  if (page.after) conds.push(gt(church.id, page.after))
  if (page.scheduled) conds.push(eq(church.hasStructuredSchedule, true))
  if (page.countries?.length) conds.push(inArray(church.countryCode, page.countries))
  return conds.length ? and(...conds) : undefined
}

export async function churchById(db: Db, id: string): Promise<Church | undefined> {
  const rows = await db.select().from(church).where(eq(church.id, id)).limit(1)
  return rows[0]
}

// A church's kin by name: the parish it belongs to, and the chapels that belong to it.
export type ChurchKin = { id: string; name: string }

export async function churchKin(
  db: Db,
  c: Pick<Church, 'id' | 'parishId'>,
): Promise<{ parish?: ChurchKin; chapels: ChurchKin[] }> {
  const kin = { id: church.id, name: church.name }
  const [parishes, chapels] = await Promise.all([
    c.parishId ? db.select(kin).from(church).where(eq(church.id, c.parishId)).limit(1) : [],
    db.select(kin).from(church).where(eq(church.parishId, c.id)).orderBy(asc(church.name)),
  ])
  return { parish: parishes[0], chapels }
}

// D1 binds at most 100 parameters to a statement.
const boundLimit = 90

const chunks = <T>(items: T[]) =>
  Array.from({ length: Math.ceil(items.length / boundLimit) }, (_, i) =>
    items.slice(i * boundLimit, (i + 1) * boundLimit),
  )

/** `churchKin` for many churches, a statement per hundred ids rather than two per church. */
export async function kinOfMany(
  db: Db,
  churches: Pick<Church, 'id' | 'parishId'>[],
): Promise<Map<string, { parish?: ChurchKin; chapels: ChurchKin[] }>> {
  const kin = { id: church.id, name: church.name, parishId: church.parishId }
  const parishIds = [...new Set(churches.flatMap((c) => (c.parishId ? [c.parishId] : [])))]
  const [parishes, chapels] = await Promise.all([
    Promise.all(
      chunks(parishIds).map((ids) => db.select(kin).from(church).where(inArray(church.id, ids))),
    ),
    Promise.all(
      chunks(churches.map((c) => c.id)).map((ids) =>
        db.select(kin).from(church).where(inArray(church.parishId, ids)).orderBy(asc(church.name)),
      ),
    ),
  ])
  const parishById = new Map(parishes.flat().map((p) => [p.id, { id: p.id, name: p.name }]))
  const chapelsOf = new Map<string, ChurchKin[]>()
  for (const chapel of chapels.flat()) {
    const of = chapel.parishId as string
    chapelsOf.set(of, [...(chapelsOf.get(of) ?? []), { id: chapel.id, name: chapel.name }])
  }
  return new Map(
    churches.map((c) => [
      c.id,
      {
        parish: c.parishId ? parishById.get(c.parishId) : undefined,
        chapels: chapelsOf.get(c.id) ?? [],
      },
    ]),
  )
}

export function verificationsForChurch(
  db: Db,
  churchId: string,
  page: { limit: number; offset: number },
) {
  return db
    .select()
    .from(verificationEvent)
    .where(eq(verificationEvent.churchId, churchId))
    .orderBy(desc(verificationEvent.createdAt))
    .limit(page.limit)
    .offset(page.offset)
}

// When someone last tapped "times are correct", for each of these churches that has a tap.
export async function lastConfirmations(db: Db, ids: string[]): Promise<Map<string, string>> {
  const rows = (
    await Promise.all(
      chunks(ids).map((part) =>
        db
          .select({
            churchId: verificationEvent.churchId,
            at: sql<string>`max(${verificationEvent.createdAt})`,
          })
          .from(verificationEvent)
          .where(inArray(verificationEvent.churchId, part))
          .groupBy(verificationEvent.churchId),
      ),
    )
  ).flat()
  return new Map(rows.map((row) => [row.churchId, row.at]))
}

// The desk's resolutions that touched any of these churches and still stand, newest first: each
// touched church's record before and after it.
export async function standingResolutions(
  db: Db,
  ids: string[],
): Promise<Array<{ appliedAt: string; before?: Church; after: Church }>> {
  const wanted = new Set(ids)
  const rows = (
    await Promise.all(
      chunks(ids).map((part) =>
        db
          .select({ appliedAt: moderationChange.appliedAt, records: moderationChange.records })
          .from(moderationChange)
          .where(
            and(
              isNull(moderationChange.undoneAt),
              sql`exists (select 1 from json_each(${moderationChange.records}) where json_extract(value, '$.after.id') in (${sql.join(
                part.map((id) => sql`${id}`),
                sql`, `,
              )}))`,
            ),
          ),
      ),
    )
  ).flat()
  // A resolution reaching churches in two chunks comes back once from each.
  const seen = new Set<string>()
  return rows
    .sort((a, b) => b.appliedAt.localeCompare(a.appliedAt))
    .flatMap(({ appliedAt, records }) =>
      records
        .filter((record) => wanted.has(record.after.id))
        .filter((record) => {
          const key = `${appliedAt}|${record.after.id}`
          if (seen.has(key)) return false
          seen.add(key)
          return true
        })
        .map((record) => ({ appliedAt, ...record })),
    )
}

// FTS5 name search → church ids; the caller hydrates full rows. The virtual table isn't in the
// Drizzle schema, so this drops to raw `sql`. With `near`, matches come nearest-first: a name like
// "Carmo" matches thousands of churches worldwide, and text rank alone puts every bare "Carmo" in
// Portugal ahead of the "NS do Carmo" down the street. Distance is the equirectangular square —
// plain arithmetic, since D1 may lack SQLite's math functions — with the longitude scale computed here.
export async function churchIdsMatchingText(
  db: Db,
  q: string,
  page: { limit: number; offset: number; near?: { lat: number; lng: number } },
): Promise<string[]> {
  const match = toPrefixMatchQuery(q)
  if (!match) return []
  const order = page.near
    ? (() => {
        const { lat, lng } = page.near
        const k = Math.cos((lat * Math.PI) / 180)
        return sql`((c.lat - ${lat}) * (c.lat - ${lat}) + (c.lng - ${lng}) * (c.lng - ${lng}) * ${k * k}), rank`
      })()
    : sql`rank`
  const rows = await db.all<{ id: string }>(sql`
    SELECT c.id AS id
    FROM church c
    JOIN church_fts ON church_fts.rowid = c.rowid
    WHERE church_fts MATCH ${match}
    ORDER BY ${order}
    LIMIT ${page.limit} OFFSET ${page.offset}
  `)
  return rows.map((r) => r.id)
}

export function churchesByIds(db: Db, ids: string[]): Promise<Church[]> {
  if (ids.length === 0) return Promise.resolve([])
  return db.select().from(church).where(inArray(church.id, ids))
}
