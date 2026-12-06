import { tokenHash } from '@ember/backend/src/lib/partners'
import { createD1, lit } from './d1'
import type { Env } from './env'
import type { Partners, PartnerToken } from './types'

// The Partners desk: the tokens partner directories send suggestions with (apps/backend
// lib/partners.ts). A token is shown once, when it is issued; the table keeps only its hash, so a
// lost one is revoked and issued again.

export function createPartners(env: Env) {
  const d1 = createD1(env.DB)

  async function load(): Promise<Partners> {
    const [tokens, sent] = await d1.query(
      'SELECT * FROM partner_token ORDER BY revoked_at IS NOT NULL, partner, created_at DESC',
      `SELECT json_extract(payload, '$.partner') AS partner, status,
         json_extract(payload, '$.verification') AS verification, COUNT(*) AS n
       FROM correction WHERE json_extract(payload, '$.partner') IS NOT NULL
       GROUP BY 1, 2, 3`,
    )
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

  // A new token for a partner, returned this once. 32 random bytes, prefixed so it is
  // recognisable where it leaks (a log, a repository).
  async function issue(partner: string): Promise<{ token: string; partners: Partners }> {
    if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(partner)) {
      throw new Error('A partner is a short lower-case name, such as missas-app.')
    }
    const bytes = crypto.getRandomValues(new Uint8Array(32))
    const token = `ember_${btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')}`
    await d1.execute([
      `INSERT INTO partner_token (id, partner, hash, created_at) VALUES (${lit(crypto.randomUUID())}, ${lit(partner)}, ${lit(await tokenHash(token))}, ${lit(new Date().toISOString())})`,
    ])
    return { token, partners: await load() }
  }

  async function revoke(id: string): Promise<Partners> {
    await d1.execute([
      `UPDATE partner_token SET revoked_at = ${lit(new Date().toISOString())} WHERE id = ${lit(id)} AND revoked_at IS NULL`,
    ])
    return load()
  }

  return { load, issue, revoke }
}
