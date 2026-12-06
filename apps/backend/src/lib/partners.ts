import type { Env } from '../app'

// Directories that send us suggestions on their users' behalf, or ones they checked with the
// parish themselves, each with a token of its own. `PARTNER_TOKENS` (wrangler.jsonc) holds only
// the SHA-256 of each token, by partner, so issuing or revoking one is a reviewed commit and the
// tokens themselves live with the partners alone. scripts/partner-token.ts makes one.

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
  const hash = await tokenHash(token)
  const partner = Object.entries(env.PARTNER_TOKENS ?? {}).find(([, hashes]) =>
    hashes.includes(hash),
  )
  return partner?.[0] ?? null
}
