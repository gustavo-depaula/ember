import { tokenHash } from '@ember/backend/src/lib/partners'
import { createD1, lit } from './d1'
import type { Env } from './env'
import type { Partners, PartnerToken } from './types'

// The Partners desk: the tokens partner directories send suggestions with (apps/backend
// lib/partners.ts). A token is shown once, when it is issued; the table keeps only its hash, so a
// lost one is revoked and issued again. Issued as a link instead, the token waits in the table for
// the partner to open it on the public API (apps/backend features/partners), for a week at most.

const linkDays = 7

// 32 random bytes, URL-safe.
function randomSecret(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function linkOf(row: Record<string, unknown>, now: string): PartnerToken['link'] {
  if (row.link_opened_at) return { state: 'opened', at: row.link_opened_at as string }
  if (!row.link_expires_at) return undefined
  const at = row.link_expires_at as string
  return { state: row.link_token && at > now ? 'waiting' : 'expired', at }
}

// `api`: the public Mass-times API the links open on.
export function createPartners(env: Env, api: string) {
  const d1 = createD1(env.DB)

  async function load(): Promise<Partners> {
    const [tokens, sent] = await d1.query(
      'SELECT * FROM partner_token ORDER BY revoked_at IS NOT NULL, partner, created_at DESC',
      `SELECT json_extract(payload, '$.partner') AS partner, status,
         json_extract(payload, '$.verification') AS verification, COUNT(*) AS n
       FROM correction WHERE json_extract(payload, '$.partner') IS NOT NULL
       GROUP BY 1, 2, 3`,
    )
    const now = new Date().toISOString()
    const count = (partner: unknown, test: (row: Record<string, unknown>) => boolean) =>
      sent
        .filter((row) => row.partner === partner && test(row))
        .reduce((sum, row) => sum + Number(row.n), 0)
    return {
      tokens: tokens.map(
        (row): PartnerToken => ({
          id: row.id as string,
          partner: row.partner as string,
          createdAt: row.created_at as string,
          revokedAt: (row.revoked_at as string | null) ?? undefined,
          link: linkOf(row, now),
        }),
      ),
      sent: Object.fromEntries(
        [...new Set(sent.map((row) => row.partner as string))].map((partner) => [
          partner,
          {
            pending: count(partner, (row) => row.status === 'pending'),
            accepted: count(partner, (row) => row.status === 'accepted'),
            rejected: count(partner, (row) => row.status === 'rejected'),
            verified: count(partner, (row) => row.verification === 'verified'),
          },
        ]),
      ),
    }
  }

  // A new token for a partner, prefixed so it is recognisable where it leaks (a log, a
  // repository). Returned this once, or with `asLink` kept for a one-time link and not shown here.
  async function issue(
    partner: string,
    asLink: boolean,
  ): Promise<{ token?: string; link?: string; partners: Partners }> {
    if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(partner)) {
      throw new Error('A partner is a short lower-case name, such as missas-app.')
    }
    const token = `ember_${randomSecret()}`
    const now = new Date()
    const secret = asLink ? randomSecret() : undefined
    const link = secret
      ? [
          lit(await tokenHash(secret)),
          lit(token),
          lit(new Date(now.getTime() + linkDays * 86_400_000).toISOString()),
        ]
      : ['NULL', 'NULL', 'NULL']
    await d1.execute([
      `INSERT INTO partner_token (id, partner, hash, created_at, link_hash, link_token, link_expires_at)
       VALUES (${lit(crypto.randomUUID())}, ${lit(partner)}, ${lit(await tokenHash(token))}, ${lit(now.toISOString())}, ${link.join(', ')})`,
    ])
    const partners = await load()
    return secret ? { link: `${api}/partners/token/${secret}`, partners } : { token, partners }
  }

  // A revoked token's waiting link dies with it.
  async function revoke(id: string): Promise<Partners> {
    await d1.execute([
      `UPDATE partner_token SET revoked_at = ${lit(new Date().toISOString())}, link_token = NULL
       WHERE id = ${lit(id)} AND revoked_at IS NULL`,
    ])
    return load()
  }

  return { load, issue, revoke }
}
