import { resolutionSchema } from '@ember/api/src/moderation'
import {
  announcementSchema,
  announcementStatuses,
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncement,
  listAnnouncements,
  pushAnnouncement,
  pushReach,
  setAnnouncementStatus,
  updateAnnouncement,
} from '@ember/relay/src/announcements'
import { ensureSchema } from '@ember/relay/src/schema'
import {
  accountDetail,
  accountsOverview,
  type Db,
  type Done,
  deleteAccount,
  findAccounts,
  purgeAccount,
  removeDevice,
  resolveAccount,
  restoreAccount,
} from '@ember/relay/src/support'
import { Hono } from 'hono'
import { identify } from './access'
import { createDesk, issues, message } from './desk'
import { buildDigest, sendDigest } from './digest'
import type { Env } from './env'
import { createLirio } from './lirio'
import { createPartners } from './partners'
import { type Seen, usageTabs } from './types'
import { loadUsage } from './usage'

// Ember's admin panel. Its first desk is Mass-times moderation, under /api; the page is the static
// build in dist/. Reviews by Claude run in the Reviewer container.
export { ContainerProxy } from '@cloudflare/containers'
export { Reviewer } from './reviewer'

type Body = Record<string, unknown>

const app = new Hono<{ Bindings: Env }>().basePath('/api')

app.onError((error, c) => c.json({ error: message(error) }, 500))

app.use('*', async (c, next) => {
  const who = await identify(c.req.raw, c.env)
  if (typeof who === 'string') return c.json({ error: who }, 403)
  // Access vouches for the person, not for the page that sent the request: a write has to be JSON,
  // which another site cannot send here without a preflight this Worker never answers.
  const write = c.req.method !== 'GET'
  if (write && !c.req.header('Content-Type')?.startsWith('application/json')) {
    return c.json({ error: 'Send JSON.' }, 415)
  }
  await next()
})

// The database behind `wrangler dev` is a local copy; a deployed Worker holds the real one.
const desk = (c: { env: Env; req: { url: string } }) =>
  createDesk(
    c.env,
    ['localhost', '127.0.0.1'].includes(new URL(c.req.url).hostname) ? 'local' : 'remote',
  )

app.get('/desk', async (c) => c.json(await desk(c).load()))
app.post('/refresh', async (c) => c.json(await desk(c).load()))

// Read from D1 alone. The page polls this, and a poll must never reach the reviewer's box: any
// request to it restarts the clock it sleeps by.
app.get('/progress', async (c) => c.json(await desk(c).progress()))

app.get('/photos/:churchId/:key', (c) =>
  desk(c).photoResponse(c.req.param('churchId'), c.req.param('key')),
)

app.post('/cases/:churchId/review', async (c) => {
  const { instruction } = await c.req.json<{ instruction?: string }>()
  await desk(c).review(c.req.param('churchId'), instruction?.trim() || undefined)
  return c.json(await desk(c).progress())
})

app.post('/review-all', async (c) => {
  await desk(c).reviewAll()
  return c.json(await desk(c).progress())
})

app.post('/cases/:churchId/stop', async (c) => {
  await desk(c).stop(c.req.param('churchId'))
  return c.json(await desk(c).progress())
})

app.post('/cases/:churchId/search', async (c) => {
  const { query } = await c.req.json<{ query?: string }>()
  return c.json({ matches: await desk(c).search(c.req.param('churchId'), String(query ?? '')) })
})

app.post('/cases/:churchId/apply', async (c) => {
  const { resolution, seen } = await c.req.json<Body>()
  const parsed = resolutionSchema.safeParse(resolution)
  if (!parsed.success) throw new Error(issues(parsed.error))
  return c.json(await desk(c).apply(c.req.param('churchId'), parsed.data, (seen ?? {}) as Seen))
})

app.post('/history/:id/undo', async (c) => c.json(await desk(c).undo(c.req.param('id'))))

app.post('/history/:id/shared', async (c) => {
  const { shared } = await c.req.json<{ shared?: boolean }>()
  return c.json(await desk(c).markShared(c.req.param('id'), shared === true))
})

// The Lírio desk (worker/lirio.ts). Its writes go through the moderation desk's own apply.
const lirio = (c: { env: Env; req: { url: string } }) => {
  const d = desk(c)
  return createLirio(c.env, d.target, d)
}

app.get('/lirio', async (c) => c.json(await lirio(c).load()))

app.post('/lirio/upload', async (c) => {
  const { churches } = await c.req.json<{ churches?: unknown }>()
  if (!Array.isArray(churches)) throw new Error('Send the churches read from his download.')
  return c.json(await lirio(c).upload(churches))
})

app.post('/lirio/items/:id/match', async (c) => {
  const { churchId } = await c.req.json<{ churchId?: string }>()
  return c.json(await lirio(c).match(c.req.param('id'), churchId || undefined))
})

app.post('/lirio/items/:id/apply', async (c) => {
  const { resolution, seen, churchId } = await c.req.json<Body & { churchId?: string }>()
  const parsed = resolutionSchema.safeParse(resolution)
  if (!parsed.success) throw new Error(issues(parsed.error))
  return c.json(
    await lirio(c).apply(c.req.param('id'), {
      resolution: parsed.data,
      seen: (seen ?? {}) as Seen,
      churchId: churchId || undefined,
    }),
  )
})

// Claude's drafts for his changes, through the same reviewer as the desk's. Like /progress, the
// poll reads D1 alone.
app.get('/lirio/progress', async (c) => c.json(await lirio(c).progress()))

app.post('/lirio/items/:id/review', async (c) => {
  const { instruction } = await c.req.json<{ instruction?: string }>()
  await lirio(c).review(c.req.param('id'), instruction?.trim() || undefined)
  return c.json(await lirio(c).progress())
})

app.post('/lirio/items/:id/stop', async (c) => {
  await lirio(c).stop(c.req.param('id'))
  return c.json(await lirio(c).progress())
})

app.post('/lirio/review-all', async (c) => {
  await lirio(c).reviewAll()
  return c.json(await lirio(c).progress())
})

app.post('/lirio/items/:id/skip', async (c) => c.json(await lirio(c).skip(c.req.param('id'))))

app.post('/thanks/:id/done', async (c) => c.json(await desk(c).thanked(c.req.param('id'))))

// The digest as it would go out this week, to read before it is sent, and a way to send it now.
app.get('/usage/digest', async (c) => c.html((await buildDigest(c.env)).html))
app.post('/usage/digest', async (c) => c.json(await sendDigest(c.env)))

app.get('/usage/:tab', async (c) => {
  const tab = usageTabs.find((t) => t === c.req.param('tab'))
  if (!tab) return c.json({ error: `No usage tab ${c.req.param('tab')}` }, 404)
  const days = Number(c.req.query('days'))
  return c.json(
    await loadUsage({ relay: c.env.RELAY, mass: c.env.DB }, tab, {
      days: [7, 28, 90].includes(days) ? days : 28,
      platform: c.req.query('platform') ?? '',
      language: c.req.query('language') ?? '',
    }),
  )
})

// Accounts, read from the relay's tables (@ember/relay/src/support, which `pnpm accounts` runs too).
// Nothing here can open an account: that takes the offline recovery key, on the command line.
const relayDb = (c: { env: Env }) => c.env.RELAY as unknown as Db
// The relay adds its columns on its first request after a deploy; this desk may be deployed first.
app.use('/accounts/*', async (c, next) => {
  await ensureSchema(c.env.RELAY)
  await next()
})
app.use('/accounts', async (c, next) => {
  await ensureSchema(c.env.RELAY)
  await next()
})
// A one-time link opens on the public API: the local one (`wrangler dev` in apps/backend) beside
// a local desk.
const partners = (c: { env: Env; req: { url: string } }) =>
  createPartners(
    c.env,
    ['localhost', '127.0.0.1'].includes(new URL(c.req.url).hostname)
      ? 'http://localhost:8787'
      : 'https://ember-mass-times.dpgu.workers.dev',
  )

app.get('/partners', async (c) => c.json(await partners(c).load()))
app.post('/partners', async (c) => {
  const { partner, asLink } = await c.req.json<Body>()
  return c.json(await partners(c).issue(String(partner ?? '').trim(), asLink === true))
})
app.post('/partners/:id/revoke', async (c) => c.json(await partners(c).revoke(c.req.param('id'))))

app.get('/accounts/overview', async (c) => c.json(await accountsOverview(relayDb(c))))
app.get('/accounts', async (c) => c.json(await findAccounts(relayDb(c), c.req.query('q') ?? '')))
app.get('/accounts/:id', async (c) => {
  const id = await resolveAccount(relayDb(c), c.req.param('id'))
  const detail = id ? await accountDetail(relayDb(c), id) : undefined
  return detail ? c.json(detail) : c.json({ error: `No account ${c.req.param('id')}` }, 404)
})
// The changes the desk can make, each at the owner's request; every one answers { done, reason? }.
async function act(
  c: { env: Env; req: { param(name: 'id'): string } },
  change: (db: Db, id: string) => Promise<Done>,
) {
  const id = await resolveAccount(relayDb(c), c.req.param('id'))
  return id ? change(relayDb(c), id) : ({ done: false, reason: 'No such account.' } as Done)
}
const answer = (c: { json: (body: Done, status: 200 | 409) => Response }, result: Done) =>
  c.json(result, result.done ? 200 : 409)

app.post('/accounts/:id/restore', async (c) =>
  answer(
    c,
    await act(c, async (db, id) => {
      const result = await restoreAccount(db, id)
      return result.restored ? { done: true } : { done: false, reason: result.reason }
    }),
  ),
)
app.post('/accounts/:id/delete', async (c) => answer(c, await act(c, deleteAccount)))
app.post('/accounts/:id/purge', async (c) => answer(c, await act(c, purgeAccount)))
app.post('/accounts/:id/devices/:device/remove', async (c) =>
  answer(c, await act(c, (db, id) => removeDevice(db, id, c.req.param('device')))),
)

// Announcements, kept in the relay's tables and served from there to the app
// (@ember/relay/src/announcements).
app.use('/announcements', async (c, next) => {
  await ensureSchema(c.env.RELAY)
  await next()
})
app.use('/announcements/*', async (c, next) => {
  await ensureSchema(c.env.RELAY)
  await next()
})

const parseAnnouncement = (body: unknown) => {
  const parsed = announcementSchema.safeParse(body)
  if (!parsed.success) throw new Error(issues(parsed.error))
  return parsed.data
}
const noAnnouncement = (id: string) => ({ error: `No announcement ${id}.` })

app.get('/announcements', async (c) =>
  c.json({ announcements: await listAnnouncements(relayDb(c)) }),
)
app.post('/announcements', async (c) => {
  const announcement = parseAnnouncement(await c.req.json())
  const made = await createAnnouncement(relayDb(c), announcement)
  return made
    ? c.json(made)
    : c.json({ error: `There is already an announcement ${announcement.id}.` }, 409)
})
app.get('/announcements/:id', async (c) => {
  const found = await getAnnouncement(relayDb(c), c.req.param('id'))
  return found ? c.json(found) : c.json(noAnnouncement(c.req.param('id')), 404)
})
// The id is the address's: it never changes once made.
app.post('/announcements/:id', async (c) => {
  const announcement = parseAnnouncement({ ...(await c.req.json<Body>()), id: c.req.param('id') })
  const saved = await updateAnnouncement(relayDb(c), announcement)
  return saved ? c.json(saved) : c.json(noAnnouncement(announcement.id), 404)
})
app.post('/announcements/:id/status', async (c) => {
  const { status } = await c.req.json<Body>()
  const to = announcementStatuses.find((s) => s === status)
  if (!to) return c.json({ error: `A status is one of ${announcementStatuses.join(', ')}.` }, 400)
  const saved = await setAnnouncementStatus(relayDb(c), c.req.param('id'), to)
  return saved ? c.json(saved) : c.json(noAnnouncement(c.req.param('id')), 404)
})
app.post('/announcements/:id/delete', async (c) =>
  (await deleteAnnouncement(relayDb(c), c.req.param('id')))
    ? c.json({ deleted: true })
    : c.json({ error: 'Only a draft can be deleted; end one that has been live.' }, 409),
)
app.get('/announcements/:id/push-reach', async (c) => {
  const found = await getAnnouncement(relayDb(c), c.req.param('id'))
  if (!found) return c.json(noAnnouncement(c.req.param('id')), 404)
  return c.json({ reach: await pushReach(relayDb(c), found) })
})
// A push reaches people's lock screens and cannot be taken back, so it is sent only when the
// request says so in as many words.
app.post('/announcements/:id/push', async (c) => {
  const { title, body, confirm } = await c.req.json<Body>()
  if (confirm !== true) return c.json({ error: 'Confirm the push.' }, 400)
  return c.json(
    await pushAnnouncement(relayDb(c), c.req.param('id'), {
      override: {
        title: typeof title === 'string' ? title : undefined,
        body: typeof body === 'string' ? body : undefined,
      },
      accessToken: c.env.EXPO_ACCESS_TOKEN,
    }),
  )
})

app.all('*', (c) => c.json({ error: `No route for ${c.req.method} ${c.req.path}` }, 404))

export default {
  fetch: app.fetch,
  // Mondays: the week's digest.
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(sendDigest(env))
  },
} satisfies ExportedHandler<Env>
