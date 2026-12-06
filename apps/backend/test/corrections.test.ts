import { env } from 'cloudflare:test'
import { beforeEach, describe, expect, it } from 'vitest'
import app from '../src/app'
import { tokenHash } from '../src/lib/partners'
import { resetTables } from './helpers'

const churchId = 'st-mary-a'

async function reset() {
  await resetTables('verification_event', 'correction', 'attachment', 'church')
  await env.DB.prepare(
    'INSERT INTO church (id, name, lat, lng, geohash, timezone) VALUES (?, ?, ?, ?, ?, ?)',
  )
    .bind(churchId, 'Saint Mary', 40, -74, 'dr5regw3p', 'America/New_York')
    .run()
}

beforeEach(reset)

const postJson = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  app.request(
    path,
    {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', ...headers },
    },
    env,
  )

describe('POST /churches/:id/verify', () => {
  it('records a verification, then dedupes a repeat from the same fingerprint', async () => {
    const first = await postJson(`/churches/${churchId}/verify`, {})
    expect(first.status).toBe(200)
    expect(await first.json()).toEqual({ deduped: false })

    const second = await postJson(`/churches/${churchId}/verify`, {})
    expect(await second.json()).toEqual({ deduped: true })

    // a different client id is a different fingerprint → not deduped
    const other = await postJson(
      `/churches/${churchId}/verify`,
      {},
      { 'X-Client-Id': 'someone-else' },
    )
    expect(await other.json()).toEqual({ deduped: false })

    const { count } = await env.DB.prepare(
      'SELECT COUNT(*) AS count FROM verification_event WHERE church_id = ?',
    )
      .bind(churchId)
      .first<{ count: number }>()
    expect(count).toBe(2)
  })
})

describe('POST /churches/:id/corrections', () => {
  it('accepts a valid note and stores a pending row with the JSON payload', async () => {
    const res = await postJson(`/churches/${churchId}/corrections`, {
      kind: 'note',
      comment: 'Sunday Mass moved to 10:00',
    })
    expect(res.status).toBe(201)
    const { id } = (await res.json()) as { id: string }
    expect(id).toBeTruthy()

    const row = await env.DB.prepare('SELECT kind, status, payload FROM correction WHERE id = ?')
      .bind(id)
      .first<{ kind: string; status: string; payload: string }>()
    expect(row?.kind).toBe('note')
    expect(row?.status).toBe('pending')
    expect(JSON.parse(row?.payload ?? '{}')).toMatchObject({
      comment: 'Sunday Mass moved to 10:00',
    })
  })

  it('accepts a structured edit_service correction', async () => {
    const res = await postJson(`/churches/${churchId}/corrections`, {
      kind: 'edit_service',
      serviceId: 'svc-1',
      changes: { startTime: '10:00' },
    })
    expect(res.status).toBe(201)
    const row = await env.DB.prepare('SELECT service_id FROM correction WHERE church_id = ?')
      .bind(churchId)
      .first<{ service_id: string }>()
    expect(row?.service_id).toBe('svc-1')
  })

  it('keeps where the sender wants to hear back, and refuses an address that is none', async () => {
    const contact = { email: 'ana@example.com', language: 'pt' }
    const res = await postJson(`/churches/${churchId}/corrections`, {
      kind: 'note',
      comment: 'Sem Missa às 7h',
      contact,
    })
    const { id } = (await res.json()) as { id: string }
    const row = await env.DB.prepare('SELECT payload FROM correction WHERE id = ?')
      .bind(id)
      .first<{ payload: string }>()
    expect(JSON.parse(row?.payload ?? '{}').contact).toEqual(contact)

    const bad = await postJson(`/churches/${churchId}/corrections`, {
      kind: 'note',
      comment: 'x',
      contact: { email: 'not an address', language: 'pt' },
    })
    expect(bad.status).toBe(400)
  })

  it('rejects a malformed payload (Zod 400)', async () => {
    const res = await postJson(`/churches/${churchId}/corrections`, { kind: 'note' }) // missing required comment
    expect(res.status).toBe(400)
  })
})

describe('POST /churches/:id/corrections/attachments', () => {
  it('stores the body as base64 in D1 and returns its id as the key', async () => {
    const res = await app.request(
      `/churches/${churchId}/corrections/attachments`,
      { method: 'POST', body: 'fake-bulletin-bytes', headers: { 'Content-Type': 'image/jpeg' } },
      env,
    )
    expect(res.status).toBe(201)
    const { key } = (await res.json()) as { key: string }

    const row = await env.DB.prepare(
      'SELECT church_id, content_type, data FROM attachment WHERE id = ?',
    )
      .bind(key)
      .first<{ church_id: string; content_type: string; data: string }>()
    expect(row?.church_id).toBe(churchId)
    expect(row?.content_type).toBe('image/jpeg')
    expect(atob(row?.data ?? '')).toBe('fake-bulletin-bytes')
  })

  it('rejects an empty body', async () => {
    const res = await app.request(
      `/churches/${churchId}/corrections/attachments`,
      { method: 'POST', body: '', headers: { 'Content-Type': 'image/jpeg' } },
      env,
    )
    expect(res.status).toBe(400)
  })
})

describe('GET /corrections', () => {
  it("tells a sender how their corrections were settled, and nothing of anyone else's", async () => {
    const send = async () =>
      (
        (await (
          await postJson(`/churches/${churchId}/corrections`, { kind: 'note', comment: 'x' })
        ).json()) as { id: string }
      ).id
    const [mine, settled, others] = [await send(), await send(), await send()]
    await env.DB.prepare(
      "UPDATE correction SET status = 'accepted', reviewed_at = '2026-12-01T10:00:00.000Z' WHERE id = ?",
    )
      .bind(settled)
      .run()

    const res = await app.request(`/corrections?ids=${mine},${settled},unknown`, {}, env)
    expect(res.status).toBe(200)
    expect(res.headers.get('Cache-Control')).toBe('no-store')
    const { corrections } = (await res.json()) as {
      corrections: Array<{ id: string; status: string; reviewedAt?: string }>
    }
    expect(corrections.sort((a, b) => a.id.localeCompare(b.id))).toEqual(
      [
        { id: mine, churchId, status: 'pending' },
        { id: settled, churchId, status: 'accepted', reviewedAt: '2026-12-01T10:00:00.000Z' },
      ].sort((a, b) => a.id.localeCompare(b.id)),
    )
    expect(corrections.some((c) => c.id === others)).toBe(false)
  })

  it('asks for at least one id', async () => {
    expect((await app.request('/corrections?ids=', {}, env)).status).toBe(400)
  })
})

describe('POST /churches/:id/corrections from a partner', () => {
  const token = 'ember_test-partner-token'
  beforeEach(async () => {
    await resetTables('partner_token')
    await env.DB.prepare(
      "INSERT INTO partner_token (id, partner, hash, created_at) VALUES ('t1', 'missas-app', ?, '2026-12-06')",
    )
      .bind(await tokenHash(token))
      .run()
  })
  const post = async (body: unknown, headers: Record<string, string>) =>
    app.request(
      `/churches/${churchId}/corrections`,
      {
        method: 'POST',
        body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json', ...headers },
      },
      env,
    )
  const stored = (id: string) =>
    env.DB.prepare('SELECT payload FROM correction WHERE id = ?')
      .bind(id)
      .first<{ payload: string }>()
      .then((row) => JSON.parse(row?.payload ?? '{}'))

  it('keeps who sent it and that they verified it with the parish', async () => {
    const res = await post(
      {
        kind: 'note',
        comment: 'Sunday Mass now 10:00',
        verification: 'verified',
        evidence: 'Phoned the parish office on 1 Dec',
        reference: 'report-881',
      },
      { Authorization: `Bearer ${token}` },
    )
    expect(res.status).toBe(201)
    const { id } = (await res.json()) as { id: string }
    expect(await stored(id)).toMatchObject({
      partner: 'missas-app',
      verification: 'verified',
      evidence: 'Phoned the parish office on 1 Dec',
      reference: 'report-881',
    })
  })

  it('takes a partner suggestion without a word on it as its users’ report', async () => {
    const res = await post(
      { kind: 'note', comment: 'Closed' },
      { Authorization: `Bearer ${token}` },
    )
    const { id } = (await res.json()) as { id: string }
    expect(await stored(id)).toMatchObject({ partner: 'missas-app', verification: 'crowd' })
  })

  it('refuses a token nobody holds or one revoked, and a claim of verification without one', async () => {
    const wrong = await post({ kind: 'note', comment: 'x' }, { Authorization: 'Bearer nope' })
    expect(wrong.status).toBe(401)
    expect(await wrong.json()).toEqual({ error: 'invalid_token' })

    await env.DB.prepare("UPDATE partner_token SET revoked_at = '2026-12-07'").run()
    const revoked = await post({ kind: 'note', comment: 'x' }, { Authorization: `Bearer ${token}` })
    expect(revoked.status).toBe(401)

    const anonymous = await post({ kind: 'note', comment: 'x', verification: 'verified' }, {})
    expect(anonymous.status).toBe(401)
    expect(await anonymous.json()).toEqual({ error: 'token_required' })
  })
})
