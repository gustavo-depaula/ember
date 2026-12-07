import {
  churchesQuerySchema,
  churchIndexQuerySchema,
  nearQuerySchema,
  tileParamSchema,
  tileQuerySchema,
  verificationsQuerySchema,
  withUrl,
} from '@ember/api'
import { zValidator } from '@hono/zod-validator'
import { Hono } from 'hono'
import type { Env } from '../../app'
import { createDb } from '../../db'
import { churchIndexPage, verificationsForChurch } from './queries'
import {
  churchDetail,
  churchIndexChanges,
  churchIndexDetails,
  nearbyChurches,
  searchChurches,
  tile,
  viewport,
} from './service'

// Public read routes (cacheable; pure geo — no server-side time computation). `GET /` answers a
// name search (`q`) with `{ churches }`, or a map viewport (`bbox`) with `{ churches, clusters }`. '/near' is registered
// before '/:id' so it isn't swallowed as an id, and so is '/index' (the whole catalogue, a page at a
// time, for sitemaps and the static site). Every church a read returns carries `url`, its page on
// the website, for other directories to credit Ember with.
export const churchesRouter = new Hono<{ Bindings: Env }>()
  .get('/near', zValidator('query', nearQuerySchema), async (c) => {
    const db = createDb(c.env.DB)
    const churches = await nearbyChurches(db, c.req.valid('query'))
    return c.json({ churches: churches.map(withUrl) })
  })
  .get('/index', zValidator('query', churchIndexQuerySchema), async (c) => {
    const db = createDb(c.env.DB)
    const { after, scheduled, country, limit, full, changedSince } = c.req.valid('query')
    const countries = country?.toUpperCase().split(',')
    const page = { after, scheduled: scheduled === '1', countries, limit }
    // Taken before reading: a change made while the walk runs is stamped later, so the next walk
    // from this `asOf` finds it.
    const asOf = new Date().toISOString()
    if (changedSince) {
      const since = new Date(changedSince).toISOString()
      const changes = await churchIndexChanges(db, { ...page, since, full: full === '1' })
      return c.json({ ...changes, churches: changes.churches.map(withUrl), asOf })
    }
    const churches = full ? await churchIndexDetails(db, page) : await churchIndexPage(db, page)
    // A full page may have more behind it; a short one is the end.
    const next = churches.length === limit ? churches[churches.length - 1].id : undefined
    return c.json({ churches: churches.map(withUrl), next, asOf })
  })
  .get('/', zValidator('query', churchesQuerySchema), async (c) => {
    const db = createDb(c.env.DB)
    const { q, bbox, near, ...rest } = c.req.valid('query')
    // The validator guarantees one of the two.
    if (q !== undefined) {
      return c.json({ churches: (await searchChurches(db, { q, near, ...rest })).map(withUrl) })
    }
    const area = await viewport(db, { bbox: bbox as NonNullable<typeof bbox>, ...rest })
    return c.json({ ...area, churches: area.churches.map(withUrl) })
  })
  // A tile's address is all it depends on, and church data changes by the day: an hour fresh, then
  // served as it is for a day more while a new copy is fetched.
  .get(
    '/tiles/:cell',
    zValidator('param', tileParamSchema),
    zValidator('query', tileQuerySchema),
    async (c) => {
      const db = createDb(c.env.DB)
      c.header('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400')
      const found = await tile(db, c.req.valid('param').cell, c.req.valid('query').kind)
      return c.json('churches' in found ? { churches: found.churches.map(withUrl) } : found)
    },
  )
  .get('/:id/verifications', zValidator('query', verificationsQuerySchema), async (c) => {
    const db = createDb(c.env.DB)
    const verifications = await verificationsForChurch(db, c.req.param('id'), c.req.valid('query'))
    return c.json({ verifications })
  })
  .get('/:id', async (c) => {
    const db = createDb(c.env.DB)
    const detail = await churchDetail(db, c.req.param('id'))
    if (!detail) return c.json({ error: 'not_found' }, 404)
    // The page says when the times were last confirmed: a visitor who just confirmed them and opens
    // the church again must not read a copy from before. The app keeps it in memory meanwhile.
    c.header('Cache-Control', 'no-cache')
    return c.json(withUrl(detail))
  })
