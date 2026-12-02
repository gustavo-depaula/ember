import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { Db } from '../../src/support.ts'

// The relay's database from a laptop, behind the `Db` the support queries are written against:
// the deployed one through Cloudflare's D1 REST API, or the local copy `wrangler dev` keeps.

const repoRoot = join(import.meta.dirname, '../../../..')

// Each worktree shares the main checkout's git directory; the main checkout holds .cloudflare.env.
function mainCheckout(): string {
  const common = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {
    cwd: repoRoot,
    encoding: 'utf8',
  }).trim()
  return dirname(common)
}

/** CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID, from the environment or the main checkout's .cloudflare.env. */
export function cloudflareCredentials(): { token: string; account?: string } {
  let token = process.env.CLOUDFLARE_API_TOKEN
  let account = process.env.CLOUDFLARE_ACCOUNT_ID
  const file = join(mainCheckout(), '.cloudflare.env')
  if (!token && existsSync(file)) {
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const [key, ...rest] = line.trim().split('=')
      const value = rest.join('=').trim().replace(/^"|"$/g, '')
      if (key === 'CLOUDFLARE_API_TOKEN') token = value
      if (key === 'CLOUDFLARE_ACCOUNT_ID') account ??= value
    }
  }
  if (!token) {
    throw new Error(
      'No Cloudflare token: set CLOUDFLARE_API_TOKEN or keep .cloudflare.env in the main checkout',
    )
  }
  return { token, account }
}

async function cloudflare<T>(token: string, path: string, body?: unknown): Promise<T> {
  const response = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = (await response.json()) as {
    success: boolean
    result: T
    errors?: { message: string }[]
  }
  if (!data.success) {
    throw new Error(
      `Cloudflare ${path.split('/').slice(0, 4).join('/')}: ${data.errors?.map((e) => e.message).join('; ')}`,
    )
  }
  return data.result
}

type Query = (sql: string, params: unknown[]) => Promise<Record<string, unknown>[]>

function asDb(query: Query): Db {
  const statement = (sql: string, params: unknown[] = []) => ({
    bind: (...values: unknown[]) => statement(sql, values),
    all: async <T>() => ({ results: (await query(sql, params)) as T[] }),
    first: async <T>() => ((await query(sql, params))[0] as T | undefined) ?? null,
    run: () => query(sql, params),
    sql,
    params,
  })
  return {
    prepare: (sql) => statement(sql),
    // One by one: what the command line sends together does not need to land together.
    batch: async (statements) => {
      const out = []
      for (const s of statements as unknown as ReturnType<typeof statement>[]) {
        out.push({ results: await query(s.sql, s.params) })
      }
      return out
    },
  }
}

/** The deployed relay's database, `ember-relay`. */
export async function remoteDb(): Promise<Db> {
  const { token, account: given } = cloudflareCredentials()
  const account = given ?? (await cloudflare<{ id: string }[]>(token, '/accounts'))[0]?.id
  if (!account) throw new Error('No Cloudflare account reachable with this token')
  const [database] = await cloudflare<{ uuid: string; name: string }[]>(
    token,
    `/accounts/${account}/d1/database?name=ember-relay`,
  )
  if (!database) throw new Error('No D1 database named ember-relay')
  const path = `/accounts/${account}/d1/database/${database.uuid}/query`
  return asDb(async (sql, params) => {
    const [result] = await cloudflare<{ results: Record<string, unknown>[] }[]>(token, path, {
      sql,
      params,
    })
    return result?.results ?? []
  })
}

/**
 * The copy `wrangler dev` keeps of the relay's tables: by default the state the relay and the
 * admin desk share in development (apps/backend/.wrangler/state), found as the SQLite file that
 * holds an `accounts` table.
 */
export async function localDb(path?: string): Promise<Db> {
  const { DatabaseSync } = await import('node:sqlite')
  const file =
    path ??
    (() => {
      const dir = join(repoRoot, 'apps/backend/.wrangler/state/v3/d1/miniflare-D1DatabaseObject')
      const candidates = existsSync(dir)
        ? readdirSync(dir).filter((f) => f.endsWith('.sqlite'))
        : []
      // Of the copies that hold the relay's tables, the one with the latest account activity. (Not
      // the file written last: opening a copy touches its -wal file.)
      const activity = (f: string) => {
        const db = new DatabaseSync(join(dir, f), { readOnly: true })
        try {
          if (!db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'accounts'").get()) return -1
          const row = db
            .prepare(
              `SELECT max(coalesce((SELECT max(created_at) FROM accounts), 0),
                coalesce((SELECT max(seen_at) FROM devices), 0)) AS last`,
            )
            .get() as { last: number }
          return row.last
        } finally {
          db.close()
        }
      }
      const found = candidates
        .map((f) => ({ f, last: activity(f) }))
        .filter((c) => c.last >= 0)
        .sort((a, b) => b.last - a.last)[0]?.f
      if (!found)
        throw new Error(
          `No local relay database under ${dir}; run the relay with wrangler dev first`,
        )
      return join(dir, found)
    })()
  const db = new DatabaseSync(file)
  return asDb(async (sql, params) => {
    const statement = db.prepare(sql)
    const values = params.map((p) => (typeof p === 'boolean' ? Number(p) : p)) as (
      | string
      | number
      | null
    )[]
    if (/^\s*(SELECT|WITH)/i.test(sql) || /RETURNING/i.test(sql)) {
      return statement.all(...values) as Record<string, unknown>[]
    }
    statement.run(...values)
    return []
  })
}
