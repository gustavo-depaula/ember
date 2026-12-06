import { Hono } from 'hono'
import type { Env } from '../../app'
import { tokenHash } from '../../lib/partners'

// The one-time link the Partners desk can hand a partner instead of the token itself
// (apps/admin worker/partners.ts). The desk is behind Cloudflare Access, so the link opens here.
//
// Opening the link only offers the token: a chat app or mail scanner fetching it for a preview
// must not spend it. Pressing the button (a POST) erases the token and shows it to that request
// alone. A page for people, not part of the API reference.

const page = (body: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Ember · partner token</title>
<style>body{font:17px/1.5 Georgia,serif;color:#2c2418;background:#faf6ef;max-width:620px;margin:10vh auto;padding:0 20px}
h1{font-size:22px;font-weight:normal}p.pt{color:#6b5d4f}code{display:block;padding:12px;background:#efe7da;border-radius:6px;word-break:break-all;font-size:15px;user-select:all}
button{font:inherit;padding:8px 18px;border:0;border-radius:6px;background:#6b1d2a;color:#fff;cursor:pointer}</style></head>
<body>${body}</body></html>`

const both = (en: string, pt: string) => `<p>${en}</p><p class="pt">${pt}</p>`

const html = (body: string, status: 200 | 404 | 410 = 200) =>
  new Response(page(body), {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
    },
  })

const gone = () =>
  html(
    `<h1>Ember</h1>${both(
      'This link has been used or has expired. Ask Ember for a new one.',
      'Este link já foi usado ou expirou. Peça um novo ao Ember.',
    )}`,
    410,
  )

export const partnersRouter = new Hono<{ Bindings: Env }>()
  .get('/token/:secret', async (c) => {
    const row = await c.env.DB.prepare(
      `SELECT partner FROM partner_token WHERE link_hash = ? AND link_token IS NOT NULL
         AND link_expires_at > ? AND revoked_at IS NULL`,
    )
      .bind(await tokenHash(c.req.param('secret')), new Date().toISOString())
      .first<{ partner: string }>()
    if (!row) return gone()
    return html(
      `<h1>Ember · ${row.partner}</h1>${both(
        'Your token for sending suggestions to the Ember Mass-times API. It is shown once: keep it somewhere safe before you leave the page.',
        'O seu token para enviar sugestões à API de horários de Missa do Ember. Ele aparece uma só vez: guarde-o num lugar seguro antes de sair da página.',
      )}<form method="post"><button type="submit">Show the token · Mostrar o token</button></form>`,
    )
  })
  .post('/token/:secret', async (c) => {
    const now = new Date().toISOString()
    const row = await c.env.DB.prepare(
      `SELECT id, partner, link_token AS token FROM partner_token WHERE link_hash = ?
         AND link_token IS NOT NULL AND link_expires_at > ? AND revoked_at IS NULL`,
    )
      .bind(await tokenHash(c.req.param('secret')), now)
      .first<{ id: string; partner: string; token: string }>()
    if (!row) return gone()
    // Only the request whose update erased the token may show it: of two presses at once, one.
    const claimed = await c.env.DB.prepare(
      'UPDATE partner_token SET link_token = NULL, link_opened_at = ? WHERE id = ? AND link_token IS NOT NULL',
    )
      .bind(now, row.id)
      .run()
    if (claimed.meta.changes !== 1) return gone()
    return html(
      `<h1>Ember · ${row.partner}</h1><code>${row.token}</code>${both(
        'Send it with each suggestion as <b>Authorization: Bearer …</b>. This page will not show it again; if it is lost, ask Ember for a new one.',
        'Envie-o com cada sugestão como <b>Authorization: Bearer …</b>. Esta página não o mostrará de novo; se ele se perder, peça um novo ao Ember.',
      )}`,
    )
  })
