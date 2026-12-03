// When each page's own content last changed, for the sitemap's <lastmod>. Google reads the
// date only from a sitemap whose dates prove accurate, so a page whose content has no single
// source (the dated liturgy, the section pages, a saint drawn from several) gets none rather
// than the build's date.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Country } from '~/lib/massTimes/data'
import type { Page } from '~/site/pages'

const git = (args: string[]) =>
  execFileSync('git', args, { encoding: 'utf-8', maxBuffer: 1 << 30 }).trim()

type Dates = { root: string; byPath: Map<string, string> }
let cached: Dates | undefined

// One pass over the history: the last commit date of every file and of every directory above it.
function contentDates(): Dates {
  if (cached) return cached
  // A shallow clone would date everything to its one commit; the deploy unshallows first.
  if (git(['rev-parse', '--is-shallow-repository']) === 'true')
    throw new Error('lastmod: shallow clone; run `git fetch --unshallow --filter=blob:none`')
  const root = git(['rev-parse', '--show-toplevel'])
  const log = execFileSync(
    'git',
    [
      'log',
      '--no-renames',
      '--format=%x00%cs',
      '--name-only',
      '--',
      'content',
      ':!content/do',
      'apps/hearth/index.html',
    ],
    { cwd: root, encoding: 'utf-8', maxBuffer: 1 << 30 },
  )
  const byPath = new Map<string, string>()
  for (const commit of log.split('\0').slice(1)) {
    const [date, ...files] = commit.split('\n')
    for (const file of files) {
      if (!file) continue
      const parts = file.split('/')
      for (let i = parts.length; i > 0; i--) {
        const path = parts.slice(0, i).join('/')
        const known = byPath.get(path)
        if (known && known >= date) break
        byPath.set(path, date)
      }
    }
  }
  cached = { root, byPath }
  return cached
}

let bookDirs: Map<string, string> | undefined

// Books nest at any depth and their id is not their path: book.json says which is which.
function bookDir(id: string): string | undefined {
  if (!bookDirs) {
    const { root } = contentDates()
    bookDirs = new Map()
    for (const file of git(['-C', root, 'ls-files', 'content/books/*/book.json']).split('\n')) {
      const dir = file.slice(0, -'/book.json'.length)
      const meta = JSON.parse(readFileSync(join(root, file), 'utf-8')) as { id?: string }
      bookDirs.set(`book/${meta.id ?? dir.split('/').pop()}`, file)
    }
  }
  return bookDirs.get(id)
}

const bare = (id: string) => id.slice(id.indexOf('/') + 1)

/** The repository files a page's content is read from, when it has a single source. */
function sourceOf(page: Page): string[] {
  switch (page.view) {
    case 'prayer':
      return [`content/practices/${bare(page.id)}`]
    case 'collection':
      return [`content/collections/${bare(page.id)}.json`]
    case 'reading':
      return [`content/chapters/${bare(page.id)}`]
    // The book's page shows its description, languages and contents: book.json.
    case 'book':
      return [bookDir(page.id)].filter((path): path is string => !!path)
    // The Douay-Rheims keeps a book of the Bible in a file.
    case 'bibleBook':
    case 'bibleChapter':
      return [`content/bible/drb/${page.book}.json`]
    case 'chant':
      return [`content/chants/${bare(page.id)}.gabc`, `content/chant-propers/${bare(page.id)}.gabc`]
    case 'plan':
      return [`content/plan-of-life-templates/${bare(page.id)}.json`]
    default:
      return []
  }
}

/** The date a corpus page's content last changed, from the commits that touched its source. */
export function contentModified(page: Page): string | undefined {
  const { byPath } = contentDates()
  const dates = sourceOf(page).flatMap((path) => byPath.get(path) ?? [])
  return dates.sort().at(-1)
}

/** The page that presents the app, published from apps/hearth beside the website. */
export function landingModified(): string | undefined {
  return contentDates().byPath.get('apps/hearth/index.html')
}

const placeKey = (parts: (string | undefined)[]) => parts.filter(Boolean).join('/')

/**
 * A church's page changes when its record is edited or checked again; a place's, when one of
 * its churches does. A church added to a place carries its own dates, so the place moves too.
 */
export function churchDates(countries: Country[]): {
  church: Map<string, string>
  place: Map<string, string>
} {
  const church = new Map<string, string>()
  const place = new Map<string, string>()
  const latest = (dates: (string | undefined)[]) =>
    dates
      .flatMap((date) => (date ? [date.slice(0, 10)] : []))
      .sort()
      .at(-1)
  for (const country of countries) {
    for (const c of country.churches) {
      const date = latest([c.lastVerifiedAt ?? undefined, c.updatedAt ?? undefined])
      if (date) church.set(c.id, date)
    }
    const setPlace = (key: string, churches: { id: string }[]) => {
      const date = latest(churches.map((c) => church.get(c.id)))
      if (date) place.set(key, date)
    }
    setPlace(placeKey([country.code]), country.churches)
    for (const region of country.regions) {
      setPlace(placeKey([country.code, region.slug]), region.churches)
      for (const city of region.cities) {
        setPlace(placeKey([country.code, region.slug, city.slug]), city.churches)
        for (const area of city.neighbourhoods)
          setPlace(placeKey([country.code, region.slug, city.slug, area.slug]), area.churches)
      }
    }
  }
  return { church, place }
}

export function placeDateKey(page: Extract<Page, { view: 'place' }>): string {
  return placeKey([page.country, page.region, page.city, page.neighbourhood])
}
