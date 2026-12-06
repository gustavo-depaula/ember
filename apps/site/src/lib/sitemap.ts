import { churchDates, contentModified, placeDateKey } from '~/lib/lastmod'
import { directory } from '~/lib/massTimes/data'
import { listPages, type PageEntry } from '~/site/pages'

/** A sitemap may hold 50,000 URLs; these stay well under, grouped so each file is one kind of page. */
const groups: Record<string, (entry: PageEntry) => boolean> = {
  pages: (e) =>
    !['bibleChapter', 'calendarDay', 'mass', 'latinMass', 'office', 'church', 'place'].includes(
      e.page.view,
    ),
  bible: (e) => e.page.view === 'bibleChapter',
  liturgy: (e) => ['calendarDay', 'mass', 'latinMass', 'office'].includes(e.page.view),
  churches: (e) => e.page.view === 'church' || e.page.view === 'place',
}

// Client-rendered shells have nothing for a crawler to read. Book chapters, some 90,000
// pages, stay readable and linked from their book's page, which is listed, but are not
// offered: a young site is judged by what it has indexed, and Google's advice for text at
// that scale is to keep it out of Search rather than delete it.
const unlisted = new Set(['search', 'churchShell', 'connect', 'chapter'])

export type SitemapEntry = PageEntry & { lastmod?: string }
export type SitemapFile = { name: string; entries: SitemapEntry[] }

export async function sitemapFiles(): Promise<SitemapFile[]> {
  const dates = churchDates(await directory())
  // A page that only mirrors another locale's content is left to that locale.
  const indexable = (await listPages())
    .filter((e) => !e.canonical && !e.noindex && !unlisted.has(e.page.view))
    .map((e) => {
      const lastmod = (() => {
        if (e.page.view === 'church') return dates.church.get(e.page.id)
        if (e.page.view === 'place') return dates.place.get(placeDateKey(e.page))
        return contentModified(e.page)
      })()
      return { ...e, lastmod }
    })
  return Object.entries(groups)
    .map(([name, belongs]) => ({ name, entries: indexable.filter(belongs) }))
    .filter((file) => file.entries.length)
}
