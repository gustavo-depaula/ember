// Looking after Ember accounts from the command line: `pnpm accounts <command>`, from the repo root.
// The admin desk's Accounts page reads the same tables; what needs an account opened (inspect,
// merge, answer) happens only here, beside the offline recovery key.
//
//   find <email | phone | name | account id>   accounts that match, newest first
//   show <account>                             details, devices, the same person's other accounts
//   inspect <account>                          opens it: what it holds and the plan it folds to
//   merge <into> --from <account> [--from …]   brings older accounts into the one used now;
//                                              a dry run until --push
//   answer <code> --account <account>          lets the owner in on a new device, by the 8-digit
//                                              code it shows; prints a 4-digit check, then
//   answer <code> --account <account> --confirm <check>   hands the account over
//   restore <account>                          undoes a deletion, within the grace period
//
// At the owner's request, when they cannot do it from a device of their own:
//   delete <account>                           as Delete my account: purged after the grace period
//   purge <account> --yes                      erased now, for good
//   remove-device <account> <device>           a lost or stolen phone erases itself when next opened
//
// Options: --json (find, show, inspect), --local[=sqlite file] (the `wrangler dev` copy instead of
// the deployed database), --relay <url> (where merge and answer talk to; with --local, the local
// relay), --key <file> (the recovery key; default ~/ember-recovery-key.txt or
// $EMBER_RECOVERY_KEY_FILE). Credentials come from CLOUDFLARE_API_TOKEN or the main checkout's
// .cloudflare.env. Nothing secret is printed.
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import {
  type AccountDetail,
  type AccountSummary,
  accountDetail,
  type Db,
  deleteAccount,
  findAccounts,
  graceDays,
  purgeAccount,
  removeDevice,
  resolveAccount,
  restoreAccount,
} from '../src/support.ts'
import {
  accountKeys,
  bytesToHex,
  fileKey,
  hexToBytes,
  newPairingKeys,
  open,
  openRecovery,
  pairingBond,
  randomHex,
  seal,
} from './lib/crypto.ts'
import { localDb, remoteDb } from './lib/db.ts'
import { describePlan, planMerge, summarize, type Travelling } from './lib/plan.ts'

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    json: { type: 'boolean' },
    local: { type: 'string' },
    relay: { type: 'string' },
    key: { type: 'string' },
    from: { type: 'string', multiple: true },
    push: { type: 'boolean' },
    account: { type: 'string' },
    confirm: { type: 'string' },
    yes: { type: 'boolean' },
  },
  // `--local` alone means the default local copy.
  args: process.argv.slice(2).map((arg) => (arg === '--local' ? '--local=' : arg)),
})
const [command, ...rest] = positionals
const local = options.local !== undefined
const relayUrl =
  options.relay ?? (local ? 'http://localhost:8788' : 'https://ember-relay.dpgu.workers.dev')

const day = (ms?: number) => (ms ? new Date(ms).toISOString().slice(0, 16).replace('T', ' ') : '—')
const short = (id: string) => id.slice(0, 8)
const size = (bytes: number) =>
  bytes > 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.ceil(bytes / 1000)} kB`
const print = (value: unknown) => console.log(JSON.stringify(value, null, 2))
function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

let db: Db | undefined
async function database(): Promise<Db> {
  db ??= local ? await localDb(options.local || undefined) : await remoteDb()
  return db
}

async function accountId(given: string | undefined): Promise<string> {
  if (!given) fail('Name an account: its id, or the start of it')
  return (await resolveAccount(await database(), given)) ?? fail(`No account ${given}`)
}

function line(a: AccountSummary): string {
  const state = a.deletedAt
    ? a.purgeAt
      ? `DELETED ${day(a.deletedAt)}, restorable until ${day(a.purgeAt)}`
      : `deleted ${day(a.deletedAt)}, purged`
    : `${a.devices} device${a.devices === 1 ? '' : 's'}, last seen ${day(a.lastSeen)}`
  const who = [a.name, a.email, a.phone].filter(Boolean).join(' · ') || 'no details'
  return `${a.id}  created ${day(a.createdAt)}  ${a.events} events  ${a.recoverable ? 'recovery copy' : 'no recovery copy'}\n    ${who}\n    ${state}`
}

// ── Opening accounts ──────────────────────────────────────────────────────

function recoveryKey(): string {
  const file =
    options.key ?? process.env.EMBER_RECOVERY_KEY_FILE ?? join(homedir(), 'ember-recovery-key.txt')
  if (!existsSync(file)) fail(`No recovery key at ${file} (--key <file>)`)
  const key = readFileSync(file, 'utf8').match(/^private:\s*([0-9a-f]{64})/m)?.[1]
  return key ?? fail(`${file} holds no line "private: <64 hex>"`)
}

/** The account's secret, from its recovery copy, checked against the id it must derive. */
async function secretOf(id: string): Promise<string> {
  const row = await (await database())
    .prepare('SELECT recovery FROM accounts WHERE id = ?')
    .bind(id)
    .first<{ recovery: string | null }>()
  if (!row?.recovery) fail(`${short(id)} has no recovery copy: nobody can open it`)
  const secret = openRecovery(recoveryKey(), row.recovery)
  if (accountKeys(secret).account !== id)
    fail(`The recovery copy of ${short(id)} opens to another account`)
  return secret
}

/** Every event the account holds, opened; each checked against the key it is filed under. */
async function logOf(id: string, secret: string): Promise<Travelling[]> {
  const keys = accountKeys(secret)
  const { results } = await (await database())
    .prepare('SELECT key, body FROM events WHERE account = ? ORDER BY seq')
    .bind(id)
    .all<{ key: string; body: string }>()
  return results.map(({ key, body }) => {
    const event = JSON.parse(open(keys.seal, body)) as Travelling
    if (fileKey(keys, event.id) !== key)
      fail(`An event of ${short(id)} is filed under the wrong key`)
    return event
  })
}

// Practices the corpus has merged into another keep their former ids in `formerIds`.
function practiceAliases(): Record<string, string> {
  const dir = join(import.meta.dirname, '../../../content/practices')
  const aliases: Record<string, string> = {}
  for (const id of readdirSync(dir)) {
    const file = join(dir, id, 'manifest.json')
    if (!existsSync(file)) continue
    const { formerIds = [] } = JSON.parse(readFileSync(file, 'utf8')) as { formerIds?: string[] }
    for (const former of formerIds) aliases[`practice/${former}`] = `practice/${id}`
  }
  return aliases
}

// ── The relay, as a device of the account ─────────────────────────────────

async function relay<T>(method: string, path: string, token?: string, body?: unknown): Promise<T> {
  const response = await fetch(`${relayUrl}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-Log-Format': '1',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok)
    fail(`Relay ${method} ${path.split('/').slice(0, 2).join('/')}: ${response.status}`)
  return (await response.json()) as T
}

/**
 * Stores `events` in the account as a device of it, added for this and removed after; it stays
 * listed, removed, as the trace of what was done. The account's devices get them on their next sync.
 */
async function store(secret: string, events: Travelling[]): Promise<number> {
  const keys = accountKeys(secret)
  const device = { id: `support-${randomHex(6)}`, token: randomHex(32) }
  await relay('POST', `/accounts/${keys.account}/devices`, keys.auth, device)
  let stored = 0
  try {
    // Under the relay's limits: 200 events and well under a megabyte a request.
    let batch: [string, string][] = []
    let bytes = 0
    const send = async () => {
      if (!batch.length) return
      stored += (
        await relay<{ stored: number }>('POST', `/accounts/${keys.account}/events`, device.token, {
          events: batch,
        })
      ).stored
      batch = []
      bytes = 0
    }
    for (const event of events) {
      const body = seal(keys.seal, JSON.stringify(event))
      if (batch.length === 200 || bytes + body.length > 300_000) await send()
      batch.push([fileKey(keys, event.id), body])
      bytes += body.length
    }
    await send()
  } finally {
    await relay('DELETE', `/accounts/${keys.account}/devices/${device.id}`, device.token)
  }
  return stored
}

// ── Commands ──────────────────────────────────────────────────────────────

const commands: Record<string, () => Promise<void>> = {
  async find() {
    const query = rest.join(' ')
    if (!query) fail('find <email | phone | name | account id>')
    const found = await findAccounts(await database(), query)
    if (options.json) return print(found)
    if (!found.length) return console.log('No account matches.')
    console.log(found.map(line).join('\n\n'))
  },

  async show() {
    const detail = (await accountDetail(
      await database(),
      await accountId(rest[0]),
    )) as AccountDetail
    if (options.json) return print(detail)
    console.log(line(detail))
    if (detail.birthday || detail.news) {
      console.log(`    birthday ${detail.birthday ?? '—'}, news ${detail.news ? 'yes' : 'no'}`)
    }
    console.log(`\nDevices (${size(detail.bytes)} stored)`)
    for (const d of detail.deviceList) {
      const state = d.removedAt ? `removed ${day(d.removedAt)}` : `last seen ${day(d.seenAt)}`
      const has = (() => {
        if (d.removedAt) return ''
        if (d.behind === undefined) return '  (no receipt yet)'
        return d.behind ? `  ${d.behind} events behind` : '  up to date'
      })()
      console.log(`  ${d.id}  added ${day(d.createdAt)}  ${state}  ${d.events} events${has}`)
    }
    if (detail.siblings.length) {
      console.log('\nThe same email or phone on other accounts')
      for (const s of detail.siblings) console.log(`  ${line(s).replaceAll('\n', '\n  ')}`)
    }
    const id = short(detail.id)
    console.log('\nNext')
    if (detail.recoverable) console.log(`  pnpm accounts inspect ${id}`)
    if (detail.siblings.length && detail.recoverable && !detail.deletedAt) {
      const from = detail.siblings
        .filter((s) => s.recoverable && s.events)
        .map((s) => `--from ${short(s.id)}`)
      if (from.length) console.log(`  pnpm accounts merge ${id} ${from.join(' ')}`)
    }
    if (detail.purgeAt) console.log(`  pnpm accounts restore ${id}`)
    if (detail.recoverable && !detail.deletedAt)
      console.log(`  pnpm accounts answer <code> --account ${id}`)
  },

  async inspect() {
    const id = await accountId(rest[0])
    const summary = summarize(await logOf(id, await secretOf(id)))
    if (options.json) return print(summary)
    console.log(
      `${short(id)}: ${summary.events} events, ${day(summary.first)} → ${day(summary.last)}`,
    )
    console.log(`  ${summary.holyCards} holy cards, ${summary.completions} prayers recorded`)
    console.log(`  ${JSON.stringify(summary.types)}`)
    console.log(`\nPlan of life\n${describePlan(summary.plan) || '  (empty)'}`)
  },

  async merge() {
    const target = await accountId(rest[0])
    const sources = await Promise.all((options.from ?? []).map((from) => accountId(from)))
    if (!sources.length) fail('merge <into> --from <account> [--from <account> …]')
    if (sources.includes(target)) fail('An account cannot be merged into itself')
    const deleted = await (await database())
      .prepare('SELECT deleted_at FROM accounts WHERE id = ?')
      .bind(target)
      .first<{ deleted_at: number | null }>()
    if (deleted?.deleted_at)
      fail(`${short(target)} is deleted: restore it, or merge into the account in use`)

    const targetSecret = await secretOf(target)
    const plan = planMerge({
      sources: await Promise.all(sources.map(async (s) => logOf(s, await secretOf(s)))),
      target: await logOf(target, targetSecret),
      aliases: practiceAliases(),
    })
    console.log(`Into ${short(target)} from ${sources.map(short).join(', ')}`)
    console.log(
      `  ${plan.brought} events to bring; skipped ${plan.skipped.deviceEvents} device events, ${plan.skipped.alreadyThere} already there`,
    )
    console.log(
      `  ${plan.slotsDeleted.length} slots of older accounts deleted, so each practice shows once`,
    )
    for (const f of plan.folded) console.log(`  ${f.fromId} folded into ${f.toId}`)
    console.log(`\nPlan of life after the merge\n${describePlan(plan.after)}`)
    if (!options.push) return console.log('\nA dry run. Add --push to store these events.')
    const stored = await store(targetSecret, plan.events)
    console.log(
      `\nStored ${stored} of ${plan.events.length} events. The account's devices get them on their next sync.`,
    )
  },

  async answer() {
    const code = (rest[0] ?? '').replace(/\D/g, '')
    if (code.length !== 8) fail('answer <8-digit code> --account <account> [--confirm <check>]')
    const id = await accountId(options.account)
    const dir = join(homedir(), '.ember-support')
    const file = join(dir, `pairing-${code}.json`)

    if (!options.confirm) {
      // First step: answer with a key of ours, so both sides can show the same 4 digits.
      const found = await relay<{ id: string; key: string }>('GET', `/pairings/code/${code}`)
      const mine = newPairingKeys()
      await relay('PUT', `/pairings/${found.id}`, undefined, { answerKey: mine.publicKey })
      mkdirSync(dir, { recursive: true, mode: 0o700 })
      writeFileSync(
        file,
        JSON.stringify({
          pairing: found.id,
          asker: found.key,
          account: id,
          secretKey: bytesToHex(mine.secretKey),
        }),
        { mode: 0o600 },
      )
      chmodSync(file, 0o600)
      const { check } = pairingBond(mine, found.key, found.key)
      console.log(`The new device now shows a 4-digit number. It must be ${check}.`)
      console.log("Ask the owner to read it to you; if it matches, within the code's 10 minutes:")
      return console.log(`  pnpm accounts answer ${code} --account ${short(id)} --confirm ${check}`)
    }

    if (!existsSync(file)) fail(`No pairing under way for ${code}: run without --confirm first`)
    const saved = JSON.parse(readFileSync(file, 'utf8')) as {
      pairing: string
      asker: string
      account: string
      secretKey: string
    }
    if (saved.account !== id)
      fail(`Pairing ${code} was answered for ${short(saved.account)}, not ${short(id)}`)
    const mine = newPairingKeys(hexToBytes(saved.secretKey))
    const bond = pairingBond(mine, saved.asker, saved.asker)
    if (bond.check !== options.confirm)
      fail(`The check is ${bond.check}, not ${options.confirm}: hand nothing over`)
    const secret = await secretOf(id)
    await relay('PUT', `/pairings/${saved.pairing}`, undefined, {
      answerKey: mine.publicKey,
      sealed: seal(bond.key, secret),
    })
    rmSync(file)
    console.log(`Handed over. The new device joins ${short(id)} and syncs everything it holds.`)
  },

  async restore() {
    const id = await accountId(rest[0])
    const result = await restoreAccount(await database(), id)
    if (!result.restored) fail(result.reason)
    console.log(
      `Restored ${short(id)}. Its devices that erased themselves join again by pairing (answer).`,
    )
  },

  // At the owner's request, when they cannot do it from a device of their own.
  async delete() {
    const id = await accountId(rest[0])
    const result = await deleteAccount(await database(), id)
    if (!result.done) fail(result.reason)
    console.log(
      `Deleted ${short(id)}. Its devices erase themselves when they next ask; its data is purged in ${graceDays} days (restore until then).`,
    )
  },

  async purge() {
    const id = await accountId(rest[0])
    if (!options.yes) {
      fail(
        `This erases ${short(id)} now, for good: its events, devices, details and recovery copy. Add --yes to do it.`,
      )
    }
    const result = await purgeAccount(await database(), id)
    if (!result.done) fail(result.reason)
    console.log(`Purged ${short(id)}. Only the fact that it was deleted remains.`)
  },

  async 'remove-device'() {
    const id = await accountId(rest[0])
    const device = rest[1] ?? fail('remove-device <account> <device id>')
    const result = await removeDevice(await database(), id, device)
    if (!result.done) fail(result.reason)
    console.log(
      `Removed ${device}. It erases Ember's data the next time it opens Ember; what it synced stays in the account.`,
    )
  },
}

const run = commands[command ?? '']
if (!run) {
  console.error(
    `pnpm accounts find | show | inspect | merge | answer | restore | delete | purge | remove-device  (deleted accounts are kept ${graceDays} days)`,
  )
  process.exit(1)
}
await run()
