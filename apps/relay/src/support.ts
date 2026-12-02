// Looking after accounts: what the admin desk's Accounts page and `pnpm accounts` (scripts/) read
// and change in the relay's tables. Nothing here can open an account's events; that takes the
// offline recovery key, which only the command line on the keeper's machine holds.
//
// Written against `Db`, the part of D1's API these use, so the same queries run in a Worker on its
// D1 binding and on a laptop over Cloudflare's REST API. No Workers types appear here: the desk's
// page imports the types below.

export type Db = {
  prepare(sql: string): Statement
  batch(statements: Statement[]): Promise<unknown>
}
type Statement = {
  bind(...values: unknown[]): Statement
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  first<T = Record<string, unknown>>(): Promise<T | null>
  run(): Promise<unknown>
}

/** How long a deleted account's data is held before it is purged, so a mistake can be undone. */
export const graceDays = 30
const graceMs = graceDays * 86_400_000

export type AccountSummary = {
  id: string
  createdAt: number
  /** When it was deleted; its devices were told to erase themselves then. */
  deletedAt?: number
  /** When a deleted account's data goes for good; absent once it has. */
  purgeAt?: number
  name?: string
  email?: string
  phone?: string
  /** A recovery copy is held: the keeper of the offline key can open it. */
  recoverable: boolean
  events: number
  bytes: number
  /** Devices not removed. */
  devices: number
  lastSeen?: number
}

export type DeviceSummary = {
  id: string
  createdAt: number
  seenAt: number
  removedAt?: number
  /** Events this device stored in the account. */
  events: number
  bytes: number
  /**
   * Events other devices stored that this one has not confirmed it holds: 0 is up to date.
   * Absent until the device first pulls under a relay that keeps receipts.
   */
  behind?: number
}

export type AccountDetail = AccountSummary & {
  birthday?: string
  news: boolean
  format: number
  devices: number
  deviceList: DeviceSummary[]
  /** Other accounts given the same email or phone: most often one person's earlier accounts. */
  siblings: AccountSummary[]
}

export type AccountsOverview = {
  totals: {
    accounts: number
    active: number
    withContact: number
    recoverable: number
    inGrace: number
  }
  recent: AccountSummary[]
  /** Deleted, still restorable. */
  inGrace: AccountSummary[]
  /** One email or phone on several accounts. */
  shared: { contact: string; accounts: AccountSummary[] }[]
  /** An email or phone given, the recovery copy switched off. */
  unrecoverable: AccountSummary[]
}

// Phones are kept as typed; they are compared by their digits.
const digits = (column: string) =>
  `replace(replace(replace(replace(replace(replace(${column}, ' ', ''), '-', ''), '(', ''), ')', ''), '+', ''), '.', '')`

const summaryColumns = `a.id, a.created_at, a.deleted_at, a.auth_hash != '' AS kept, a.name, a.email,
  a.phone, a.recovery IS NOT NULL AS recoverable, a.bytes,
  (SELECT count(*) FROM events e WHERE e.account = a.id) AS events,
  (SELECT count(*) FROM devices d WHERE d.account = a.id AND d.removed_at IS NULL) AS devices,
  (SELECT max(seen_at) FROM devices d WHERE d.account = a.id) AS last_seen`

type SummaryRow = {
  id: string
  created_at: number
  deleted_at: number | null
  kept: number
  name: string | null
  email: string | null
  phone: string | null
  recoverable: number
  bytes: number
  events: number
  devices: number
  last_seen: number | null
}

const orUndefined = <T>(value: T | null) => value ?? undefined

function summary(row: SummaryRow): AccountSummary {
  return {
    id: row.id,
    createdAt: row.created_at,
    deletedAt: orUndefined(row.deleted_at),
    purgeAt: row.deleted_at && row.kept ? row.deleted_at + graceMs : undefined,
    name: orUndefined(row.name),
    email: orUndefined(row.email),
    phone: orUndefined(row.phone),
    recoverable: row.recoverable === 1,
    events: row.events,
    bytes: row.bytes,
    devices: row.devices,
    lastSeen: orUndefined(row.last_seen),
  }
}

async function summaries(db: Db, where: string, ...values: unknown[]): Promise<AccountSummary[]> {
  const { results } = await db
    .prepare(`SELECT ${summaryColumns} FROM accounts a WHERE ${where}`)
    .bind(...values)
    .all<SummaryRow>()
  return results.map(summary)
}

/**
 * Accounts matching `query`: an account id or its first characters, an email or a part of one, a
 * phone by its digits, or a name. Newest first.
 */
export function findAccounts(db: Db, query: string, limit = 50): Promise<AccountSummary[]> {
  const q = query.trim().toLowerCase()
  if (!q) return Promise.resolve([])
  const phone = q.replace(/\D/g, '')
  return summaries(
    db,
    `a.id LIKE ?1 || '%' OR lower(a.email) LIKE '%' || ?1 || '%' OR lower(a.name) LIKE '%' || ?1 || '%'
      OR (length(?2) >= 6 AND ${digits('a.phone')} LIKE '%' || ?2 || '%')
      ORDER BY a.created_at DESC LIMIT ?3`,
    q,
    phone,
    limit,
  )
}

/** The account `id` names, or the only one it is the start of. */
export async function resolveAccount(db: Db, id: string): Promise<string | undefined> {
  const { results } = await db
    .prepare('SELECT id FROM accounts WHERE id LIKE ? LIMIT 2')
    .bind(`${id.trim().toLowerCase()}%`)
    .all<{ id: string }>()
  if (results.length > 1) throw new Error(`More than one account starts with ${id}`)
  return results[0]?.id
}

export async function accountDetail(db: Db, id: string): Promise<AccountDetail | undefined> {
  const [account] = await summaries(db, 'a.id = ?', id)
  if (!account) return undefined
  const profile = await db
    .prepare('SELECT birthday, news, format FROM accounts WHERE id = ?')
    .bind(id)
    .first<{ birthday: string | null; news: number; format: number }>()
  const { results: devices } = await db
    .prepare(
      `SELECT d.id, d.created_at, d.seen_at, d.removed_at,
          count(e.seq) AS events, coalesce(sum(length(e.body)), 0) AS bytes,
          CASE WHEN d.pulled IS NULL THEN NULL ELSE (SELECT count(*) FROM events o
            WHERE o.account = d.account AND o.device != d.id AND o.seq > d.pulled) END AS behind
        FROM devices d LEFT JOIN events e ON e.account = d.account AND e.device = d.id
        WHERE d.account = ? GROUP BY d.id ORDER BY d.created_at`,
    )
    .bind(id)
    .all<{
      id: string
      created_at: number
      seen_at: number
      removed_at: number | null
      events: number
      bytes: number
      behind: number | null
    }>()
  const contact = [account.email?.trim().toLowerCase(), account.phone?.replace(/\D/g, '')]
  const siblings =
    contact[0] || contact[1]
      ? await summaries(
          db,
          `a.id != ?1 AND ((?2 != '' AND lower(trim(a.email)) = ?2)
            OR (length(?3) >= 6 AND ${digits('a.phone')} = ?3)) ORDER BY a.created_at`,
          id,
          contact[0] ?? '',
          contact[1] ?? '',
        )
      : []
  return {
    ...account,
    birthday: orUndefined(profile?.birthday ?? null),
    news: profile?.news === 1,
    format: profile?.format ?? 0,
    deviceList: devices.map((d) => ({
      id: d.id,
      createdAt: d.created_at,
      seenAt: d.seen_at,
      removedAt: orUndefined(d.removed_at),
      events: d.events,
      bytes: d.bytes,
      behind: orUndefined(d.behind),
    })),
    siblings,
  }
}

export async function accountsOverview(db: Db, now = Date.now()): Promise<AccountsOverview> {
  const totals = await db
    .prepare(
      `SELECT count(*) AS accounts,
          coalesce(sum(deleted_at IS NULL), 0) AS active,
          coalesce(sum(deleted_at IS NULL AND (email IS NOT NULL OR phone IS NOT NULL)), 0) AS withContact,
          coalesce(sum(deleted_at IS NULL AND recovery IS NOT NULL), 0) AS recoverable,
          coalesce(sum(deleted_at IS NOT NULL AND auth_hash != ''), 0) AS inGrace
        FROM accounts`,
    )
    .first<AccountsOverview['totals']>()
  const recent = await summaries(db, '1 ORDER BY a.created_at DESC LIMIT 40')
  const inGrace = await summaries(
    db,
    `a.deleted_at IS NOT NULL AND a.auth_hash != '' AND a.deleted_at > ? ORDER BY a.deleted_at DESC`,
    now - graceMs,
  )
  const unrecoverable = await summaries(
    db,
    `a.deleted_at IS NULL AND a.recovery IS NULL AND (a.email IS NOT NULL OR a.phone IS NOT NULL)
      ORDER BY a.created_at DESC LIMIT 40`,
  )
  // Several accounts on one email, or on one phone's digits, among those not yet purged.
  const { results: groups } = await db
    .prepare(
      `SELECT contact, group_concat(id) AS ids FROM (
          SELECT lower(trim(email)) AS contact, id FROM accounts WHERE email IS NOT NULL AND email != ''
          UNION
          SELECT ${digits('phone')} AS contact, id FROM accounts
            WHERE phone IS NOT NULL AND length(${digits('phone')}) >= 6)
        GROUP BY contact HAVING count(*) > 1 ORDER BY contact LIMIT 40`,
    )
    .all<{ contact: string; ids: string }>()
  const shared = await Promise.all(
    groups.map(async (group) => ({
      contact: group.contact,
      accounts: await summaries(
        db,
        'a.id IN (SELECT value FROM json_each(?)) ORDER BY a.created_at',
        JSON.stringify(group.ids.split(',')),
      ),
    })),
  )
  return {
    totals: totals ?? { accounts: 0, active: 0, withContact: 0, recoverable: 0, inGrace: 0 },
    recent,
    inGrace,
    shared,
    unrecoverable,
  }
}

export type Restored = { restored: true } | { restored: false; reason: string }

/**
 * Undoes a deletion within the grace period: the account serves its devices again, with all it
 * held. Devices that were told it was deleted have erased themselves; one that never heard keeps
 * working, and the owner can bring another in by pairing, as ever.
 */
export async function restoreAccount(db: Db, id: string, now = Date.now()): Promise<Restored> {
  const row = await db
    .prepare(`SELECT deleted_at, auth_hash != '' AS kept FROM accounts WHERE id = ?`)
    .bind(id)
    .first<{ deleted_at: number | null; kept: number }>()
  if (!row) return { restored: false, reason: 'No such account.' }
  if (!row.deleted_at) return { restored: false, reason: 'The account is not deleted.' }
  if (!row.kept || row.deleted_at <= now - graceMs) {
    return { restored: false, reason: 'Its data has been purged; there is nothing to restore.' }
  }
  await db.prepare('UPDATE accounts SET deleted_at = NULL WHERE id = ?').bind(id).run()
  return { restored: true }
}

// What purging leaves of an account: the bare fact of its deletion, which still tells a device
// that comes back to erase itself.
function purge(db: Db, which: string, value: unknown) {
  return db.batch([
    db.prepare(`DELETE FROM events WHERE account IN (${which})`).bind(value),
    db.prepare(`DELETE FROM devices WHERE account IN (${which})`).bind(value),
    db
      .prepare(
        `UPDATE accounts SET auth_hash = '', bytes = 0, name = NULL, email = NULL, phone = NULL,
          birthday = NULL, news = 0, recovery = NULL WHERE id IN (${which})`,
      )
      .bind(value),
  ])
}

/**
 * Purges accounts deleted more than `graceDays` ago: their events, devices, details and recovery
 * copy. Safe to run again; the relay runs it nightly.
 */
export async function purgeDeleted(db: Db, now = Date.now()): Promise<void> {
  await purge(
    db,
    `SELECT id FROM accounts WHERE deleted_at IS NOT NULL AND deleted_at <= ?1 AND auth_hash != ''`,
    now - graceMs,
  )
}

export type Done = { done: true } | { done: false; reason: string }

/**
 * Deletes an account at its owner's request, as Delete my account does in the app: its devices
 * are told and erase themselves, and its data is purged after the grace period (restorable until
 * then). For someone who has lost every device and writes in.
 */
export async function deleteAccount(db: Db, id: string, now = Date.now()): Promise<Done> {
  const row = await db
    .prepare('SELECT deleted_at FROM accounts WHERE id = ?')
    .bind(id)
    .first<{ deleted_at: number | null }>()
  if (!row) return { done: false, reason: 'No such account.' }
  if (row.deleted_at) return { done: false, reason: 'The account is already deleted.' }
  await db.prepare('UPDATE accounts SET deleted_at = ? WHERE id = ?').bind(now, id).run()
  return { done: true }
}

/**
 * Purges an account now, without the grace period, for an owner who asks that their data be gone
 * at once. It cannot be undone. An account not yet deleted is deleted too, so its devices still
 * erase themselves.
 */
export async function purgeAccount(db: Db, id: string, now = Date.now()): Promise<Done> {
  const row = await db
    .prepare(`SELECT auth_hash != '' AS kept FROM accounts WHERE id = ?`)
    .bind(id)
    .first<{ kept: number }>()
  if (!row) return { done: false, reason: 'No such account.' }
  if (!row.kept) return { done: false, reason: 'The account is already purged.' }
  await db
    .prepare('UPDATE accounts SET deleted_at = coalesce(deleted_at, ?) WHERE id = ?')
    .bind(now, id)
    .run()
  await purge(db, 'SELECT ?1', id)
  return { done: true }
}

/**
 * Removes one device, as Remove does from another device in the app: the relay turns it away, and
 * it erases itself the next time it opens Ember. For a phone lost or stolen whose owner writes in.
 * What it already synced stays in the account.
 */
export async function removeDevice(
  db: Db,
  id: string,
  device: string,
  now = Date.now(),
): Promise<Done> {
  const row = await db
    .prepare('SELECT removed_at FROM devices WHERE account = ? AND id = ?')
    .bind(id, device)
    .first<{ removed_at: number | null }>()
  if (!row) return { done: false, reason: 'The account has no such device.' }
  if (row.removed_at) return { done: false, reason: 'The device is already removed.' }
  await db
    .prepare('UPDATE devices SET removed_at = ? WHERE account = ? AND id = ?')
    .bind(now, id, device)
    .run()
  return { done: true }
}
