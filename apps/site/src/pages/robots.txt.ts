import type { APIRoute } from 'astro'

// Everyone may crawl. The search engines and the assistants that fetch a page for a person are
// also named, so a host- or CDN-level rule that singles out AI crawlers can be checked against an
// explicit welcome. A named group replaces `*` for that bot, so each repeats the whole rule.
const named = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
]

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      ...named.map((bot) => `User-agent: ${bot}\nAllow: /\n`),
      'User-agent: *\nAllow: /\n',
      `Sitemap: ${new URL('/sitemap-index.xml', site).href}\n`,
    ].join('\n'),
    { headers: { 'content-type': 'text/plain; charset=utf-8' } },
  )
