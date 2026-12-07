import type { Church, NearQuery, Service } from '@ember/api'
import type { Db } from '../../db'
import type { Bbox } from '../../lib/geo'
import {
  boundingBox,
  clusterPrecision,
  coveringPrefixes,
  geohashPrecisionForRadiusKm,
  haversineKm,
  prefixRanges,
  viewportPrefixes,
} from '../../lib/geo'
import {
  type CellCount,
  type ChurchIndexRow,
  type ChurchKin,
  cellCounts,
  churchById,
  churchChangedPage,
  churchesByIds,
  churchesInCells,
  churchesInGeohashRanges,
  churchesInTile,
  churchesInViewport,
  churchIdsMatchingText,
  churchIndexFullPage,
  churchKin,
  type IndexPage,
  kinOfMany,
  lastConfirmations,
  standingResolutions,
  storedCellCounts,
  type TileChurch,
  type ViewportFilter,
} from './queries'

export type NearbyChurch = Church & { distanceKm: number; services: Service[] }

const matchesFilter = (s: Service, f: { kind?: string; rite?: string }) =>
  (!f.kind || s.kind === f.kind) && (!f.rite || s.rite === f.rite)

// "Near me": geohash covering-set prunes to a small candidate set → haversine trims to the true
// circle → the church carries its (embedded) service rules. The DB does pure geo; the device expands
// rules + sorts by soonest. A kind/rite filter trims each church's services and drops churches left
// with none — the same predicate `searchChurches` applies.
export async function nearbyChurches(db: Db, q: NearQuery): Promise<NearbyChurch[]> {
  const bbox = boundingBox(q.lat, q.lng, q.radiusKm)
  const precision = geohashPrecisionForRadiusKm(q.radiusKm)
  const ranges = prefixRanges(coveringPrefixes(bbox, precision))

  const candidates = await churchesInGeohashRanges(db, ranges, {
    status: q.status,
    institute: q.institute,
  })

  const within = candidates
    .map((c) => ({ ...c, distanceKm: haversineKm(q.lat, q.lng, c.lat, c.lng) }))
    .filter((c) => c.distanceKm <= q.radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, q.limit)
    .map((c) => ({ ...c, services: (c.services ?? []).filter((s) => matchesFilter(s, q)) }))

  return q.kind || q.rite ? within.filter((c) => c.services.length > 0) : within
}

export type ChurchDetail = Church & {
  services: Service[]
  texts: NonNullable<Church['texts']>
  links: NonNullable<Church['links']>
  parish?: ChurchKin
  chapels: ChurchKin[]
  // How fresh the times are, as the church page tells it: the last "times are correct", and the
  // last time the desk changed the church.
  lastConfirmedAt?: string
  lastCorrectedAt?: string
}

export async function churchDetail(db: Db, id: string): Promise<ChurchDetail | undefined> {
  const c = await churchById(db, id)
  if (!c) return undefined
  const [kin, freshness] = await Promise.all([churchKin(db, c), freshnessOf(db, [id])])
  return {
    ...c,
    services: c.services ?? [],
    texts: c.texts ?? [],
    links: c.links ?? [],
    ...kin,
    ...freshness.get(id),
  }
}

/** A page of the directory with each church whole, as `churchDetail` gives one. */
export async function churchIndexDetails(db: Db, page: IndexPage): Promise<ChurchDetail[]> {
  return whole(db, await churchIndexFullPage(db, page))
}

/**
 * A page of the churches changed since `since`, to bring a copy of the directory up to date: those
 * that match the page's filters, whole when `full`, and in `removed` the ids of those deleted or no
 * longer matching. `next` pages on.
 */
export async function churchIndexChanges(
  db: Db,
  page: IndexPage & { since: string; full: boolean },
): Promise<{ churches: (ChurchIndexRow | ChurchDetail)[]; removed: string[]; next?: string }> {
  const changed = await churchChangedPage(db, page)
  const matches = (c: Church | null): c is Church =>
    !!c &&
    (!page.scheduled || !!c.hasStructuredSchedule) &&
    (!page.countries?.length || page.countries.includes(c.countryCode ?? ''))
  const kept = changed.flatMap((row) => (matches(row.church) ? [row.church] : []))
  return {
    churches: page.full ? await whole(db, kept) : kept.map(indexEntry),
    removed: changed.filter((row) => !matches(row.church)).map((row) => row.id),
    next: changed.length === page.limit ? changed[changed.length - 1].id : undefined,
  }
}

// A church as the index lists it without `full`.
const indexEntry = ({
  id,
  name,
  longName,
  city,
  region,
  countryCode,
  hasStructuredSchedule,
  updatedAt,
}: Church): ChurchIndexRow => ({
  id,
  name,
  longName,
  city,
  region,
  countryCode,
  hasStructuredSchedule,
  updatedAt,
})

async function whole(db: Db, churches: Church[]): Promise<ChurchDetail[]> {
  const ids = churches.map((c) => c.id)
  const [kin, freshness] = await Promise.all([kinOfMany(db, churches), freshnessOf(db, ids)])
  return churches.map((c) => ({
    ...c,
    services: c.services ?? [],
    texts: c.texts ?? [],
    links: c.links ?? [],
    ...(kin.get(c.id) ?? { chapels: [] }),
    ...freshness.get(c.id),
  }))
}

type Freshness = Pick<ChurchDetail, 'lastConfirmedAt' | 'lastCorrectedAt'>

// Each church's last "times are correct", and the last resolution that changed it.
async function freshnessOf(db: Db, ids: string[]): Promise<Map<string, Freshness>> {
  if (ids.length === 0) return new Map()
  const [confirmed, resolutions] = await Promise.all([
    lastConfirmations(db, ids),
    standingResolutions(db, ids),
  ])
  return new Map(
    ids.map((id) => [
      id,
      {
        lastConfirmedAt: confirmed.get(id),
        lastCorrectedAt: resolutions.find(
          ({ before, after }) => after.id === id && changed(before, after),
        )?.appliedAt,
      },
    ]),
  )
}

// What a resolution stamps on every church it reviews, changed or not.
const reviewStamps = new Set(['lastVerifiedAt', 'verifiedSource', 'updatedAt'])

// Did a resolution change the church itself? One that only confirmed what was on record moves its
// review stamps and nothing else; one that created it changed everything.
function changed(before: Church | undefined, after: Church): boolean {
  if (!before) return true
  return Object.keys(after).some(
    (key) =>
      !reviewStamps.has(key) &&
      JSON.stringify(before[key as keyof Church] ?? null) !==
        JSON.stringify(after[key as keyof Church] ?? null),
  )
}

// A one-church cluster names its church, so the map can show it as that church's pin.
export type Cluster = {
  id: string
  lat: number
  lng: number
  count: number
  church?: { id: string; name: string }
}
export type Viewport = { churches: Church[]; clusters: Cluster[] }

const byDistanceFrom = (lat: number, lng: number) => (a: Church, b: Church) =>
  haversineKm(lat, lng, a.lat, a.lng) - haversineKm(lat, lng, b.lat, b.lng)

// `church_cell` holds cells of these lengths, counted for every church or per service kind.
const storedPrecision = 5

// The box's churches counted by cell. A wide view, filtered by nothing the stored counts don't
// know, reads them; a closer or narrower one counts the churches themselves.
async function cellsInView(
  db: Db,
  q: { bbox: Bbox; kind?: string; rite?: string; status?: string; institute?: string },
  filter: ViewportFilter,
): Promise<CellCount[]> {
  const precision = clusterPrecision(q.bbox)
  if (precision > storedPrecision || q.rite || q.status || q.institute)
    return cellCounts(db, filter, precision)

  // Coarser ranges keep the statement under D1's parameter cap; they then reach past the box.
  const inBox = new Set(coveringPrefixes(q.bbox, precision))
  const ranges = prefixRanges(viewportPrefixes(q.bbox).map((p) => p.slice(0, precision)))
  const cells = (await storedCellCounts(db, { precision, ranges, kind: q.kind })).filter((c) =>
    inBox.has(c.cell),
  )

  return namingLoneChurches(db, cells, precision, q.kind)
}

// `church_cell` counts a one-church cell without saying whose it is; the map pins that church.
async function namingLoneChurches(
  db: Db,
  cells: CellCount[],
  precision: number,
  kind?: string,
): Promise<CellCount[]> {
  const alone = cells.filter((c) => c.count === 1).map((c) => c.cell)
  const named = new Map<string, { id: string; name: string }>()
  // Two parameters a range, and D1 allows a statement a hundred.
  for (let i = 0; i < alone.length; i += 40) {
    const found = await churchesInCells(db, { ranges: prefixRanges(alone.slice(i, i + 40)), kind })
    for (const c of found) named.set(c.geohash.slice(0, precision), c)
  }
  return cells.map((c) => ({
    ...c,
    churchId: named.get(c.cell)?.id,
    churchName: named.get(c.cell)?.name,
  }))
}

const toCluster = (c: CellCount): Cluster => ({
  id: c.cell,
  lat: c.lat,
  lng: c.lng,
  count: c.count,
  church:
    c.count === 1 && c.churchId && c.churchName
      ? { id: c.churchId, name: c.churchName }
      : undefined,
})

// A map tile: one geohash cell, the same address for everyone who looks at it, so a browser, the
// app and the edge can all keep it. A cell of `tilePrecision` carries its churches with their
// schedules — the map's pins and the list beside it. A coarser one, or `root` for the whole world,
// carries the counts of the cells one length finer, read from `church_cell`.
export const tilePrecision = 5
export type Tile = { churches: TileChurch[] } | { cells: Cluster[] }

export async function tile(db: Db, cell: string, kind?: string): Promise<Tile> {
  const prefix = cell === 'root' ? '' : cell
  if (prefix.length === tilePrecision) return { churches: await churchesInTile(db, prefix) }
  const precision = prefix.length + 1
  const ranges: Array<[string, string]> = prefix ? prefixRanges([prefix]) : [['0', '{']]
  const cells = await storedCellCounts(db, { precision, ranges, kind })
  return { cells: (await namingLoneChurches(db, cells, precision, kind)).map(toCluster) }
}

// Viewport browse at any zoom. When the box holds no more than `limit` churches, all of them come
// back, nearest the view center first. Past that, the map gets counted clusters covering the whole
// box and the list gets the `limit` churches nearest the center — read from the clusters closest to
// it, so a zoomed-out city never returns an arbitrary corner of the index.
export async function viewport(
  db: Db,
  q: {
    bbox: Bbox
    kind?: string
    rite?: string
    status?: string
    institute?: string
    limit: number
  },
): Promise<Viewport> {
  const { bbox, limit } = q
  const lat = (bbox.minLat + bbox.maxLat) / 2
  const lng = (bbox.minLng + bbox.maxLng) / 2
  const filter: ViewportFilter = { ...q, ranges: prefixRanges(viewportPrefixes(bbox)) }

  const fitting = await churchesInViewport(db, filter, limit + 1)
  if (fitting.length <= limit) {
    return { churches: fitting.sort(byDistanceFrom(lat, lng)), clusters: [] }
  }

  const cells = await cellsInView(db, q, filter)
  const clusters = cells.map(toCluster)

  const nearest: string[] = []
  let covered = 0
  for (const c of [...cells].sort(
    (a, b) => haversineKm(lat, lng, a.lat, a.lng) - haversineKm(lat, lng, b.lat, b.lng),
  )) {
    if (covered >= limit || nearest.length >= 32) break
    nearest.push(c.cell)
    covered += c.count
  }
  const churches = await churchesInViewport(db, { ...filter, ranges: prefixRanges(nearest) })
  return { churches: churches.sort(byDistanceFrom(lat, lng)).slice(0, limit), clusters }
}

// FTS5 name search: ordered ids (nearest `near` first, else text rank) → hydrated rows, then the
// same service-level filter as the viewport.
export async function searchChurches(
  db: Db,
  query: {
    q: string
    near?: { lat: number; lng: number }
    kind?: string
    rite?: string
    limit: number
    offset: number
  },
): Promise<Church[]> {
  const ids = await churchIdsMatchingText(db, query.q, {
    limit: query.limit,
    offset: query.offset,
    near: query.near,
  })
  const rows = await churchesByIds(db, ids)
  const order = new Map(ids.map((id, i) => [id, i]))
  const ranked = rows.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))
  if (!query.kind && !query.rite) return ranked
  return ranked.filter((c) => (c.services ?? []).some((s) => matchesFilter(s, query)))
}
