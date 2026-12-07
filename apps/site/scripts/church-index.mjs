// The Mass-times directory as the website builds it: every church with service times, whole.
//   node scripts/church-index.mjs <out.json> [snapshot.json.gz]
// EMBER_SITE_CHURCHES names the countries, or `all`. With a snapshot of an earlier walk, only the
// churches changed since it are asked for (`changedSince`) and patched in, and the snapshot is
// brought up to date beside it as <snapshot>.new when anything changed; without one, or one taken
// for other countries, the whole directory is walked. The deploy keeps the snapshot in R2, runs this
// in the background while the corpus builds, and points EMBER_SITE_CHURCHES_FILE at <out.json>; a
// build without that file walks the index itself (src/lib/massTimes/data.ts).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync, gzipSync } from 'node:zlib'

export const defaultApi = 'https://ember-mass-times.dpgu.workers.dev'

// The index pages by id, one page after another: 233 requests and two minutes for the whole world.
// Split at these ids, the walks run side by side, each from its split to the next. They cut the
// ids of late 2026 into sixteen even parts; as the directory grows the parts drift apart in size,
// which slows the walk a little and never loses a church.
const splits = [
  'capill',
  'conven',
  'holy-s',
  'maria-',
  'ns-de-',
  'ns-do-',
  's-anto',
  'saint-',
  'san-gi',
  'san-pe',
  'santa-',
  'santua',
  'st-ann',
  'st-jos',
  'st-piu',
]

// Eight walks at a time: the directory is one D1 database, and sixteen pages of 500 churches at once
// overload it, failing a third of the requests, the website's walk and the app's map alike.
const walkers = 8

// A page the Worker fails to answer, or answers with a 5xx, is asked again; one that hangs is given
// up on after a minute. A deploy once waited five hours on a request that never answered.
async function page(api, query) {
  for (let attempt = 1; ; attempt++) {
    let failure
    try {
      const res = await fetch(`${api}/churches/index?${query}`, {
        signal: AbortSignal.timeout(60_000),
      })
      if (res.ok) return res.json()
      failure = `HTTP ${res.status}`
      if (res.status < 500 && res.status !== 429) attempt = 5
    } catch (error) {
      failure = error.message
    }
    if (attempt === 5) throw new Error(`Mass times index: ${failure} from ${api}`)
    await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt * (0.5 + Math.random())))
  }
}

/** Every church with times in `countries` (all when undefined, none when empty), whole (`full=1`). */
export async function walkChurches(api, countries) {
  return (await walkDirectory(api, countries)).churches
}

// The query every walk sends: churches with times, whole, in the countries asked for.
function directoryQuery(countries) {
  const query = new URLSearchParams({ scheduled: '1', full: '1', limit: '500' })
  if (countries) query.set('country', countries.join(','))
  return query
}

// The whole directory, and `asOf`: the earliest moment one of its pages was read, from which a
// later walk with `changedSince` finds every change the walk may have missed. Undefined from an
// API that predates `asOf`, which leaves no snapshot to update from.
async function walkDirectory(api, countries) {
  if (countries?.length === 0) return { churches: [], asOf: undefined }
  let asOf
  // The ids after `from` up to and including `to`.
  const walk = async (from, to) => {
    const out = []
    let after = from
    for (;;) {
      const query = directoryQuery(countries)
      if (after) query.set('after', after)
      const answer = await page(api, query)
      if (answer.asOf && !(asOf <= answer.asOf)) asOf = answer.asOf
      for (const church of answer.churches) {
        if (to !== undefined && church.id > to) return out
        out.push(church)
      }
      if (!answer.next) return out
      after = answer.next
    }
  }
  const ranges = [undefined, ...splits].map((from, i) => ({ from, to: splits[i], churches: [] }))
  const queue = [...ranges]
  await Promise.all(
    Array.from({ length: walkers }, async () => {
      for (let range = queue.shift(); range; range = queue.shift()) {
        range.churches = await walk(range.from, range.to)
      }
    }),
  )
  return { churches: ranges.flatMap((range) => range.churches), asOf }
}

// A change is stamped by the database's clock and `asOf` read from the Worker's: asking from a few
// minutes earlier than `asOf` covers any drift between them, at the cost of a church or two again.
const overlapMs = 5 * 60_000

// The snapshot brought up to date: the churches changed since it, patched in. `changed` counts the
// churches added, replaced or dropped.
async function updateDirectory(api, countries, snapshot) {
  const since = new Date(Date.parse(snapshot.asOf) - overlapMs).toISOString()
  const byId = new Map(snapshot.churches.map((church) => [church.id, church]))
  let asOf
  let changed = 0
  let after
  do {
    const query = directoryQuery(countries)
    query.set('changedSince', since)
    if (after) query.set('after', after)
    const answer = await page(api, query)
    asOf ??= answer.asOf
    for (const id of answer.removed) if (byId.delete(id)) changed++
    for (const church of answer.churches) {
      if (JSON.stringify(byId.get(church.id)) !== JSON.stringify(church)) changed++
      byId.set(church.id, church)
    }
    after = answer.next
  } while (after)
  const churches = [...byId.values()].sort((a, b) => (a.id < b.id ? -1 : 1))
  return { churches, asOf, changed }
}

/** The countries EMBER_SITE_CHURCHES names, undefined for all; [] when it is unset. */
export function wantedCountries(setting = process.env.EMBER_SITE_CHURCHES ?? '') {
  const wanted = setting.trim()
  if (!wanted) return []
  if (wanted === 'all') return undefined
  return wanted.split(',').map((c) => c.trim().toUpperCase())
}

if (process.argv[1]?.endsWith('church-index.mjs')) {
  const [out, snapshotFile] = process.argv.slice(2)
  if (!out) throw new Error('usage: church-index.mjs <out.json> [snapshot.json.gz]')
  const started = Date.now()
  const api = (process.env.PUBLIC_MASS_TIMES_URL ?? defaultApi).replace(/\/$/, '')
  const setting = (process.env.EMBER_SITE_CHURCHES ?? '').trim()
  const countries = wantedCountries(setting)
  const snapshot =
    snapshotFile && existsSync(snapshotFile)
      ? JSON.parse(gunzipSync(readFileSync(snapshotFile)).toString())
      : undefined
  const fresh = snapshot?.setting === setting && snapshot.asOf
  const result = fresh
    ? await updateDirectory(api, countries, snapshot)
    : { ...(await walkDirectory(api, countries)), changed: undefined }
  writeFileSync(out, JSON.stringify(result.churches))
  if (snapshotFile && result.asOf && result.changed !== 0) {
    const next = { setting, asOf: result.asOf, churches: result.churches }
    writeFileSync(`${snapshotFile}.new`, gzipSync(JSON.stringify(next)))
  }
  const seconds = Math.round((Date.now() - started) / 1000)
  console.log(
    fresh
      ? `[churches] ${result.churches.length}, ${result.changed} changed since ${snapshot.asOf}, in ${seconds}s`
      : `[churches] ${result.churches.length}, the whole directory, in ${seconds}s`,
  )
}
