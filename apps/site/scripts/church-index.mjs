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

async function page(api, query) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${api}/churches/index?${query}`)
    if (res.ok) return res.json()
    if (attempt === 3) throw new Error(`Mass times index: HTTP ${res.status} from ${api}`)
    await new Promise((resolve) => setTimeout(resolve, 1000 * attempt))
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
  const parts = await Promise.all([undefined, ...splits].map((from, i) => walk(from, splits[i])))
  return parts.flat()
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
