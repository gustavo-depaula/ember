import { env } from 'cloudflare:test'
import { beforeEach, describe, expect, it } from 'vitest'
import app from '../src/app'
import { tokenHash } from '../src/lib/partners'
import { resetTables } from './helpers'

const secret = 'link-secret'
const token = 'ember_the-token'

async function issueLink(expires: string) {
  await env.DB.prepare(
    `INSERT INTO partner_token (id, partner, hash, created_at, link_hash, link_token, link_expires_at)
     VALUES ('t1', 'missas-app', ?, '2026-12-06', ?, ?, ?)`,
  )
    .bind(await tokenHash(token), await tokenHash(secret), token, expires)
    .run()
}

const open = (method: 'GET' | 'POST', path = `/partners/token/${secret}`) =>
  app.request(path, { method }, env)

beforeEach(() => resetTables('partner_token'))

describe('a one-time token link', () => {
  it('offers the token without spending it, shows it once on request, then holds nothing', async () => {
    await issueLink('2099-01-01T00:00:00.000Z')

    // A preview fetch (a GET) must leave the token waiting.
    for (const _ of [1, 2]) {
      const offered = await open('GET')
      expect(offered.status).toBe(200)
      expect(await offered.text()).not.toContain(token)
    }

    const shown = await open('POST')
    expect(shown.status).toBe(200)
    expect(shown.headers.get('Cache-Control')).toBe('no-store')
    expect(await shown.text()).toContain(token)

    const again = await open('POST')
    expect(again.status).toBe(410)
    expect(await again.text()).not.toContain(token)
    const row = await env.DB.prepare('SELECT link_token, link_opened_at FROM partner_token').first()
    expect(row?.link_token).toBeNull()
    expect(row?.link_opened_at).not.toBeNull()

    // The token itself still works.
    const sent = await app.request(
      '/churches/any/corrections',
      {
        method: 'POST',
        body: JSON.stringify({ kind: 'note', comment: 'x' }),
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      },
      env,
    )
    expect(sent.status).toBe(201)
  })

  it('shows nothing for a link that expired, or that nobody issued', async () => {
    await issueLink('2000-01-01T00:00:00.000Z')
    expect((await open('POST')).status).toBe(410)
    expect((await open('GET', '/partners/token/nope')).status).toBe(410)
  })
})
