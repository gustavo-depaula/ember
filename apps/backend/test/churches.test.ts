import { env } from 'cloudflare:test'
import { beforeEach, describe, expect, it } from 'vitest'
import app from '../src/app'
import { encodeGeohash } from '../src/lib/geo'
import { resetTables } from './helpers'

const center = { lat: 40.0, lng: -74.0 }

// 3 within 10 km of center, 1 ~111 km away.
const churches = [
  { id: 'st-mary-a', name: 'Saint Mary', lat: 40.001, lng: -74.001 }, // ~0.1 km
  { id: 'st-joseph-b', name: 'Saint Joseph', lat: 40.02, lng: -74.02 }, // ~2.6 km
  { id: 'st-peter-c', name: 'Saint Peter', lat: 40.05, lng: -74.0 }, // ~5.6 km
  { id: 'st-far-d', name: 'Holy Faraway', lat: 41.0, lng: -74.0 }, // ~111 km
]

async function seed() {
  await resetTables('moderation_change', 'verification_event', 'correction', 'church')
  for (const c of churches) {
    // Only Saint Mary has a TLM, embedded as JSON; used to prove kind/rite service-filtering.
    const services =
      c.id === 'st-mary-a'
        ? JSON.stringify([
            {
              id: 'svc-mary',
              kind: 'mass',
              rite: 'latin_tridentine',
              rrule: 'FREQ=WEEKLY;BYDAY=SU',
              startTime: '09:00',
            },
          ])
        : null
    await env.DB.prepare(
      'INSERT INTO church (id, name, lat, lng, geohash, timezone, services) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(c.id, c.name, c.lat, c.lng, encodeGeohash(c.lat, c.lng), 'America/New_York', services)
      .run()
  }
}

const json = async (res: Response) => res.json() as Promise<{ churches: { id: string }[] }>

beforeEach(seed)

describe('GET /churches/near', () => {
  it('returns churches inside the radius, nearest first, excluding far ones', async () => {
    const res = await app.request(
      `/churches/near?lat=${center.lat}&lng=${center.lng}&radiusKm=10`,
      {},
      env,
    )
    expect(res.status).toBe(200)
    const ids = (await json(res)).churches.map((c) => c.id)
    expect(ids).toEqual(['st-mary-a', 'st-joseph-b', 'st-peter-c'])
  })

  it('attaches service rules and filters by rite', async () => {
    const res = await app.request(
      `/churches/near?lat=${center.lat}&lng=${center.lng}&radiusKm=10&rite=latin_tridentine`,
      {},
      env,
    )
    const body = (await json(res)).churches as Array<{ id: string; services: unknown[] }>
    expect(body.map((c) => c.id)).toEqual(['st-mary-a'])
    expect(body[0].services).toHaveLength(1)
  })

  it('rejects an out-of-range radius (Zod 400)', async () => {
    const res = await app.request(
      `/churches/near?lat=${center.lat}&lng=${center.lng}&radiusKm=9999`,
      {},
      env,
    )
    expect(res.status).toBe(400)
  })
})

describe('GET /churches (viewport + FTS)', () => {
  // Box around the center: contains the 3 near churches, excludes the ~111 km one.
  const nearBox = '-74.1,39.9,-73.9,40.1' // minLng,minLat,maxLng,maxLat

  it('matches a partial token as a prefix (search-as-you-type)', async () => {
    const res = await app.request('/churches?q=Jos', {}, env)
    const ids = (await json(res)).churches.map((c) => c.id)
    expect(ids).toEqual(['st-joseph-b'])
  })

  it('ranks name matches nearest the given point first', async () => {
    // "Saint" matches three churches; text rank alone ignores where you are.
    const fromCenter = await app.request(
      `/churches?q=Saint&near=${center.lat},${center.lng}`,
      {},
      env,
    )
    expect((await json(fromCenter)).churches.map((c) => c.id)).toEqual([
      'st-mary-a',
      'st-joseph-b',
      'st-peter-c',
    ])
    const fromPeter = await app.request('/churches?q=Saint&near=40.05,-74.0', {}, env)
    expect((await json(fromPeter)).churches.map((c) => c.id)).toEqual([
      'st-peter-c',
      'st-joseph-b',
      'st-mary-a',
    ])
  })

  it('returns churches inside the viewport box and excludes far ones', async () => {
    const res = await app.request(`/churches?bbox=${nearBox}`, {}, env)
    expect(res.status).toBe(200)
    const ids = (await json(res)).churches.map((c) => c.id)
    expect(ids).toEqual(expect.arrayContaining(['st-mary-a', 'st-joseph-b', 'st-peter-c']))
    expect(ids).not.toContain('st-far-d')
  })

  it('applies kind/rite service-filter on the viewport path too', async () => {
    const res = await app.request(`/churches?bbox=${nearBox}&rite=latin_tridentine`, {}, env)
    const ids = (await json(res)).churches.map((c) => c.id)
    expect(ids).toEqual(['st-mary-a'])
  })

  it('rejects an unbounded list with neither q nor bbox (Zod 400)', async () => {
    const res = await app.request('/churches?rite=latin_tridentine', {}, env)
    expect(res.status).toBe(400)
  })
})

describe('GET /churches viewport at any zoom', () => {
  type Viewport = {
    churches: { id: string }[]
    clusters: { lat: number; lng: number; count: number; church?: { id: string; name: string } }[]
  }

  // A 9×9 grid of churches 0.05° apart around the center (~5.5 km spacing), plus one far away. Only
  // the church at the exact center offers confession.
  async function seedGrid() {
    await resetTables('verification_event', 'correction', 'church')
    for (let i = -4; i <= 4; i++) {
      for (let j = -4; j <= 4; j++) {
        const lat = center.lat + i * 0.05
        const lng = center.lng + j * 0.05
        const kind = i === 0 && j === 0 ? 'confession' : 'mass'
        const services = JSON.stringify([
          { id: `s${i}${j}`, kind, rrule: 'FREQ=WEEKLY;BYDAY=SU', startTime: '09:00' },
        ])
        await env.DB.prepare(
          'INSERT INTO church (id, name, lat, lng, geohash, timezone, services) VALUES (?, ?, ?, ?, ?, ?, ?)',
        )
          .bind(`g${i}_${j}`, `Grid ${i} ${j}`, lat, lng, encodeGeohash(lat, lng), 'UTC', services)
          .run()
      }
    }
  }

  const gridBox = '-74.25,39.75,-73.75,40.25'
  const viewport = async (query: string) => {
    const res = await app.request(`/churches?${query}`, {}, env)
    expect(res.status).toBe(200)
    return (await res.json()) as Viewport
  }

  beforeEach(seedGrid)

  it('lists every church, nearest the view center first, when they fit under the limit', async () => {
    const body = await viewport(`bbox=${gridBox}&limit=100`)
    expect(body.churches).toHaveLength(81)
    expect(body.churches[0].id).toBe('g0_0')
    expect(body.clusters).toEqual([])
  })

  it('over the limit, lists the churches nearest the center and clusters the whole box', async () => {
    const body = await viewport(`bbox=${gridBox}&limit=9`)
    const ids = body.churches.map((c) => c.id)
    expect(ids[0]).toBe('g0_0')
    // The 3×3 block around the center — not whichever 9 the index happens to return first.
    for (const id of ['g-1_-1', 'g-1_0', 'g0_1', 'g1_1']) expect(ids).toContain(id)
    expect(body.clusters.length).toBeGreaterThan(1)
    expect(body.clusters.reduce((sum, c) => sum + c.count, 0)).toBe(81)
  })

  it('names the church behind a single-church cluster', async () => {
    const body = await viewport(`bbox=${gridBox}&limit=9`)
    for (const cluster of body.clusters) {
      if (cluster.count === 1) expect(cluster.church?.name).toMatch(/^Grid /)
      else expect(cluster.church).toBeUndefined()
    }
  })

  it('filters by service kind before capping', async () => {
    const body = await viewport(`bbox=${gridBox}&limit=5&kind=confession`)
    expect(body.churches.map((c) => c.id)).toEqual(['g0_0'])
  })

  // `church_cell` against a recount of `church`: cells whose stored total or per-kind total is off.
  async function staleCells() {
    const row = await env.DB.prepare(
      `SELECT count(*) AS n FROM church_cell cc WHERE cc.count != (
         SELECT count(*) FROM church c
         WHERE substr(c.geohash, 1, cc.precision) = cc.cell
           AND (cc.kind = '' OR EXISTS (
             SELECT 1 FROM json_each(c.services) WHERE json_extract(value, '$.kind') = cc.kind))
       )`,
    ).first<{ n: number }>()
    return row?.n
  }
  const total = (body: Viewport) => body.clusters.reduce((sum, c) => sum + c.count, 0)

  it('counts a wide view per service kind', async () => {
    expect(total(await viewport(`bbox=${gridBox}&limit=9&kind=mass`))).toBe(80)
  })

  it('keeps its counts true as a church moves, changes what it offers, or goes', async () => {
    const far = { lat: 45, lng: -74 }
    await env.DB.prepare('UPDATE church SET lat = ?, lng = ?, geohash = ? WHERE id = ?')
      .bind(far.lat, far.lng, encodeGeohash(far.lat, far.lng), 'g4_4')
      .run()
    expect(total(await viewport(`bbox=${gridBox}&limit=9`))).toBe(80)

    const confession = JSON.stringify([
      { id: 'c', kind: 'confession', rrule: 'FREQ=WEEKLY;BYDAY=SA', startTime: '16:00' },
    ])
    await env.DB.prepare('UPDATE church SET services = ? WHERE id = ?')
      .bind(confession, 'g1_1')
      .run()
    expect(total(await viewport(`bbox=${gridBox}&limit=9&kind=mass`))).toBe(78)

    await env.DB.prepare('DELETE FROM church WHERE id = ?').bind('g2_2').run()
    expect(total(await viewport(`bbox=${gridBox}&limit=9`))).toBe(79)
    expect(await staleCells()).toBe(0)

    await env.DB.prepare('DELETE FROM church').run()
    const left = await env.DB.prepare('SELECT count(*) AS n FROM church_cell').first<{
      n: number
    }>()
    expect(left?.n).toBe(0)
  })

  type Tile = {
    churches?: { id: string; services: unknown[]; texts?: unknown }[]
    cells?: Viewport['clusters']
  }
  const tile = async (cell: string) => {
    const res = await app.request(`/churches/tiles/${cell}`, {}, env)
    expect(res.status).toBe(200)
    expect(res.headers.get('Cache-Control')).toContain('max-age=3600')
    return (await res.json()) as Tile
  }

  it('serves a detail tile: the churches of one cell, with their schedules', async () => {
    const body = await tile(encodeGeohash(center.lat, center.lng, 5))
    expect(body.churches?.map((c) => c.id)).toEqual(['g0_0'])
    expect(body.churches?.[0].services).toHaveLength(1)
    expect(body.churches?.[0]).not.toHaveProperty('texts')
  })

  it('serves a count tile: the cells one length finer, down from the whole world', async () => {
    const world = await tile('root')
    expect(world.cells?.map((c) => [c.id, c.count])).toEqual([['d', 81]])
    // Each tile's cells are the next tile down, until the churches themselves.
    let cell = 'd'
    for (let length = 2; length <= 5; length++) {
      const { cells = [] } = await tile(cell)
      expect(cells.every((c) => c.id.length === length && c.id.startsWith(cell))).toBe(true)
      const centre = cells.find((c) => c.id === encodeGeohash(center.lat, center.lng, length))
      expect(centre).toBeDefined()
      cell = centre?.id as string
    }
    expect((await tile(cell)).churches?.map((c) => c.id)).toEqual(['g0_0'])
  })

  it("counts a tile per service kind, and names a cell's only church", async () => {
    const res = await app.request('/churches/tiles/root?kind=confession', {}, env)
    const { cells } = (await res.json()) as Tile
    expect(cells).toMatchObject([{ id: 'd', count: 1, church: { id: 'g0_0', name: 'Grid 0 0' } }])
  })

  it('rejects an address that is no geohash cell', async () => {
    expect((await app.request('/churches/tiles/sao-paulo', {}, env)).status).toBe(400)
    expect((await app.request('/churches/tiles/dr5ru7', {}, env)).status).toBe(400)
  })

  it('answers a continent-sized box', async () => {
    const body = await viewport('bbox=-130,20,-60,55&limit=9')
    expect(body.clusters.reduce((sum, c) => sum + c.count, 0)).toBe(81)
  })
})

describe('GET /churches/:id', () => {
  it('returns detail with services, texts, links', async () => {
    const res = await app.request('/churches/st-mary-a', {}, env)
    expect(res.status).toBe(200)
    const detail = (await res.json()) as { id: string; services: unknown[] }
    expect(detail.id).toBe('st-mary-a')
    expect(detail.services).toHaveLength(1)
  })

  it("names a chapel's parish, and a parish's chapels", async () => {
    await env.DB.prepare("UPDATE church SET parish_id = 'st-mary-a' WHERE id = 'st-joseph-b'").run()
    type Kin = { parish?: { id: string; name: string }; chapels: { id: string }[] }
    const detail = async (id: string) =>
      (await (await app.request(`/churches/${id}`, {}, env)).json()) as Kin

    expect((await detail('st-joseph-b')).parish?.id).toBe('st-mary-a')
    expect((await detail('st-mary-a')).chapels.map((c) => c.id)).toEqual(['st-joseph-b'])
    expect((await detail('st-mary-a')).parish).toBeUndefined()
  })

  it('says when the times were last confirmed, and last corrected from the desk', async () => {
    const row = (await env.DB.prepare("SELECT * FROM church WHERE id = 'st-mary-a'").first()) as {
      name: string
    }
    const mary = { id: 'st-mary-a', name: row.name, services: [] as unknown[] }
    const log = (at: string, before: object, after: object, undoneAt: string | null = null) =>
      env.DB.prepare(
        'INSERT INTO moderation_change (id, church_id, church_name, applied_at, summary, records, resolution, undone_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      )
        .bind(
          at,
          'st-mary-a',
          'Saint Mary',
          at,
          '',
          JSON.stringify([{ before, after }]),
          '{}',
          undoneAt,
        )
        .run()
    const stamp = {
      lastVerifiedAt: '2026-11-20T00:00:00.000Z',
      updatedAt: '2026-11-20T00:00:00.000Z',
    }
    // A real change, a later review that only confirmed the record, and a still later change undone.
    await log('2026-11-01T00:00:00.000Z', mary, { ...mary, services: [{ id: 'x' }] })
    await log('2026-11-20T00:00:00.000Z', mary, { ...mary, ...stamp, verifiedSource: 'moderator' })
    await log(
      '2026-11-25T00:00:00.000Z',
      mary,
      { ...mary, name: 'Wrong' },
      '2026-11-26T00:00:00.000Z',
    )
    for (const at of ['2026-11-28T09:00:00.000Z', '2026-11-29T09:00:00.000Z']) {
      await env.DB.prepare(
        "INSERT INTO verification_event (id, church_id, fingerprint, created_at) VALUES (?, 'st-mary-a', 'f', ?)",
      )
        .bind(at, at)
        .run()
    }

    type Fresh = { lastConfirmedAt?: string; lastCorrectedAt?: string }
    const detail = async (id: string) =>
      (await (await app.request(`/churches/${id}`, {}, env)).json()) as Fresh
    expect(await detail('st-mary-a')).toMatchObject({
      lastConfirmedAt: '2026-11-29T09:00:00.000Z',
      lastCorrectedAt: '2026-11-01T00:00:00.000Z',
    })
    const untouched = await detail('st-peter-c')
    expect(untouched.lastConfirmedAt).toBeUndefined()
    expect(untouched.lastCorrectedAt).toBeUndefined()
  })

  it('gives each church its page on the website, in its country’s language', async () => {
    await env.DB.prepare("UPDATE church SET country_code = 'BR' WHERE id = 'st-peter-c'").run()
    const url = async (id: string) =>
      ((await (await app.request(`/churches/${id}`, {}, env)).json()) as { url: string }).url
    expect(await url('st-mary-a')).toBe('https://ember.dpgu.me/mass-times/church/st-mary-a/')
    expect(await url('st-peter-c')).toBe(
      'https://ember.dpgu.me/pt/horarios-de-missa/igreja/st-peter-c/',
    )
    const near = (await (
      await app.request('/churches/near?lat=40&lng=-74&radiusKm=5', {}, env)
    ).json()) as { churches: { url: string }[] }
    expect(near.churches.every((c) => c.url.startsWith('https://ember.dpgu.me/'))).toBe(true)
  })

  it('404s an unknown church', async () => {
    const res = await app.request('/churches/nope', {}, env)
    expect(res.status).toBe(404)
  })
})

describe('GET /churches/index', () => {
  type IndexPage = { churches: { id: string }[]; next?: string }
  const page = async (query = '') =>
    (await (await app.request(`/churches/index${query}`, {}, env)).json()) as IndexPage

  it('walks every church in id order, a page at a time', async () => {
    const first = await page('?limit=3')
    expect(first.churches.map((c) => c.id)).toEqual(['st-far-d', 'st-joseph-b', 'st-mary-a'])
    expect(first.next).toBe('st-mary-a')
    const second = await page(`?limit=3&after=${first.next}`)
    expect(second.churches.map((c) => c.id)).toEqual(['st-peter-c'])
    expect(second.next).toBeUndefined()
  })

  it('gives each church whole with full=1, as its own route does', async () => {
    await env.DB.prepare("UPDATE church SET parish_id = 'st-mary-a' WHERE id = 'st-joseph-b'").run()
    const full = (await (await app.request('/churches/index?full=1', {}, env)).json()) as {
      churches: { id: string }[]
    }
    for (const id of ['st-mary-a', 'st-joseph-b']) {
      const own = await (await app.request(`/churches/${id}`, {}, env)).json()
      expect(full.churches.find((c) => c.id === id)).toEqual(own)
    }
  })

  it('keeps to the countries asked for', async () => {
    await env.DB.prepare("UPDATE church SET country_code = 'BR' WHERE id = 'st-peter-c'").run()
    expect((await page('?country=br')).churches.map((c) => c.id)).toEqual(['st-peter-c'])
    expect((await page('?country=BR,ZZ')).churches.map((c) => c.id)).toEqual(['st-peter-c'])
  })

  it('is not swallowed by the church-by-id route', async () => {
    const res = await app.request('/churches/index', {}, env)
    expect(res.status).toBe(200)
  })
})

describe('browser access', () => {
  it('lets any origin read, and lets a read be cached', async () => {
    const res = await app.request(
      '/churches?q=mary',
      { headers: { Origin: 'https://example.org' } },
      env,
    )
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('*')
    expect(res.headers.get('Cache-Control')).toBe('public, max-age=300')
  })

  it('has a church read again, so a visitor sees their own confirmation', async () => {
    const res = await app.request('/churches/st-mary-a', {}, env)
    expect(res.headers.get('Cache-Control')).toBe('no-cache')
  })

  it('does not mark an error cacheable', async () => {
    const res = await app.request('/churches/nope', {}, env)
    expect(res.headers.get('Cache-Control')).toBeNull()
  })
})

describe('geohash query uses the index', () => {
  it('EXPLAIN QUERY PLAN on a prefix range hits church_geohash_idx', async () => {
    const prefix = encodeGeohash(center.lat, center.lng, 4)
    const plan = await env.DB.prepare(
      'EXPLAIN QUERY PLAN SELECT * FROM church WHERE geohash >= ? AND geohash < ?',
    )
      .bind(prefix, `${prefix}{`)
      .all<{ detail: string }>()
    const detail = plan.results.map((r) => r.detail).join(' ')
    expect(detail).toMatch(/church_geohash_idx/)
  })
})

describe('GET /churches/index?changedSince', () => {
  type Changes = { churches: { id: string }[]; removed: string[]; next?: string; asOf: string }
  const changes = async (since: string, query = '') =>
    (await (
      await app.request(`/churches/index?changedSince=${since}${query}`, {}, env)
    ).json()) as Changes
  const ids = (page: Changes) => page.churches.map((c) => c.id)
  const run = (sql: string) => env.DB.prepare(sql).run()

  // The instant a copy of the directory was taken: after the seed, as a walk's `asOf` would be.
  let since: string
  beforeEach(async () => {
    await resetTables('church_change')
    await new Promise((resolve) => setTimeout(resolve, 5))
    since = (await (await app.request('/churches/index?limit=1', {}, env)).json<Changes>()).asOf
    await new Promise((resolve) => setTimeout(resolve, 5))
  })

  it('finds nothing when nothing changed', async () => {
    const page = await changes(since)
    expect(page).toMatchObject({ churches: [], removed: [] })
    expect(page.asOf >= since).toBe(true)
  })

  it('gives a changed church whole, as its own route does', async () => {
    await run("UPDATE church SET name = 'Saint Mary Major' WHERE id = 'st-mary-a'")
    const page = await changes(since, '&full=1')
    expect(ids(page)).toEqual(['st-mary-a'])
    const own = await (await app.request('/churches/st-mary-a', {}, env)).json()
    expect(page.churches[0]).toEqual(own)
  })

  it('stamps the parish and chapels whose names a change alters', async () => {
    await run("UPDATE church SET parish_id = 'st-mary-a' WHERE id = 'st-joseph-b'")
    expect(ids(await changes(since))).toEqual(['st-joseph-b', 'st-mary-a'])

    const moved = (await changes(since)).asOf
    await new Promise((resolve) => setTimeout(resolve, 5))
    await run("UPDATE church SET name = 'Saint Mary Major' WHERE id = 'st-mary-a'")
    expect(ids(await changes(moved))).toEqual(['st-joseph-b', 'st-mary-a'])
  })

  it('stamps a church when its times are confirmed or a resolution changes it', async () => {
    await app.request(
      '/churches/st-peter-c/verify',
      { method: 'POST', body: '{}', headers: { 'content-type': 'application/json' } },
      env,
    )
    expect(ids(await changes(since))).toEqual(['st-peter-c'])

    await env.DB.prepare(
      "INSERT INTO moderation_change (id, church_id, church_name, applied_at, summary, records, resolution) VALUES ('m1', 'st-far-d', 'Holy Faraway', ?, 'x', ?, '{}')",
    )
      .bind(new Date().toISOString(), JSON.stringify([{ after: { id: 'st-far-d' } }]))
      .run()
    expect(ids(await changes(since))).toEqual(['st-far-d', 'st-peter-c'])
  })

  it('lists a deleted church, and one that no longer matches the filters, as removed', async () => {
    await run("DELETE FROM church WHERE id = 'st-far-d'")
    await run("UPDATE church SET has_structured_schedule = 1 WHERE id = 'st-mary-a'")
    await run("UPDATE church SET country_code = 'BR' WHERE id = 'st-peter-c'")
    const page = await changes(since, '&scheduled=1')
    expect(ids(page)).toEqual(['st-mary-a'])
    expect(page.removed).toEqual(['st-far-d', 'st-peter-c'])
    expect((await changes(since, '&country=BR')).removed).toEqual(['st-far-d', 'st-mary-a'])
  })

  it('does not list as removed a church deleted and added again', async () => {
    await run("DELETE FROM church WHERE id = 'st-far-d'")
    await run(
      "INSERT INTO church (id, name, lat, lng, geohash, timezone) VALUES ('st-far-d', 'Holy Faraway', 41, -74, 'dr', 'America/New_York')",
    )
    expect(await changes(since)).toMatchObject({ churches: [{ id: 'st-far-d' }], removed: [] })
  })

  it('pages through the changes by id', async () => {
    await run('UPDATE church SET note = 1')
    const first = await changes(since, '&limit=3')
    expect(ids(first)).toEqual(['st-far-d', 'st-joseph-b', 'st-mary-a'])
    const second = await changes(since, `&limit=3&after=${first.next}`)
    expect(ids(second)).toEqual(['st-peter-c'])
    expect(second.next).toBeUndefined()
  })
})
