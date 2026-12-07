// The Mass-times directory as the website builds it: every church with service times, whole.
//   node scripts/church-index.mjs <out.json>   (EMBER_SITE_CHURCHES names the countries, or `all`)
// The deploy runs it in the background while the corpus builds and points EMBER_SITE_CHURCHES_FILE
// at the result; a build without that file walks the index itself (src/lib/massTimes/data.ts).
import { writeFileSync } from 'node:fs'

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
  if (countries?.length === 0) return []
  // The ids after `from` up to and including `to`.
  const walk = async (from, to) => {
    const out = []
    let after = from
    for (;;) {
      const query = new URLSearchParams({ scheduled: '1', full: '1', limit: '500' })
      if (countries) query.set('country', countries.join(','))
      if (after) query.set('after', after)
      const { churches, next } = await page(api, query)
      for (const church of churches) {
        if (to !== undefined && church.id > to) return out
        out.push(church)
      }
      if (!next) return out
      after = next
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
  return ranges.flatMap((range) => range.churches)
}

/** The countries EMBER_SITE_CHURCHES names, undefined for all; [] when it is unset. */
export function wantedCountries(setting = process.env.EMBER_SITE_CHURCHES ?? '') {
  const wanted = setting.trim()
  if (!wanted) return []
  if (wanted === 'all') return undefined
  return wanted.split(',').map((c) => c.trim().toUpperCase())
}

if (process.argv[1]?.endsWith('church-index.mjs')) {
  const [out] = process.argv.slice(2)
  if (!out) throw new Error('usage: church-index.mjs <out.json>')
  const started = Date.now()
  const api = (process.env.PUBLIC_MASS_TIMES_URL ?? defaultApi).replace(/\/$/, '')
  const churches = await walkChurches(api, wantedCountries())
  writeFileSync(out, JSON.stringify(churches))
  console.log(`[churches] ${churches.length} in ${Math.round((Date.now() - started) / 1000)}s`)
}
