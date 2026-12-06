import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { Partners } from '../../worker/types'
import { call } from '../api'

// The partner directories that send suggestions through the API with a token of their own. Their
// suggestions reach the Mass-times desk under their name, marked crowd or verified. A token is
// shown once, when it is issued: here, or to the partner through a one-time link, which shows it
// once and then holds nothing. One that leaks or is lost is revoked here, and a new one issued.

const partnersKey = ['partners']

const when = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function PartnersPage() {
  const client = useQueryClient()
  const partners = useQuery({
    queryKey: partnersKey,
    queryFn: () => call<Partners>('/partners'),
  })
  const [name, setName] = useState('')
  // The token or link just issued, and for whom: on screen until the page is left.
  const [issued, setIssued] = useState<{ partner: string; token?: string; link?: string }>()
  const [copied, setCopied] = useState(false)
  // A revoke asks once more on the same button, so a stray click cuts no partner off.
  const [confirming, setConfirming] = useState<string>()

  const issue = useMutation({
    mutationFn: ({ partner, asLink }: { partner: string; asLink: boolean }) =>
      call<{ token?: string; link?: string; partners: Partners }>('/partners', {
        partner,
        asLink,
      }),
    onSuccess: ({ token, link, partners: next }, { partner }) => {
      client.setQueryData(partnersKey, next)
      setIssued({ partner, token, link })
      setCopied(false)
      setName('')
    },
  })
  const revoke = useMutation({
    mutationFn: (id: string) => call<Partners>(`/partners/${id}/revoke`, {}),
    onSuccess: (next) => {
      client.setQueryData(partnersKey, next)
      setConfirming(undefined)
    },
  })

  const data = partners.data
  return (
    <div className="usage partners">
      <header className="top">
        <h1>Partners</h1>
      </header>
      <div className="usage-body">
        <section>
          <h2>Issue a token</h2>
          <p className="lede">
            A partner sends it as <code>Authorization: Bearer …</code> with each suggestion; its
            suggestions then carry its name and may be marked verified. Use a short lower-case name:
            it is what the desk shows. A one-time link shows the token to whoever opens it first,
            then never again, and lapses unopened after a week: send the link instead of the token.
          </p>
          <form
            className="partner-form"
            onSubmit={(e) => {
              e.preventDefault()
              const asLink = (e.nativeEvent as SubmitEvent).submitter?.dataset.link === 'yes'
              if (name.trim()) issue.mutate({ partner: name.trim(), asLink })
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value.toLowerCase())}
              placeholder="missas-app"
              aria-label="Partner name"
            />
            <button
              type="submit"
              className="primary"
              data-link="yes"
              disabled={!name.trim() || issue.isPending}
            >
              One-time link
            </button>
            <button type="submit" disabled={!name.trim() || issue.isPending}>
              Show token
            </button>
          </form>
          {issue.error ? <p className="error">{issue.error.message}</p> : null}
          {issued ? (
            <div className="card partner-token">
              <p className="meta">
                {issued.link ? (
                  <>
                    <strong>One-time link for {issued.partner}</strong> · shown only now. It reveals
                    the token once, to whoever opens it first, within a week.
                  </>
                ) : (
                  <>
                    <strong>Token for {issued.partner}</strong> · shown only now: copy it and send
                    it to them over a private channel.
                  </>
                )}
              </p>
              <code>{issued.link ?? issued.token}</code>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard
                      .writeText(issued.link ?? issued.token ?? '')
                      .then(() => setCopied(true))
                  }
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>{' '}
                <button type="button" className="link" onClick={() => setIssued(undefined)}>
                  Done
                </button>
              </div>
            </div>
          ) : null}
        </section>

        <section>
          <h2>Tokens</h2>
          {partners.error ? <p className="error">{partners.error.message}</p> : null}
          {revoke.error ? <p className="error">{revoke.error.message}</p> : null}
          {(() => {
            if (!data) return partners.isPending ? <p className="muted">Loading…</p> : null
            if (data.tokens.length === 0) {
              return <p className="muted">No partner has a token yet.</p>
            }
            return (
              <table className="ranked">
                <thead>
                  <tr>
                    <th>Partner</th>
                    <th className="num">Issued</th>
                    <th>Link</th>
                    <th className="num">Suggestions</th>
                    <th className="num">Verified</th>
                    <th className="num">Accepted</th>
                    <th className="num">Rejected</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {data.tokens.map((t) => {
                    const sent = data.sent[t.partner]
                    const total = sent ? sent.pending + sent.accepted + sent.rejected : 0
                    return (
                      <tr key={t.id} className={t.revokedAt ? 'muted' : undefined}>
                        <td>{t.partner}</td>
                        <td className="num">{when(t.createdAt)}</td>
                        <td>
                          <LinkState link={t.link} />
                        </td>
                        <td className="num">
                          {total}
                          {sent?.pending ? ` (${sent.pending} waiting)` : ''}
                        </td>
                        <td className="num">{sent?.verified ?? 0}</td>
                        <td className="num">{sent?.accepted ?? 0}</td>
                        <td className="num">{sent?.rejected ?? 0}</td>
                        <td className="num">
                          {t.revokedAt ? (
                            <span className="chip chip--bad">revoked {when(t.revokedAt)}</span>
                          ) : (
                            <button
                              type="button"
                              className={confirming === t.id ? 'reject' : undefined}
                              disabled={revoke.isPending}
                              onClick={() =>
                                confirming === t.id ? revoke.mutate(t.id) : setConfirming(t.id)
                              }
                              onBlur={() => setConfirming(undefined)}
                            >
                              {confirming === t.id ? 'Revoke: sure?' : 'Revoke'}
                            </button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )
          })()}
          <p className="lede">
            The counts are every suggestion sent under the partner’s name, by any of its tokens.
          </p>
        </section>
      </div>
    </div>
  )
}

const linkLabels = {
  waiting: (at: string) => ['chip chip--warn', `waiting · until ${when(at)}`],
  opened: (at: string) => ['chip chip--good', `opened ${when(at)}`],
  expired: (at: string) => ['chip chip--bad', `expired ${when(at)}`],
} as const

function LinkState({ link }: { link: Partners['tokens'][number]['link'] }) {
  if (!link) return <span className="muted">—</span>
  const [className, label] = linkLabels[link.state](link.at)
  return <span className={className}>{label}</span>
}
