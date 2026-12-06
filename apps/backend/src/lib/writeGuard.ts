import { createMiddleware } from 'hono/factory'
import type { Env } from '../app'
import { computeFingerprint } from './fingerprint'
import { partnerOf } from './partners'

export type WriteVariables = { fingerprint: string; partner?: string }

// Shared gate for every public write: derive the fingerprint (request IP + optional `X-Client-Id`
// header) and enforce the Workers Rate Limit before the handler runs. Handlers read the fingerprint
// via `c.get('fingerprint')` — no per-route preamble.
//
// A partner's writes come from its servers, so its token stands in for the IP: each of its users
// (by `X-Client-Id`) is a client of its own, and the handler reads who sent it from `partner`.
export const writeGuard = createMiddleware<{ Bindings: Env; Variables: WriteVariables }>(
  async (c, next) => {
    const partner = await partnerOf(c.env, c.req.header('Authorization'))
    if (partner === null) return c.json({ error: 'invalid_token' }, 401)
    const fingerprint = await computeFingerprint(
      partner ? `partner:${partner}` : c.req.header('CF-Connecting-IP'),
      c.req.header('X-Client-Id'),
    )
    const { success } = await c.env.WRITE_LIMITER.limit({ key: fingerprint })
    if (!success) return c.json({ error: 'rate_limited' }, 429)
    c.set('fingerprint', fingerprint)
    if (partner) c.set('partner', partner)
    await next()
  },
)
