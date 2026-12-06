import type { Env } from '../app'

// Directories that send us suggestions on their users' behalf, or ones they checked with the
// parish themselves, each with a token of its own, issued and revoked on the admin panel's Partners
// desk. `partner_token` keeps only the SHA-256 of each: the token lives with the partner alone.

export async function tokenHash(token: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** The partner a bearer token belongs to: `undefined` without one, `null` for one nobody holds. */
export async function partnerOf(
  env: Env,
  authorization: string | undefined,
): Promise<string | null | undefined> {
  if (!authorization) return undefined
  const token = /^Bearer\s+(\S+)$/i.exec(authorization)?.[1]
  if (!token) return null
  const row = await env.DB.prepare(
    'SELECT partner FROM partner_token WHERE hash = ? AND revoked_at IS NULL',
  )
    .bind(await tokenHash(token))
    .first<{ partner: string }>()
  return row?.partner ?? null
}
