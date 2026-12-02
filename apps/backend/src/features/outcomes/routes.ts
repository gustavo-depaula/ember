import { correction, correctionsQuerySchema } from '@ember/api'
import { zValidator } from '@hono/zod-validator'
import { inArray } from 'drizzle-orm'
import { Hono } from 'hono'
import type { Env } from '../../app'
import { createDb } from '../../db'

// How corrections were settled, looked up by the ids their senders were given: the app asks after
// its own so it can thank the person. A read, so it sits outside the write guard. No cache: the
// answer changes the moment the desk applies a resolution.
export const outcomesRouter = new Hono<{ Bindings: Env }>().get(
  '/',
  zValidator('query', correctionsQuerySchema),
  async (c) => {
    const { ids } = c.req.valid('query')
    const rows = await createDb(c.env.DB)
      .select({
        id: correction.id,
        churchId: correction.churchId,
        status: correction.status,
        reviewedAt: correction.reviewedAt,
      })
      .from(correction)
      .where(inArray(correction.id, ids))
    c.header('Cache-Control', 'no-store')
    return c.json({
      corrections: rows.map((row) => ({ ...row, reviewedAt: row.reviewedAt ?? undefined })),
    })
  },
)
