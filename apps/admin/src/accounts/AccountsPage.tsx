import type {
  AccountDetail,
  AccountSummary,
  AccountsOverview,
  DeviceSummary,
} from '@ember/relay/src/support'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { type ReactNode, useEffect, useState } from 'react'
import { Tile } from '../usage/parts'

// The sync accounts, from the relay's tables: who has one, whose devices are where, which ones
// belong to the same person, and which were deleted and can still be restored. The desk sees what
// the relay sees (ids, dates, sizes, what a person wrote in About you), never what an account
// holds: opening one takes the offline recovery key, so the page hands over the command to run
// beside it (`pnpm accounts`, apps/relay/scripts/accounts.ts).
//
// `/accounts` is the overview and the search; `/accounts/<id>` one account.

const graceNote = 'A deleted account is held 30 days, then purged.'

async function get<T>(path: string): Promise<T> {
  const response = await fetch(path)
  const data = await response.json()
  if (!response.ok) throw new Error(data.error ?? response.statusText)
  return data as T
}

const idAt = (pathname: string) => pathname.match(/^\/accounts\/([^/]+)/)?.[1]

function go(path: string, set: (pathname: string) => void) {
  history.pushState(null, '', path)
  set(path)
}

export function AccountsPage() {
  const [pathname, setPathname] = useState(location.pathname)
  const [query, setQuery] = useState('')
  useEffect(() => {
    const onPop = () => setPathname(location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const id = idAt(pathname)
  const open = (account: string) => go(`/accounts/${account}`, setPathname)

  return (
    <div className="usage accounts">
      <header className="top">
        <h1>
          {id ? (
            <a
              href="/accounts"
              onClick={(e) => {
                e.preventDefault()
                go('/accounts', setPathname)
              }}
            >
              Accounts
            </a>
          ) : (
            'Accounts'
          )}
        </h1>
        <span className="spacer" />
        <input
          className="account-search"
          type="search"
          placeholder="Email, phone, name or account id"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            if (id) go('/accounts', setPathname)
          }}
        />
      </header>
      <div className="usage-body">
        {(() => {
          if (id) return <Detail id={id} open={open} />
          if (query.trim()) return <Found query={query.trim()} open={open} />
          return <Overview open={open} />
        })()}
      </div>
    </div>
  )
}

function Overview({ open }: { open: (id: string) => void }) {
  const overview = useQuery({
    queryKey: ['accounts', 'overview'],
    queryFn: () => get<AccountsOverview>('/api/accounts/overview'),
  })
  if (overview.error) return <p className="error">{overview.error.message}</p>
  if (!overview.data) return <p className="muted">Reading the accounts…</p>
  const { totals, recent, inGrace, shared, unrecoverable } = overview.data
  return (
    <>
      <section>
        <div className="tiles">
          <Tile label="Accounts" value={totals.active}>
            {totals.accounts - totals.active} deleted
          </Tile>
          <Tile label="Told us who they are" value={totals.withContact}>
            an email or a phone
          </Tile>
          <Tile label="Recovery copy" value={totals.recoverable}>
            can be handed back
          </Tile>
          <Tile label="Deleted, restorable" value={totals.inGrace}>
            {graceNote}
          </Tile>
        </div>
      </section>
      <List
        heading="Deleted, still restorable"
        lede={`${graceNote} Until then its devices are told it is gone, and the data waits.`}
        accounts={inGrace}
        open={open}
        empty="No account deleted in the last 30 days."
      />
      <section>
        <h2>One person, several accounts</h2>
        <p className="lede">
          The same email or phone on more than one account: most often a phone that was wiped and
          started again. Their older accounts can be merged into the one in use.
        </p>
        {shared.length === 0 ? (
          <p className="muted">None.</p>
        ) : (
          shared.map((group) => (
            <div key={group.contact} className="account-group">
              <h3>{group.contact}</h3>
              <Rows accounts={group.accounts} open={open} />
            </div>
          ))
        )}
      </section>
      <List heading="Newest" accounts={recent} open={open} empty="No accounts yet." />
      <List
        heading="Gave an email or phone, no recovery copy"
        lede="They switched Keep a recovery copy off. If they lose every device, nobody can open their account."
        accounts={unrecoverable}
        open={open}
        empty="None."
      />
    </>
  )
}

function Found({ query, open }: { query: string; open: (id: string) => void }) {
  const found = useQuery({
    queryKey: ['accounts', 'find', query],
    queryFn: () => get<AccountSummary[]>(`/api/accounts?q=${encodeURIComponent(query)}`),
    placeholderData: (previous) => previous,
  })
  if (found.error) return <p className="error">{found.error.message}</p>
  if (!found.data) return <p className="muted">Looking…</p>
  return (
    <List
      heading={`Matching “${query}”`}
      accounts={found.data}
      open={open}
      empty="No account matches."
    />
  )
}

function List({
  heading,
  lede,
  accounts,
  open,
  empty,
}: {
  heading: string
  lede?: string
  accounts: AccountSummary[]
  open: (id: string) => void
  empty: string
}) {
  return (
    <section>
      <h2>{heading}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
      {accounts.length === 0 ? (
        <p className="muted">{empty}</p>
      ) : (
        <Rows accounts={accounts} open={open} />
      )}
    </section>
  )
}

const when = (ms?: number) =>
  ms ? new Date(ms).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—'
const size = (bytes: number) =>
  bytes > 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.ceil(bytes / 1000)} kB`

function State({ account }: { account: AccountSummary }) {
  if (account.deletedAt && account.purgeAt)
    return <span className="chip chip--warn">deleted · restorable</span>
  if (account.deletedAt) return <span className="chip chip--bad">deleted</span>
  return account.recoverable ? (
    <span className="chip chip--good">recovery copy</span>
  ) : (
    <span className="chip">no recovery copy</span>
  )
}

function Rows({ accounts, open }: { accounts: AccountSummary[]; open: (id: string) => void }) {
  return (
    <table className="ranked accounts-table">
      <thead>
        <tr>
          <th>Account</th>
          <th>Who</th>
          <th className="num">Created</th>
          <th className="num">Events</th>
          <th className="num">Devices</th>
          <th className="num">Last seen</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {accounts.map((a) => (
          <tr key={a.id}>
            <td>
              <a
                href={`/accounts/${a.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                  e.preventDefault()
                  open(a.id)
                }}
              >
                <code>{a.id.slice(0, 8)}</code>
              </a>
            </td>
            <td>
              {[a.name, a.email, a.phone].filter(Boolean).join(' · ') || (
                <span className="muted">—</span>
              )}
            </td>
            <td className="num">{when(a.createdAt)}</td>
            <td className="num">{a.events}</td>
            <td className="num">{a.devices}</td>
            <td className="num">
              {a.deletedAt ? `deleted ${when(a.deletedAt)}` : when(a.lastSeen)}
            </td>
            <td>
              <State account={a} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Detail({ id, open }: { id: string; open: (id: string) => void }) {
  const detail = useQuery({
    queryKey: ['accounts', 'detail', id],
    queryFn: () => get<AccountDetail>(`/api/accounts/${id}`),
  })
  if (detail.error) return <p className="error">{detail.error.message}</p>
  if (!detail.data) return <p className="muted">Reading the account…</p>
  const a = detail.data
  const short = a.id.slice(0, 8)
  const mergeable = a.siblings.filter((s) => s.recoverable && s.events > 0)
  return (
    <>
      <section>
        <div className="account-id">
          <code>{a.id}</code> <State account={a} />
        </div>
        <dl className="account-facts">
          <Fact label="Created">{when(a.createdAt)}</Fact>
          {a.deletedAt ? (
            <Fact label="Deleted">
              {when(a.deletedAt)}
              {a.purgeAt ? `; purged ${when(a.purgeAt)} unless restored` : '; purged'}
            </Fact>
          ) : null}
          <Fact label="Name">{a.name}</Fact>
          <Fact label="Email">{a.email}</Fact>
          <Fact label="Phone">{a.phone}</Fact>
          <Fact label="Birthday">{a.birthday}</Fact>
          <Fact label="News">{a.news ? 'yes' : 'no'}</Fact>
          <Fact label="Stored">
            {a.events} events, {size(a.bytes)}
          </Fact>
        </dl>
      </section>

      <section>
        <h2>Devices</h2>
        <p className="lede">
          Every device the account has had, removed ones too. A <code>support-…</code> or{' '}
          <code>merge-…</code> device is one the command line added to store a merge, and removed
          after.
        </p>
        <table className="ranked">
          <thead>
            <tr>
              <th>Device</th>
              <th className="num">Added</th>
              <th className="num">Last seen</th>
              <th className="num">Removed</th>
              <th className="num">Events stored</th>
              <th>Has the account’s</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {a.deviceList.map((d) => (
              <tr key={d.id}>
                <td>
                  <code>{d.id}</code>
                </td>
                <td className="num">{when(d.createdAt)}</td>
                <td className="num">{when(d.seenAt)}</td>
                <td className="num">{d.removedAt ? when(d.removedAt) : ''}</td>
                <td className="num">
                  {d.events} <span className="muted">· {size(d.bytes)}</span>
                </td>
                <td>
                  <Received device={d} />
                </td>
                <td>
                  {d.removedAt || a.deletedAt ? null : (
                    <Action
                      compact
                      path={`/api/accounts/${a.id}/devices/${encodeURIComponent(d.id)}/remove`}
                      label="Remove…"
                      verb="Remove"
                      does="Erases Ember on it the next time it opens; what it synced stays."
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted">
          Last seen is updated at most once an hour. “Has the account’s” is the device’s own
          receipt: how much of what the other devices stored it has confirmed it holds, as of its
          last sync.
        </p>
      </section>

      <section>
        <h2>The same email or phone elsewhere</h2>
        {a.siblings.length ? (
          <Rows accounts={a.siblings} open={open} />
        ) : (
          <p className="muted">No other account.</p>
        )}
      </section>

      <section>
        <h2>On the command line</h2>
        <p className="lede">
          Opening an account takes the recovery key, which stays off this desk. Run these from the
          repo, on the machine that keeps it. Merge and answer show what they will do before they do
          it.
        </p>
        {a.recoverable ? (
          <>
            <Command what="What it holds, and its plan of life">{`pnpm accounts inspect ${short}`}</Command>
            {mergeable.length && !a.deletedAt ? (
              <Command what="Bring the older accounts into this one (a dry run; add --push)">
                {`pnpm accounts merge ${short} ${mergeable.map((s) => `--from ${s.id.slice(0, 8)}`).join(' ')}`}
              </Command>
            ) : null}
            {!a.deletedAt ? (
              <Command what="Let the owner in on a new device: they choose to join an account and send the 8-digit code it shows">
                {`pnpm accounts answer <code> --account ${short}`}
              </Command>
            ) : null}
          </>
        ) : (
          <p className="muted">
            No recovery copy: nobody can open this account. Only a device that still holds it can
            bring another in.
          </p>
        )}
        <Command what="Everything above, as text">{`pnpm accounts show ${short}`}</Command>
      </section>

      <Requests account={a} />
    </>
  )
}

function Fact({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children || <span className="muted">—</span>}</dd>
    </div>
  )
}

function Command({ what, children }: { what: string; children: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="command">
      <span className="muted">{what}</span>
      <div className="command-line">
        <code>{children}</code>
        <button
          type="button"
          onClick={() =>
            navigator.clipboard.writeText(children).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            })
          }
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

// What the desk changes, each at the owner's request. Two presses: the first says what the change
// does, the second makes it.
function Action({
  path,
  label,
  does,
  verb,
  compact,
}: {
  path: string
  label: string
  does: ReactNode
  verb: string
  compact?: boolean
}) {
  const client = useQueryClient()
  const [asked, setAsked] = useState(false)
  const change = useMutation({
    mutationFn: async () => {
      const response = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.reason ?? data.error ?? response.statusText)
    },
    onSuccess: () => {
      setAsked(false)
      client.invalidateQueries({ queryKey: ['accounts'] })
    },
  })
  return (
    <div className={compact ? 'account-action account-action--compact' : 'account-action'}>
      {asked ? (
        <>
          <span>{does}</span>
          <button
            type="button"
            className="primary"
            disabled={change.isPending}
            onClick={() => change.mutate()}
          >
            {verb}
          </button>
          <button type="button" onClick={() => setAsked(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setAsked(true)}>
          {label}
        </button>
      )}
      {change.error ? <span className="error">{change.error.message}</span> : null}
    </div>
  )
}

function Requests({ account: a }: { account: AccountDetail }) {
  const base = `/api/accounts/${a.id}`
  const purged = a.deletedAt !== undefined && a.purgeAt === undefined
  if (purged) return null
  return (
    <section>
      <h2>At the owner’s request</h2>
      <p className="lede">
        For someone who writes in and cannot do it from a device of their own. Make sure the email
        or phone is theirs first.
      </p>
      {a.purgeAt ? (
        <Action
          path={`${base}/restore`}
          label="Restore…"
          verb="Restore it"
          does={
            <>
              The account serves its devices again, with all it held. Its devices that were told it
              was deleted have erased themselves; the owner brings one back by pairing, with{' '}
              <code>pnpm accounts answer</code>.
            </>
          }
        />
      ) : (
        <Action
          path={`${base}/delete`}
          label="Delete…"
          verb="Delete it"
          does="As Delete my account in the app: every device is told and erases itself the next time it opens Ember. The data is purged in 30 days and can be restored until then."
        />
      )}
      <Action
        path={`${base}/purge`}
        label="Purge now…"
        verb="Erase it for good"
        does="Erases the events, devices, details and recovery copy now, without the 30 days. It cannot be undone. Its devices still erase themselves when they next ask."
      />
    </section>
  )
}

function Received({ device }: { device: DeviceSummary }) {
  if (device.removedAt) return null
  if (device.behind === undefined) return <span className="muted">no receipt yet</span>
  return device.behind ? (
    <span className="chip chip--warn">{device.behind} behind</span>
  ) : (
    <span className="chip chip--good">up to date</span>
  )
}
