// Tells the search engines that take IndexNow (Bing, Yandex, Seznam, Naver, …) which pages a
// deploy changed, so they need not wait for a crawl.
//   node scripts/indexnow.mjs <site dir> <changed.txt>
// <changed.txt> is r2-sync.py's --changed list: `+ path` uploaded, `- path` deleted. Sent are the
// changed pages the sitemaps offer, and the pages deleted outright; a book chapter, which the
// sitemaps leave out, is not. The host is the built site's own, as robots.txt names it.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Proves the submissions are ours: published at /<key>.txt (src/pages/[indexNowKey].txt.ts).
 * Not a secret: anyone may read it there.
 */
export const indexNowKey = 'e463fac5449c120de15cc2c81ef322b9'

const batchSize = 10_000

const pageUrl = (origin, path) =>
  path === 'index.html' ? `${origin}/` : `${origin}/${path.replace(/index\.html$/, '')}`

function main([siteDir, changedFile]) {
  const robots = readFileSync(join(siteDir, 'robots.txt'), 'utf-8')
  const sitemapLine = robots.match(/^Sitemap: (\S+)$/m)
  if (!sitemapLine) throw new Error('indexnow: robots.txt names no sitemap')
  const origin = new URL(sitemapLine[1]).origin
  const offered = new Set(
    readdirSync(join(siteDir, 'sitemaps')).flatMap((file) =>
      [...readFileSync(join(siteDir, 'sitemaps', file), 'utf-8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
        (m) => m[1],
      ),
    ),
  )
  const urls = readFileSync(changedFile, 'utf-8')
    .split('\n')
    .flatMap((line) => {
      const [mark, path] = [line.slice(0, 1), line.slice(2)]
      if (!path.endsWith('index.html')) return []
      const url = pageUrl(origin, path)
      return mark === '-' || offered.has(url) ? [url] : []
    })
  console.log(`[indexnow] ${urls.length} changed pages`)
  return submit(origin, urls)
}

async function submit(origin, urls) {
  for (let i = 0; i < urls.length; i += batchSize) {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(origin).host,
        key: indexNowKey,
        keyLocation: `${origin}/${indexNowKey}.txt`,
        urlList: urls.slice(i, i + batchSize),
      }),
    })
    // 200 and 202 both mean received; anything else is the key or the list refused.
    if (!res.ok) throw new Error(`indexnow: HTTP ${res.status} ${await res.text()}`)
    console.log(`[indexnow] sent ${Math.min(i + batchSize, urls.length)}/${urls.length}`)
  }
}

if (process.argv[1]?.endsWith('indexnow.mjs')) await main(process.argv.slice(2))
