import { env } from 'cloudflare:test'
import { beforeEach, describe, expect, it } from 'vitest'
import {
  type Announcement,
  createAnnouncement,
  deleteAnnouncement,
  listAnnouncements,
  pushAnnouncement,
  pushReach,
  registerPushToken,
  setAnnouncementStatus,
} from '../src/announcements'
import app from '../src/app'
import { prunePushTokens } from '../src/prune'
import { ensureSchema } from '../src/schema'
import type { Db } from '../src/support'

const db = env.DB as unknown as Db
const day = 86_400_000
const now = Date.UTC(2026, 11, 16, 12)

const novena: Announcement = {
  id: 'christmas-novena-2026',
  placement: 'card',
  priority: 10,
  startsAt: now - day,
  endsAt: now + 8 * day,
  content: {
    'pt-BR': { title: 'Novena de Natal', body: 'Começa hoje.', action: 'Começar' },
    'en-US': { title: 'Christmas novena', body: 'It starts today.' },
  },
  route: '/practices/christmas-novena/program',
  audience: { program: { practice: 'christmas-novena', state: 'not-joined' } },
}

async function live(a: Announcement, at = now) {
  await createAnnouncement(db, a, at)
  await setAnnouncementStatus(db, a.id, 'live', at)
}

function call(path: string, method = 'GET', body?: unknown) {
  return app.request(
    path,
    {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    },
    env,
  )
}

const token = (n: number) => `ExponentPushToken[device-${n}]`

beforeEach(async () => {
  await ensureSchema(env.DB)
  await env.DB.batch([
    env.DB.prepare('DELETE FROM announcements'),
    env.DB.prepare('DELETE FROM push_tokens'),
    env.DB.prepare('DELETE FROM analytics'),
  ])
})

describe('GET /announcements', () => {
  it('serves the live ones inside their window, highest priority then latest first', async () => {
    const real = Date.now()
    await live(
      { ...novena, id: 'low', priority: 1, startsAt: undefined, endsAt: undefined },
      real - 3000,
    )
    await live(
      { ...novena, id: 'high-older', startsAt: real - day, endsAt: real + day },
      real - 2000,
    )
    await live(
      { ...novena, id: 'high-newer', startsAt: undefined, endsAt: real + day },
      real - 1000,
    )
    await live({ ...novena, id: 'not-yet', startsAt: real + day, endsAt: undefined })
    await live({ ...novena, id: 'over', startsAt: undefined, endsAt: real - 1 })
    await createAnnouncement(db, { ...novena, id: 'draft', startsAt: undefined, endsAt: undefined })
    await live({ ...novena, id: 'ended', startsAt: undefined, endsAt: undefined })
    await setAnnouncementStatus(db, 'ended', 'ended')

    const res = await call('/announcements')
    expect(res.status).toBe(200)
    expect(res.headers.get('Cache-Control')).toBe('public, max-age=300')
    const { announcements } = (await res.json()) as { announcements: Announcement[] }
    expect(announcements.map((a) => a.id)).toEqual(['high-newer', 'high-older', 'low'])
    // Absent fields are left out, never null.
    expect(announcements[2]).toEqual({
      id: 'low',
      placement: 'card',
      priority: 1,
      content: novena.content,
      route: novena.route,
      audience: novena.audience,
    })
  })
})

it('keeps a carousel card with its program', async () => {
  const program = {
    practice: 'christmas-novena',
    startsOn: '2026-12-16',
    days: 9,
    nights: { 'pt-BR': ['Santo Irineu · Eis que virá o Rei'] },
  }
  await live({
    ...novena,
    id: 'carousel',
    placement: 'carousel',
    startsAt: undefined,
    endsAt: undefined,
    program,
  })
  const res = await call('/announcements')
  const { announcements } = (await res.json()) as { announcements: Announcement[] }
  expect(announcements.find((a) => a.id === 'carousel')).toMatchObject({
    placement: 'carousel',
    program,
  })
})

describe('push tokens', () => {
  const registration = {
    token: token(1),
    platform: 'ios',
    language: 'pt-BR',
    version: '1.4.0',
    install: 'install-0001',
  }

  it('are registered once, kept current, and forgotten', async () => {
    expect((await call('/push-token', 'PUT', registration)).status).toBe(204)
    await env.DB.prepare('UPDATE push_tokens SET failed_at = 1').run()
    expect(
      (await call('/push-token', 'PUT', { ...registration, language: 'en-US', version: '1.5.0' }))
        .status,
    ).toBe(204)
    const { results } = await env.DB.prepare(
      'SELECT token, language, version, failed_at FROM push_tokens',
    ).all()
    // Registered again, a token that had failed is good again.
    expect(results).toEqual([
      { token: token(1), language: 'en-US', version: '1.5.0', failed_at: null },
    ])

    expect((await call('/push-token', 'DELETE', { token: token(1) })).status).toBe(204)
    expect(await env.DB.prepare('SELECT count(*) AS n FROM push_tokens').first()).toEqual({ n: 0 })
  })

  it('turn away what is not an Expo token', async () => {
    expect((await call('/push-token', 'PUT', { ...registration, token: 'abc' })).status).toBe(400)
  })

  it('that failed over a month ago are pruned', async () => {
    await registerPushToken(db, { ...registration, token: token(1) })
    await registerPushToken(db, { ...registration, token: token(2) })
    await registerPushToken(db, { ...registration, token: token(3) })
    await env.DB.batch([
      env.DB.prepare('UPDATE push_tokens SET failed_at = ? WHERE token = ?').bind(
        now - 31 * day,
        token(1),
      ),
      env.DB.prepare('UPDATE push_tokens SET failed_at = ? WHERE token = ?').bind(
        now - 2 * day,
        token(2),
      ),
    ])
    await prunePushTokens(env.DB, now)
    const { results } = await env.DB.prepare('SELECT token FROM push_tokens ORDER BY token').all()
    expect(results).toEqual([{ token: token(2) }, { token: token(3) }])
  })
})

describe('the desk', () => {
  it('counts the installs that saw, opened and dismissed each', async () => {
    await live(novena)
    const event = (install: string, name: string, id = novena.id) =>
      env.DB.prepare(
        `INSERT INTO analytics (day, install, platform, version, language, name, props)
          VALUES ('2026-12-16', ?, 'ios', '1.4.0', 'pt-BR', ?, ?)`,
      ).bind(install, name, JSON.stringify({ id }))
    await env.DB.batch([
      event('a', 'announcement_shown'),
      event('a', 'announcement_shown'),
      event('b', 'announcement_shown'),
      event('a', 'announcement_opened'),
      event('b', 'announcement_dismissed'),
      event('c', 'announcement_shown', 'another'),
    ])
    const [record] = await listAnnouncements(db)
    expect(record.counts).toEqual({ shown: 2, opened: 1, dismissed: 1 })
    expect(record.status).toBe('live')
  })

  it('deletes only drafts', async () => {
    await live(novena)
    await createAnnouncement(db, { ...novena, id: 'draft' })
    expect(await deleteAnnouncement(db, novena.id)).toBe(false)
    expect(await deleteAnnouncement(db, 'draft')).toBe(true)
    expect((await listAnnouncements(db)).map((a) => a.id)).toEqual([novena.id])
  })

  it('reaches the tokens its languages, platforms and version allow', async () => {
    const devices = [
      { language: 'pt-BR', platform: 'ios', version: '1.4.0' },
      { language: 'pt-BR', platform: 'android', version: '1.4.0' },
      { language: 'en-US', platform: 'android', version: '1.3.9' },
      { language: 'en-US', platform: 'ios', version: '1.10.0' },
      // No copy in this language: never shown it, so never pushed it.
      { language: 'es-ES', platform: 'ios', version: '1.4.0' },
    ] as const
    for (const [i, d] of devices.entries()) await registerPushToken(db, { token: token(i), ...d })
    await registerPushToken(db, { token: token(9), ...devices[0] })
    await env.DB.prepare('UPDATE push_tokens SET failed_at = 1 WHERE token = ?')
      .bind(token(9))
      .run()

    expect(await pushReach(db, novena)).toBe(4)
    expect(await pushReach(db, { ...novena, audience: { languages: ['pt-BR'] } })).toBe(2)
    expect(await pushReach(db, { ...novena, audience: { platforms: ['android'] } })).toBe(2)
    expect(await pushReach(db, { ...novena, audience: { minVersion: '1.4.0' } })).toBe(3)
    expect(await pushReach(db, { ...novena, content: { 'en-US': novena.content['en-US'] } })).toBe(
      2,
    )
  })
})

describe('pushAnnouncement', () => {
  type Message = { to: string; title: string; body: string; data: Record<string, string> }

  function expo(answer: (messages: Message[]) => unknown, status = 200) {
    const batches: Message[][] = []
    const auth: (string | null)[] = []
    const send = (async (_url: string, init: RequestInit) => {
      const messages = JSON.parse(init.body as string) as Message[]
      batches.push(messages)
      auth.push(new Headers(init.headers).get('Authorization'))
      return new Response(JSON.stringify(answer(messages)), { status })
    }) as typeof fetch
    return { send, batches, auth }
  }

  it('sends in batches of a hundred, in each language, and marks unregistered devices', async () => {
    await live(novena)
    for (let i = 0; i < 230; i++) {
      await registerPushToken(db, {
        token: token(i),
        platform: 'android',
        language: i % 2 ? 'en-US' : 'pt-BR',
        version: '1.4.0',
      })
    }
    const unregistered = new Set([token(3), token(150)])
    const { send, batches, auth } = expo((messages) => ({
      data: messages.map((m) =>
        unregistered.has(m.to)
          ? { status: 'error', message: 'gone', details: { error: 'DeviceNotRegistered' } }
          : { status: 'ok', id: m.to },
      ),
    }))

    const result = await pushAnnouncement(db, novena.id, { send, accessToken: 'secret', now })
    expect(result).toEqual({ sent: 228, failed: 2 })
    expect(batches.map((b) => b.length)).toEqual([100, 100, 30])
    expect(auth).toEqual(['Bearer secret', 'Bearer secret', 'Bearer secret'])
    const sentTo = (n: number) => batches.flat().find((m) => m.to === token(n))
    expect(sentTo(0)).toMatchObject({ title: 'Novena de Natal', body: 'Começa hoje.' })
    expect(sentTo(1)).toMatchObject({
      title: 'Christmas novena',
      data: { announcement: novena.id, route: novena.route },
    })

    const { results } = await env.DB.prepare(
      'SELECT token FROM push_tokens WHERE failed_at IS NOT NULL ORDER BY token',
    ).all()
    expect(results).toEqual([{ token: token(150) }, { token: token(3) }])
    const [record] = await listAnnouncements(db)
    expect(record).toMatchObject({ pushedAt: now, pushedCount: 228 })

    // The failed are skipped the next time; an override replaces every language's copy.
    const again = expo((messages) => ({
      data: messages.map((m) => ({ status: 'ok', id: m.to })),
    }))
    await pushAnnouncement(db, novena.id, {
      send: again.send,
      override: { title: 'Hoje!' },
    })
    expect(again.batches.flat()).toHaveLength(228)
    expect(again.batches.flat().every((m) => m.title === 'Hoje!')).toBe(true)
    expect(again.auth[0]).toBeNull()
  })

  it('refuses one that is not live, and records what went out before Expo refused', async () => {
    await createAnnouncement(db, novena)
    const ok = expo(() => ({ data: [] }))
    await expect(pushAnnouncement(db, novena.id, { send: ok.send })).rejects.toThrow(/live/)
    expect(ok.batches).toHaveLength(0)

    await setAnnouncementStatus(db, novena.id, 'live')
    for (let i = 0; i < 150; i++) {
      await registerPushToken(db, {
        token: token(i),
        platform: 'ios',
        language: 'pt-BR',
        version: '1.4.0',
      })
    }
    let calls = 0
    const flaky = (async (_url: string, init: RequestInit) => {
      calls++
      if (calls > 1) {
        return new Response(JSON.stringify({ errors: [{ message: 'too many' }] }), { status: 429 })
      }
      const messages = JSON.parse(init.body as string) as Message[]
      return new Response(JSON.stringify({ data: messages.map(() => ({ status: 'ok', id: 'x' })) }))
    }) as typeof fetch
    await expect(pushAnnouncement(db, novena.id, { send: flaky, now })).rejects.toThrow(
      'Expo refused the push after 100 were sent: too many',
    )
    const [record] = await listAnnouncements(db)
    expect(record).toMatchObject({ pushedAt: now, pushedCount: 100 })
  })
})
