// Every page of the site, as data. The catch-all route builds from this list,
// and so do the sitemap and each page's hreflang links, so a page cannot exist
// without being reachable and declared.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { getEntry } from '@/content/contentIndex'
import { getDrbBooks } from '@/lib/content'
import { listBookNodes, listBooks } from '~/lib/books'
import { isLocalized, listEntries } from '~/lib/catalog'
import { bootCorpus } from '~/lib/corpus'
import { calendarYears, liturgyDates } from '~/lib/dates'
import { officeDates, officeForms } from '~/lib/liturgy'
import { type Locale, locales } from '~/lib/locale'
import {
  churchById,
  cityPageMin,
  directory,
  isIndexedCountry,
  placeBySlugs,
  surroundingsOf,
} from '~/lib/massTimes/data'
import { listPrayers } from '~/lib/prayers'
import { saintsCatalog } from '~/lib/saints'
import { today } from '~/lib/today'
import { repoRoot } from '~/platform/paths'
import {
  type DevDoc,
  href,
  isoDate,
  type OfficeHour,
  officeHours,
  publishedDevDocs,
} from '~/routes'
import { stableChunks } from '../../scripts/stable-chunks.mjs'

export type Page =
  | { view: 'home' }
  | { view: 'library' }
  | { view: 'prayers' }
  | { view: 'prayer'; id: string; day?: number }
  | { view: 'collections' }
  | { view: 'collection'; id: string }
  | { view: 'books' }
  | { view: 'book'; id: string }
  | { view: 'chapter'; id: string; nodeId: string }
  | { view: 'reading'; id: string }
  | { view: 'bible' }
  | { view: 'bibleBook'; book: string }
  | { view: 'bibleChapter'; book: string; chapter: number }
  | { view: 'saints' }
  | { view: 'saint'; id: string }
  | { view: 'calendarMonth'; year: number; month: number }
  | { view: 'calendarDay'; date: string }
  | { view: 'mass'; date: string; today?: boolean }
  | { view: 'latinMass'; date: string; today?: boolean }
  | { view: 'office'; date: string; hour?: OfficeHour; today?: boolean; form?: string }
  | { view: 'massTimes' }
  | { view: 'churchShell' }
  | { view: 'massTimesChanges' }
  | { view: 'church'; id: string }
  | { view: 'place'; country: string; region?: string; city?: string; neighbourhood?: string }
  | { view: 'search' }
  | { view: 'connect' }
  | { view: 'plans' }
  | { view: 'plan'; id: string }
  | { view: 'voices' }
  | { view: 'chants' }
  | { view: 'chant'; id: string }
  | { view: 'developers'; doc: DevDoc }

export type PageEntry = {
  locale: Locale
  path: string
  page: Page
  /** The page's path in each locale where it is a page in its own right. */
  alternates: Partial<Record<Locale, string>>
  /** Set when this locale only mirrors another's content: search engines credit that one. */
  canonical?: string
  /** Built but not offered to search engines: marked noindex and left out of the sitemaps. */
  noindex?: boolean
}

type Draft = {
  page: Page
  path: (locale: Locale) => string
  /** Locales the page is generated in. Defaults to both. */
  locales?: readonly Locale[]
  /** Whether the corpus has this content in the locale's own language. Defaults to yes. */
  localized?: (locale: Locale) => boolean
  noindex?: boolean
}

function catalogDraft(page: Page, id: string, path: (locale: Locale) => string): Draft {
  const entry = getEntry(id)
  return { page, path, localized: (l) => (entry ? isLocalized(entry, l) : true) }
}

async function drafts(): Promise<Draft[]> {
  await bootCorpus()
  const out: Draft[] = [
    { page: { view: 'home' }, path: href.home },
    { page: { view: 'library' }, path: (l) => href.section(l, 'library') },
    { page: { view: 'prayers' }, path: (l) => href.section(l, 'prayers') },
    { page: { view: 'collections' }, path: (l) => href.section(l, 'collections') },
    { page: { view: 'books' }, path: (l) => href.section(l, 'books') },
  ]
  for (const prayer of await listPrayers()) {
    out.push(
      catalogDraft({ view: 'prayer', id: prayer.id }, prayer.id, (l) => href.prayer(l, prayer.id)),
    )
    for (let day = 1; day <= prayer.dayCount; day++) {
      out.push(
        catalogDraft({ view: 'prayer', id: prayer.id, day }, prayer.id, (l) =>
          href.prayerDay(l, prayer.id, day),
        ),
      )
    }
  }
  for (const [id] of listEntries('collection')) {
    out.push(catalogDraft({ view: 'collection', id }, id, (l) => href.collection(l, id)))
  }
  for (const [id] of listEntries('chapter')) {
    out.push(catalogDraft({ view: 'reading', id }, id, (l) => href.reading(l, id)))
  }
  for (const book of await listBooks()) {
    if (bookFilter && !bookFilter.has(book.id)) continue
    out.push(catalogDraft({ view: 'book', id: book.id }, book.id, (l) => href.book(l, book.id)))
    for (const locale of locales) {
      for (const node of await listBookNodes(book.id, locale)) {
        out.push({
          page: { view: 'chapter', id: book.id, nodeId: node.nodeId },
          locales: [locale],
          path: (l) => href.bookChapter(l, book.id, node.nodeId),
        })
      }
    }
  }

  out.push({ page: { view: 'bible' }, path: (l) => href.section(l, 'bible') })
  // Scripture is the Douay-Rheims, in English: its pages live under English only.
  for (const book of await getDrbBooks()) {
    out.push({
      page: { view: 'bibleBook', book: book.id },
      locales: ['en-US'],
      path: (l) => href.bibleBook(l, book.id),
    })
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      out.push({
        page: { view: 'bibleChapter', book: book.id, chapter },
        locales: ['en-US'],
        path: (l) => href.bibleChapter(l, book.id, chapter),
      })
    }
  }

  out.push({ page: { view: 'saints' }, path: (l) => href.section(l, 'saints') })
  for (const saint of (await saintsCatalog('en-US')).saints) {
    out.push({ page: { view: 'saint', id: saint.id }, path: (l) => href.saint(l, saint.id) })
  }

  const iso = isoDate(today)
  out.push({
    page: { view: 'calendarMonth', year: today.getFullYear(), month: today.getMonth() + 1 },
    path: (l) => href.section(l, 'calendar'),
  })
  for (const year of calendarYears()) {
    for (let month = 1; month <= 12; month++) {
      out.push({
        page: { view: 'calendarMonth', year, month },
        path: (l) => href.calendarMonth(l, year, month),
      })
      const days = new Date(year, month, 0).getDate()
      for (let day = 1; day <= days; day++) {
        const date = new Date(year, month - 1, day)
        out.push({
          page: { view: 'calendarDay', date: isoDate(date) },
          path: (l) => href.calendarDay(l, date),
        })
      }
    }
  }

  out.push({ page: { view: 'mass', date: iso, today: true }, path: (l) => href.mass(l) })
  out.push({ page: { view: 'latinMass', date: iso, today: true }, path: (l) => href.latinMass(l) })
  for (const date of liturgyDates()) {
    const d = isoDate(date)
    out.push({ page: { view: 'mass', date: d }, path: (l) => href.mass(l, date) })
    out.push({ page: { view: 'latinMass', date: d }, path: (l) => href.latinMass(l, date) })
  }
  // The forms are the same in every language; only their names differ.
  for (const form of await officeForms('en-US')) {
    const slug = form.slug
    out.push({
      page: { view: 'office', date: iso, today: true, form: slug },
      path: (l) => href.office(l, undefined, undefined, slug),
    })
    for (const date of officeDates(form)) {
      const d = isoDate(date)
      out.push({
        page: { view: 'office', date: d, form: slug },
        path: (l) => href.office(l, date, undefined, slug),
      })
      for (const hour of officeHours) {
        out.push({
          page: { view: 'office', date: d, hour, form: slug },
          path: (l) => href.office(l, date, hour, slug),
        })
      }
    }
  }

  out.push({ page: { view: 'massTimes' }, path: (l) => href.section(l, 'massTimes') })
  out.push({
    page: { view: 'churchShell' },
    path: (l) => href.massTimesPlace(l, l === 'pt-BR' ? 'igreja' : 'church'),
  })
  out.push({ page: { view: 'massTimesChanges' }, path: (l) => href.massTimesChanges(l) })
  // A country's churches and places are published in its own language only (`churchLocale`).
  for (const country of await directory()) {
    const only = [country.locale]
    const noindex = !isIndexedCountry(country.code)
    const place = (region?: string, city?: string, neighbourhood?: string) =>
      out.push({
        page: { view: 'place', country: country.code, region, city, neighbourhood },
        locales: only,
        noindex,
        path: (l) =>
          href.massTimesPlace(
            l,
            ...[country.code, region, city, neighbourhood].filter(
              (p): p is string => p !== undefined,
            ),
          ),
      })
    place()
    for (const region of country.regions) {
      place(region.slug)
      for (const city of region.cities) {
        if (city.churches.length >= cityPageMin) place(region.slug, city.slug)
        for (const area of city.neighbourhoods) place(region.slug, city.slug, area.slug)
      }
    }
    for (const church of country.churches) {
      out.push({
        page: { view: 'church', id: church.id },
        locales: only,
        noindex,
        path: (l) => href.church(l, church.id),
      })
    }
  }

  out.push({ page: { view: 'search' }, path: (l) => href.section(l, 'search') })
  out.push({ page: { view: 'connect' }, path: (l) => href.section(l, 'connect') })
  out.push({ page: { view: 'plans' }, path: (l) => href.section(l, 'plans') })
  for (const [id] of listEntries('plan-of-life-template')) {
    out.push(catalogDraft({ view: 'plan', id }, id, (l) => href.plan(l, id)))
  }
  out.push({ page: { view: 'voices' }, path: (l) => href.section(l, 'voices') })
  // Chant is sung in Latin wherever it is sung: a page of it belongs to both languages.
  out.push({ page: { view: 'chants' }, path: (l) => href.section(l, 'chant') })
  for (const [id] of listEntries('chant')) {
    out.push({ page: { view: 'chant', id }, path: (l) => href.chant(l, id) })
  }
  for (const doc of publishedDevDocs) {
    out.push({ page: { view: 'developers', doc }, path: (l) => href.developers(l, doc) })
  }
  return out
}

// EMBER_SITE_BOOKS=a,b limits the build to those books' chapters: the full
// library is some 40,000 pages, more than a design iteration needs.
const bookFilter = process.env.EMBER_SITE_BOOKS
  ? new Set(process.env.EMBER_SITE_BOOKS.split(',').map((id) => `book/${id.trim()}`))
  : undefined

function resolve(draft: Draft): PageEntry[] {
  const generated = draft.locales ?? locales
  const localized = generated.filter((l) => draft.localized?.(l) ?? true)
  // Content in neither site language (a Latin or Italian original) lives under English.
  const own = localized.length ? localized : generated.filter((l) => l === 'en-US')
  const home = own[0] ?? generated[0]
  const alternates = Object.fromEntries(own.map((l) => [l, draft.path(l)]))
  return generated.map((locale) => ({
    locale,
    path: draft.path(locale),
    page: draft.page,
    alternates: own.includes(locale) ? alternates : { [locale]: draft.path(locale) },
    canonical: own.includes(locale) ? undefined : draft.path(home),
    noindex: draft.noindex,
  }))
}

let cached: Promise<PageEntry[]> | undefined

export function listPages(): Promise<PageEntry[]> {
  cached ??= drafts().then((all) => all.flatMap(resolve))
  return cached
}

// What a deploy may leave as published. A page is a function of the code its view reaches and of
// its own data; a page whose digest of both is the one the last deploy published is not rendered
// again. It stays in this list, so the sitemap and hreflang links remain whole, and its path is
// written out for the upload to keep it in the bucket. The pages read from the whole corpus
// (books, prayers, saints, …) are rendered every time: they are few.
//
// The code is read from the import graph the build itself bundled (scripts/module-graph.mjs): every
// source file a view reaches, by content. A change to the app's screens, which the website never
// imports, leaves the pages alone; a change to a church page's code renders every church. Assets
// keep their content-hashed names and the upload never deletes them, so a page left as published
// still finds the styles and scripts it was built with.

const router = 'apps/site/src/pages/[...path].astro'
// Read by every page besides its view: the router, the build's settings and the dependencies.
const shared = [
  router,
  'apps/site/astro.config.mjs',
  'apps/site/seam.mjs',
  'apps/site/scripts/stable-chunks.mjs',
  'pnpm-lock.yaml',
]
// A page names these by a fixed name (scripts/stable-chunks.mjs), so what they reach never
// changes it: the walk stops at them.
const fixedNames = new Set(Object.keys(stableChunks))

const sha = (...parts: string[]) => {
  const hash = createHash('sha256')
  for (const part of parts) hash.update(part).update('\0')
  return hash.digest('hex').slice(0, 20)
}

// Each view's component, as the router imports and renders it.
function viewFiles(): Map<string, string> {
  const text = readFileSync(join(repoRoot, router), 'utf-8')
  const imports = new Map(
    [...text.matchAll(/^import (\w+) from '~\/(views\/[^']+\.astro)'/gm)].map((m) => [
      m[1],
      `apps/site/src/${m[2]}`,
    ]),
  )
  const out = new Map<string, string>()
  for (const [, view, component] of text.matchAll(/page\.view === '(\w+)' && <(\w+)/g)) {
    // Two components for one view would leave one of them out of the view's code.
    if (out.has(view)) throw new Error(`The router renders view '${view}' twice`)
    const file = imports.get(component)
    if (file) out.set(view, file)
  }
  return out
}

// The digest of the code each view's pages are made with, for the views the graph knows.
function codeDigests(graph: Record<string, string[]>): Map<string, string> {
  const contents = new Map<string, string>()
  const digestOf = (file: string) => {
    let known = contents.get(file)
    if (known === undefined) {
      const path = join(repoRoot, file)
      known = existsSync(path) ? sha(readFileSync(path, 'binary')) : 'missing'
      contents.set(file, known)
    }
    return known
  }
  // Node's own Intl data (country names, dates) prints into pages too. The plan and the churches'
  // file are paths, what they hold is digested on its own; which countries are indexed is the
  // entry's `noindex`.
  const settings = JSON.stringify([
    process.version,
    ...Object.entries(process.env)
      .filter(
        ([name]) =>
          name.startsWith('EMBER_SITE_') &&
          !['EMBER_SITE_PLAN', 'EMBER_SITE_CHURCHES_FILE', 'EMBER_SITE_INDEXED_CHURCHES'].includes(
            name,
          ),
      )
      .sort(),
  ])
  const out = new Map<string, string>()
  for (const [view, file] of viewFiles()) {
    if (!graph[file]?.length) continue
    const reached = new Set<string>()
    const queue = [file]
    while (queue.length) {
      const next = queue.pop() as string
      if (reached.has(next) || fixedNames.has(next)) continue
      reached.add(next)
      queue.push(...(graph[next] ?? []))
    }
    const files = [...new Set([...reached, ...shared])].sort()
    out.set(view, sha(settings, ...files.map((f) => `${f}:${digestOf(f)}`)))
  }
  return out
}

type Plan = {
  books: Record<string, string>
  liturgyInputs: string
  stateFile: string
  keptPagesFile: string
  digestsFile: string
  graphFile: string
}

const liturgyViews = ['mass', 'latinMass', 'office', 'calendarMonth', 'calendarDay']
// The views whose pages may be left as published, each with what it shows besides its code.
const keptViews = new Set([...liturgyViews, 'chapter', 'church', 'place'])

async function dataDigests(plan: Plan): Promise<(page: Page) => Promise<string | undefined>> {
  const churchDigests = new Map(
    (await directory()).flatMap((country) =>
      country.churches.map((c) => [c.id, sha(JSON.stringify(c))]),
    ),
  )
  const liturgy = sha(plan.liturgyInputs, isoDate(today))
  return async (page) => {
    if (page.view === 'chapter') return plan.books[page.id]
    if (liturgyViews.includes(page.view)) return liturgy
    if (page.view === 'church') {
      const church = await churchById(page.id)
      if (!church) return undefined
      // The page shows the church and its surroundings and nothing else (`surroundingsOf`).
      const { nearby, ...places } = await surroundingsOf(church)
      return sha(
        churchDigests.get(church.id) as string,
        JSON.stringify(places),
        ...nearby.map((n) => `${churchDigests.get(n.church.id)}:${n.km}`),
      )
    }
    if (page.view === 'place') {
      const { country, region, city, area } = await placeBySlugs(page)
      const place = area ?? city ?? region ?? country
      return place && sha(...place.churches.map((c) => churchDigests.get(c.id) as string))
    }
    return undefined
  }
}

// EMBER_SITE_PLAN (written by scripts/plan-build.mjs) names the state of the published build, which
// holds each page's digest; the pages whose digest is unchanged are left as published (see above).
export async function pagesToRender(): Promise<PageEntry[]> {
  const all = await listPages()
  const planFile = process.env.EMBER_SITE_PLAN
  if (!planFile) return all
  const started = Date.now()
  const plan = JSON.parse(readFileSync(planFile, 'utf-8')) as Plan
  if (!existsSync(plan.graphFile)) {
    throw new Error(`The build recorded no module graph at ${plan.graphFile}`)
  }
  const code = codeDigests(JSON.parse(readFileSync(plan.graphFile, 'utf-8')))
  // A view meant to be kept whose code went unread would be rendered every time, unseen.
  const unread = [...keptViews].filter((view) => !code.has(view))
  if (unread.length) throw new Error(`No code digest for the views ${unread.join(', ')}`)
  const published: Record<string, string> = existsSync(plan.stateFile)
    ? (JSON.parse(readFileSync(plan.stateFile, 'utf-8')).pages ?? {})
    : {}
  const dataOf = await dataDigests(plan)
  const digests: Record<string, string> = {}
  const render: PageEntry[] = []
  const kept: string[] = []
  for (const entry of all) {
    const data = keptViews.has(entry.page.view) ? await dataOf(entry.page) : undefined
    if (!data) {
      render.push(entry)
      continue
    }
    const digest = sha(code.get(entry.page.view) as string, data, JSON.stringify(entry))
    digests[entry.path] = digest
    if (published[entry.path] === digest) kept.push(entry.path)
    else render.push(entry)
  }
  console.log(
    `[plan] ${render.length} pages to render, ${kept.length} left as published (${Math.round((Date.now() - started) / 1000)}s to compare)`,
  )
  mkdirSync(dirname(plan.keptPagesFile), { recursive: true })
  writeFileSync(plan.digestsFile, JSON.stringify(digests))
  writeFileSync(
    plan.keptPagesFile,
    kept.map((path) => `${path.replace(/^\/|\/$/g, '')}/index.html\n`).join(''),
  )
  return render
}
