// Churches at build time, for pages a search engine can read. Off unless
// EMBER_SITE_CHURCHES is set: the catalogue is large (six figures worldwide),
// and walking it needs the API's `/churches/index` route.
//   EMBER_SITE_CHURCHES=BR,US   churches with service times in those countries
//   EMBER_SITE_CHURCHES=all     every church with service times
import { readFileSync } from 'node:fs'
import { churchLocale } from '@ember/api'
import type { Locale } from '~/lib/locale'
import { defaultApi, walkChurches, wantedCountries } from '../../../scripts/church-index.mjs'
import { type Located, locateAll, slug } from './places'
import type { ChurchDetail } from './view'

export { slug }

export const massTimesApi = (import.meta.env.PUBLIC_MASS_TIMES_URL ?? defaultApi).replace(/\/$/, '')

// The countries whose church and place pages search engines are offered:
//   EMBER_SITE_INDEXED_CHURCHES=BR,PT   (default BR)
// The rest are built all the same, so every church's address (the `url` the API hands partners)
// is a real page, but marked noindex and left out of the sitemaps: a young site is judged by
// what it has indexed, and a country is offered once its data is worth it.
const indexedCountries = new Set(
  (process.env.EMBER_SITE_INDEXED_CHURCHES ?? 'BR')
    .split(',')
    .map((c: string) => c.trim().toUpperCase())
    .filter(Boolean),
)

export function isIndexedCountry(code: string): boolean {
  return indexedCountries.has(code.toUpperCase())
}

// The churches, from the file the deploy fetched them into while the corpus built, or else walked
// from the API here (scripts/church-index.mjs).
async function walkIndex(): Promise<ChurchDetail[]> {
  const file = process.env.EMBER_SITE_CHURCHES_FILE
  if (file) return JSON.parse(readFileSync(file, 'utf-8')) as ChurchDetail[]
  return (await walkChurches(massTimesApi, wantedCountries())) as ChurchDetail[]
}

export type DirectoryChurch = ChurchDetail & {
  /** Lower-case ISO country code, as it appears in a place's path. */
  country: string
  locale: Locale
  located: Located
}

export type Area = { name: string; slug: string; churches: DirectoryChurch[] }
/** A city, and the neighbourhoods of it that have a page (`neighbourhoodCityMin`). */
export type City = Area & { neighbourhoods: Area[] }
export type Region = { name: string; slug: string; churches: DirectoryChurch[]; cities: City[] }
export type Country = {
  code: string
  locale: Locale
  churches: DirectoryChurch[]
  regions: Region[]
}

/** A city has a page of its own once it has this many churches; a smaller one is listed in its state. */
export const cityPageMin = 2

/**
 * A city this big is read by neighbourhood ("missa em Pinheiros"): each neighbourhood with
 * `cityPageMin` churches has a page, the rest are listed in the city. A smaller city's single page
 * is short enough to read whole.
 */
export const neighbourhoodCityMin = 30

function group<T>(items: T[], keyOf: (item: T) => string | undefined): Map<string, T[]> {
  const out = new Map<string, T[]>()
  for (const item of items) {
    const key = keyOf(item)
    if (key === undefined) continue
    const list = out.get(key)
    if (list) list.push(item)
    else out.set(key, [item])
  }
  return out
}

// The spelling most of a city's churches use ("São Paulo" over "Sao Paulo").
function commonest(names: string[]): string {
  const counts = group(names, (name) => name)
  return [...counts.entries()].sort((a, b) => b[1].length - a[1].length)[0][0]
}

async function build(): Promise<Country[]> {
  const details = await walkIndex()
  const placed = locateAll(details)
  const churches: DirectoryChurch[] = details
    .filter((church) => church.countryCode)
    .map((church) => ({
      ...church,
      country: (church.countryCode as string).toLowerCase(),
      locale: churchLocale(church.countryCode),
      located: placed.get(church) ?? {},
    }))
  const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name)
  return [...group(churches, (c) => c.country).entries()]
    .map(([code, inCountry]) => ({
      code,
      locale: inCountry[0].locale,
      churches: inCountry,
      regions: [...group(inCountry, (c) => c.located.region?.slug).values()]
        .map((inRegion) => ({
          name: inRegion[0].located.region?.name as string,
          slug: inRegion[0].located.region?.slug as string,
          churches: inRegion,
          cities: [...group(inRegion, (c) => c.located.city && slug(c.located.city)).entries()]
            .filter(([key]) => key)
            .map(([key, inCity]) => ({
              name: commonest(inCity.map((c) => c.located.city as string)),
              slug: key,
              churches: inCity,
              neighbourhoods:
                inCity.length < neighbourhoodCityMin
                  ? []
                  : [...group(inCity, (c) => c.located.neighbourhood).values()]
                      .filter((inArea) => inArea.length >= cityPageMin)
                      .map((inArea) => ({
                        name: inArea[0].located.neighbourhood as string,
                        slug: slug(inArea[0].located.neighbourhood as string),
                        churches: inArea,
                      }))
                      .sort(byName),
            }))
            .sort(byName),
        }))
        .sort(byName),
    }))
    .sort((a, b) => b.churches.length - a.churches.length)
}

let directoryPromise: Promise<Country[]> | undefined

/** The published churches by country, state and city. */
export function directory(): Promise<Country[]> {
  directoryPromise ??= build()
  return directoryPromise
}

let byIdPromise: Promise<Map<string, DirectoryChurch>> | undefined

export async function churchById(id: string): Promise<DirectoryChurch | undefined> {
  byIdPromise ??= directory().then(
    (countries) => new Map(countries.flatMap((country) => country.churches.map((c) => [c.id, c]))),
  )
  return (await byIdPromise).get(id)
}

/** A place page's country, state, city and neighbourhood, by the slugs in its path. */
export async function placeBySlugs(page: {
  country: string
  region?: string
  city?: string
  neighbourhood?: string
}) {
  const country = (await directory()).find((c) => c.code === page.country)
  const region = page.region ? country?.regions.find((r) => r.slug === page.region) : undefined
  const city = page.city ? region?.cities.find((c) => c.slug === page.city) : undefined
  const area = page.neighbourhood
    ? city?.neighbourhoods.find((n) => n.slug === page.neighbourhood)
    : undefined
  return { country, region, city, area }
}

// The churches of a list in a grid of `cellDeg` squares, so the nearest ones are looked for close by.
const cellDeg = 0.05
// About 220 km: past it the search scans the whole list.
const maxRings = 40
const grids = new WeakMap<DirectoryChurch[], Map<string, number[]>>()
const cellKey = (i: number, j: number) => `${i},${j}`

function gridOf(among: DirectoryChurch[]): Map<string, number[]> {
  let grid = grids.get(among)
  if (!grid) {
    grid = new Map()
    for (const [at, church] of among.entries()) {
      const key = cellKey(Math.floor(church.lat / cellDeg), Math.floor(church.lng / cellDeg))
      const cell = grid.get(key)
      if (cell) cell.push(at)
      else grid.set(key, [at])
    }
    grids.set(among, grid)
  }
  return grid
}

/**
 * The churches nearest this one, within its state: the next places a reader near it might go.
 * Where a country has no states the list is the whole country, and measuring every church against
 * every other was most of the build: the search widens ring by ring of the grid around the church
 * and stops once no church outside could be nearer than the last of those found. Ties keep the
 * list's order, as a sort by distance would.
 */
export function nearestChurches(church: DirectoryChurch, among: DirectoryChurch[], count = 6) {
  const rad = Math.PI / 180
  const km = (other: DirectoryChurch) => {
    const x = (other.lng - church.lng) * rad * Math.cos(((church.lat + other.lat) / 2) * rad)
    const y = (other.lat - church.lat) * rad
    return Math.sqrt(x * x + y * y) * 6371
  }
  const found: { church: DirectoryChurch; km: number; at: number }[] = []
  const consider = (at: number) => {
    if (among[at].id !== church.id) found.push({ church: among[at], km: km(among[at]), at })
  }
  const keepNearest = () => {
    found.sort((a, b) => a.km - b.km || a.at - b.at)
    found.length = Math.min(found.length, count)
  }
  const grid = gridOf(among)
  const ci = Math.floor(church.lat / cellDeg)
  const cj = Math.floor(church.lng / cellDeg)
  let seen = 0
  const cell = (i: number, j: number) => {
    for (const at of grid.get(cellKey(i, j)) ?? []) {
      seen++
      consider(at)
    }
  }
  for (let ring = 0; seen < among.length; ring++) {
    // A church this far from the others is rare: one pass over the list is then the quicker.
    if (ring > maxRings) {
      found.length = 0
      for (let at = 0; at < among.length; at++) consider(at)
      keepNearest()
      break
    }
    if (ring === 0) cell(ci, cj)
    for (let k = -ring; k <= ring && ring > 0; k++) {
      cell(ci - ring, cj + k)
      cell(ci + ring, cj + k)
      if (Math.abs(k) < ring) {
        cell(ci + k, cj - ring)
        cell(ci + k, cj + ring)
      }
    }
    keepNearest()
    // A church beyond this ring is at least `ring` cells away in latitude or in longitude; the
    // longitude's cells shrink toward the poles, so the bound takes the narrowest latitude it spans.
    const edge = Math.abs(church.lat) + (ring + 1) * cellDeg
    const beyond = edge < 90 ? ring * cellDeg * rad * 6371 * Math.cos(edge * rad) : 0
    if (found.length === count && found[count - 1].km < beyond) break
  }
  return found.map(({ church: other, km: d }) => ({ church: other, km: d }))
}

type Named = { name: string; slug: string }
const named = (place: Named | undefined) => place && { name: place.name, slug: place.slug }

export type Surroundings = {
  country: { code: string }
  region?: Named
  /** Only a city with a page of its own (`cityPageMin`). */
  city?: Named
  neighbourhood?: Named
  nearby: ReturnType<typeof nearestChurches>
}
const surroundings = new Map<string, Promise<Surroundings>>()

/**
 * Everything a church's page shows besides the church: its places and the churches nearest it.
 * The build plan digests exactly this to tell whether the page changed (src/site/pages.ts), so the
 * page reads nothing else; worked out once per church for both.
 */
export function surroundingsOf(church: DirectoryChurch): Promise<Surroundings> {
  const found =
    surroundings.get(church.id) ??
    directory().then((countries) => {
      const country = countries.find((c) => c.code === church.country) as Country
      const region = country.regions.find((r) => r.slug === church.located.region?.slug)
      const city = region?.cities.find((c) => c.slug === slug(church.located.city ?? ''))
      return {
        country: { code: country.code },
        region: named(region),
        city: named(city && city.churches.length >= cityPageMin ? city : undefined),
        neighbourhood: named(city?.neighbourhoods.find((n) => n.churches.includes(church))),
        nearby: nearestChurches(church, region?.churches ?? country.churches),
      }
    })
  surroundings.set(church.id, found)
  return found
}

export function countryName(code: string, locale: Locale): string {
  return new Intl.DisplayNames([locale], { type: 'region' }).of(code.toUpperCase()) ?? code
}
