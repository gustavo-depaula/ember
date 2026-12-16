import type {
  Announcement,
  AnnouncementRecord,
  AnnouncementStatus,
  CopyLanguage,
  Placement,
} from '@ember/relay/src/announcements'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { call } from '../api'

// Announcements: a card the app shows on opening, at most one a launch, or a card at the head of
// Today's carousel for as long as it runs, to the people its audience picks out. One tied to a
// program (the novena) marks its nights by date and opens tonight's. The relay serves every live one to every app (cached five minutes); the app
// applies the audience on the device, so program and plan rules hold there. A push is aimed only
// by what a device's push token says: its language, platform and version.
//
// `/announcements` is the list; `/announcements/<id>` one announcement, `/announcements/new` a
// new one.

const listKey = ['announcements']
const languages: CopyLanguage[] = ['pt-BR', 'en-US']
const routePresets = [
  { label: 'Christmas novena · program', route: '/practices/christmas-novena/program' },
]
const placementLabel: Record<Placement, string> = {
  card: 'card on opening',
  carousel: 'carousel',
}

const when = (ms: number) =>
  new Date(ms).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })

const idAt = (pathname: string) => pathname.match(/^\/announcements\/([^/]+)/)?.[1]

function go(path: string, set: (pathname: string) => void) {
  history.pushState(null, '', path)
  set(path)
}

export function AnnouncementsPage() {
  const [pathname, setPathname] = useState(location.pathname)
  useEffect(() => {
    const onPop = () => setPathname(location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const list = useQuery({
    queryKey: listKey,
    queryFn: () => call<{ announcements: AnnouncementRecord[] }>('/announcements'),
  })
  const id = idAt(pathname)
  const open = (to: string | undefined) =>
    go(to ? `/announcements/${to}` : '/announcements', setPathname)

  return (
    <div className="usage announcements">
      <header className="top">
        <h1>
          {id ? (
            <a
              href="/announcements"
              onClick={(e) => {
                e.preventDefault()
                open(undefined)
              }}
            >
              Announcements
            </a>
          ) : (
            'Announcements'
          )}
        </h1>
        <span className="spacer" />
        {id ? null : (
          <button type="button" className="primary" onClick={() => open('new')}>
            New announcement
          </button>
        )}
      </header>
      <div className="usage-body">
        {(() => {
          if (list.error) return <p className="error">{list.error.message}</p>
          if (!list.data) return <p className="muted">Reading the announcements…</p>
          if (id === 'new') return <Editor key="new" open={open} />
          if (id) {
            const record = list.data.announcements.find((a) => a.id === id)
            if (!record) return <p className="error">No announcement {id}.</p>
            return <Editor key={`${id}|${record.updatedAt}`} record={record} open={open} />
          }
          return <List announcements={list.data.announcements} open={open} />
        })()}
      </div>
    </div>
  )
}

const statusChip: Record<AnnouncementStatus, string> = {
  live: 'chip chip--good',
  draft: 'chip chip--warn',
  ended: 'chip',
}

function windowOf(a: Announcement): string {
  if (!a.startsAt && !a.endsAt) return 'always'
  return `${a.startsAt ? when(a.startsAt) : '…'} → ${a.endsAt ? when(a.endsAt) : '…'}`
}

function List({
  announcements,
  open,
}: {
  announcements: AnnouncementRecord[]
  open: (id: string) => void
}) {
  if (announcements.length === 0) {
    return (
      <section>
        <p className="muted">No announcement yet.</p>
      </section>
    )
  }
  return (
    <section>
      <table className="ranked">
        <thead>
          <tr>
            <th>Announcement</th>
            <th>Status</th>
            <th>Place</th>
            <th>Window</th>
            <th className="num">Priority</th>
            <th className="num">Shown</th>
            <th className="num">Opened</th>
            <th className="num">Dismissed</th>
            <th className="num">Push</th>
          </tr>
        </thead>
        <tbody>
          {announcements.map((a) => (
            <tr key={a.id} className="clickable" onClick={() => open(a.id)}>
              <td>
                <a
                  href={`/announcements/${a.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    open(a.id)
                  }}
                >
                  {a.content['pt-BR']?.title ?? a.content['en-US']?.title}
                </a>{' '}
                <span className="muted">{a.id}</span>
              </td>
              <td>
                <span className={statusChip[a.status]}>{a.status}</span>
              </td>
              <td>{placementLabel[a.placement]}</td>
              <td>{windowOf(a)}</td>
              <td className="num">{a.priority}</td>
              <td className="num">{a.counts.shown}</td>
              <td className="num">{a.counts.opened}</td>
              <td className="num">{a.counts.dismissed}</td>
              <td className="num">
                {a.pushedAt ? `${a.pushedCount ?? 0} · ${when(a.pushedAt)}` : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="lede">
        The counts are installs that reported each, from the usage counts: shown on opening the app
        (or in the carousel), opened by its button or by tapping it, dismissed with Not now.
      </p>
    </section>
  )
}

// ── The editor ─────────────────────────────────────────────────────────────

type CopyDraft = { label: string; title: string; body: string; action: string }
type Draft = {
  id: string
  placement: Placement
  priority: string
  startsAt: string
  endsAt: string
  image: string
  route: string
  walkPractice: string
  walkStartsOn: string
  walkDays: string
  walkNights: Record<CopyLanguage, string>
  copy: Record<CopyLanguage, CopyDraft>
  languages: CopyLanguage[]
  platforms: ('ios' | 'android')[]
  minVersion: string
  programPractice: string
  programState: 'not-joined' | 'joined' | 'finished'
  planPractice: string
  planHas: 'yes' | 'no'
}

// A datetime-local input speaks the browser's local time, which is the owner's.
function toLocalInput(ms: number | undefined): string {
  if (!ms) return ''
  const d = new Date(ms)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const fromLocalInput = (value: string) => (value ? new Date(value).getTime() : undefined)

function draftOf(a: Announcement | undefined): Draft {
  const copyOf = (language: CopyLanguage): CopyDraft => {
    const copy = a?.content[language]
    return {
      label: copy?.label ?? '',
      title: copy?.title ?? '',
      body: copy?.body ?? '',
      action: copy?.action ?? '',
    }
  }
  const nights = (language: CopyLanguage) => (a?.program?.nights?.[language] ?? []).join('\n')
  return {
    id: a?.id ?? '',
    placement: a?.placement ?? 'card',
    priority: String(a?.priority ?? 0),
    startsAt: toLocalInput(a?.startsAt),
    endsAt: toLocalInput(a?.endsAt),
    image: a?.image ?? '',
    route: a?.route ?? '',
    walkPractice: a?.program?.practice ?? '',
    walkStartsOn: a?.program?.startsOn ?? '',
    walkDays: a?.program ? String(a.program.days) : '',
    walkNights: { 'pt-BR': nights('pt-BR'), 'en-US': nights('en-US') },
    copy: { 'pt-BR': copyOf('pt-BR'), 'en-US': copyOf('en-US') },
    languages: a?.audience.languages ?? [],
    platforms: a?.audience.platforms ?? [],
    minVersion: a?.audience.minVersion ?? '',
    programPractice: a?.audience.program?.practice ?? '',
    programState: a?.audience.program?.state ?? 'not-joined',
    planPractice: a?.audience.plan?.practice ?? '',
    planHas: a?.audience.plan?.has === false ? 'no' : 'yes',
  }
}

// The announcement as the relay will serve it: what is blank is left out. The Worker checks the
// rest and answers with what is wrong.
function announcementOf(d: Draft): Announcement {
  const text = (value: string) => value.trim() || undefined
  const content = Object.fromEntries(
    languages.flatMap((language) => {
      const copy = d.copy[language]
      if (!copy.title.trim() && !copy.body.trim()) return []
      return [
        [
          language,
          {
            label: text(copy.label),
            title: copy.title.trim(),
            body: copy.body.trim(),
            action: text(copy.action),
          },
        ],
      ]
    }),
  )
  const nights = Object.fromEntries(
    languages.flatMap((language) => {
      const lines = d.walkNights[language].split('\n').map((line) => line.trim())
      return lines.some(Boolean) ? [[language, lines]] : []
    }),
  )
  return {
    id: d.id.trim(),
    placement: d.placement,
    priority: Number(d.priority) || 0,
    startsAt: fromLocalInput(d.startsAt),
    endsAt: fromLocalInput(d.endsAt),
    content,
    image: text(d.image),
    route: text(d.route),
    program: d.walkPractice.trim()
      ? {
          practice: d.walkPractice.trim(),
          startsOn: d.walkStartsOn,
          days: Number(d.walkDays) || 0,
          nights: Object.keys(nights).length ? nights : undefined,
        }
      : undefined,
    audience: {
      languages: d.languages.length ? d.languages : undefined,
      platforms: d.platforms.length ? d.platforms : undefined,
      minVersion: text(d.minVersion),
      program: d.programPractice.trim()
        ? { practice: d.programPractice.trim(), state: d.programState }
        : undefined,
      plan: d.planPractice.trim()
        ? { practice: d.planPractice.trim(), has: d.planHas === 'yes' }
        : undefined,
    },
  }
}

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}

function Editor({
  record,
  open,
}: {
  record?: AnnouncementRecord
  open: (id: string | undefined) => void
}) {
  const client = useQueryClient()
  const [draft, setDraft] = useState(() => draftOf(record))
  const set = (patch: Partial<Draft>) => setDraft({ ...draft, ...patch })
  const setCopy = (language: CopyLanguage, patch: Partial<CopyDraft>) =>
    set({ copy: { ...draft.copy, [language]: { ...draft.copy[language], ...patch } } })
  const dirty = JSON.stringify(draft) !== JSON.stringify(draftOf(record))

  // In the list at once, so the editor it reopens as finds it before the list is read again.
  const refresh = (saved: AnnouncementRecord) => {
    client.setQueryData<{ announcements: AnnouncementRecord[] }>(listKey, (list) => ({
      announcements: [saved, ...(list?.announcements ?? []).filter((a) => a.id !== saved.id)],
    }))
    void client.invalidateQueries({ queryKey: listKey })
    if (!record) open(saved.id)
  }
  // Saves what is on screen, then moves it to `status` if asked.
  const save = useMutation({
    mutationFn: async (status?: AnnouncementStatus) => {
      const body = announcementOf(draft)
      const saved = record
        ? await call<AnnouncementRecord>(`/announcements/${record.id}`, body)
        : await call<AnnouncementRecord>('/announcements', body)
      return status && status !== saved.status
        ? call<AnnouncementRecord>(`/announcements/${saved.id}/status`, { status })
        : saved
    },
    onSuccess: refresh,
  })
  const remove = useMutation({
    mutationFn: (id: string) => call(`/announcements/${id}/delete`, {}),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: listKey })
      open(undefined)
    },
  })
  const [confirmDelete, setConfirmDelete] = useState(false)
  const preview = announcementOf(draft)

  return (
    <div className="announce-editor">
      <div className="announce-form">
        <section className="card">
          <div className="fields">
            <label>
              Id
              <input
                value={draft.id}
                disabled={record !== undefined}
                placeholder="christmas-novena-2026"
                onChange={(e) => set({ id: e.target.value.toLowerCase() })}
              />
            </label>
            <label>
              Place
              <select
                value={draft.placement}
                onChange={(e) => set({ placement: e.target.value as Placement })}
              >
                <option value="card">Card on opening (once)</option>
                <option value="carousel">Today's carousel (first; last once tapped)</option>
              </select>
            </label>
            <label>
              Priority
              <input
                type="number"
                value={draft.priority}
                onChange={(e) => set({ priority: e.target.value })}
              />
            </label>
            <span className="announce-status">
              {record ? (
                <span className={statusChip[record.status]}>{record.status}</span>
              ) : (
                <span className="chip">new</span>
              )}
            </span>
            <label>
              Starts (local time)
              <input
                type="datetime-local"
                value={draft.startsAt}
                onChange={(e) => set({ startsAt: e.target.value })}
              />
            </label>
            <label>
              Ends (local time)
              <input
                type="datetime-local"
                value={draft.endsAt}
                onChange={(e) => set({ endsAt: e.target.value })}
              />
            </label>
            <span className="muted announce-hint">Either may be blank: open on that side.</span>
          </div>
        </section>

        {languages.map((language) => (
          <section className="card" key={language}>
            <h3>{language}</h3>
            <div className="fields">
              <label className="wide">
                Label (small capitals over the title)
                <input
                  value={draft.copy[language].label}
                  placeholder={language === 'pt-BR' ? 'Novena de Natal · 16 a 24 dez' : ''}
                  onChange={(e) => setCopy(language, { label: e.target.value })}
                />
              </label>
              <label className="wide">
                Title
                <input
                  value={draft.copy[language].title}
                  onChange={(e) => setCopy(language, { title: e.target.value })}
                />
              </label>
              <label className="wide">
                Body
                <textarea
                  rows={4}
                  value={draft.copy[language].body}
                  onChange={(e) => setCopy(language, { body: e.target.value })}
                />
              </label>
              <label>
                Button
                <input
                  value={draft.copy[language].action}
                  placeholder={language === 'pt-BR' ? 'Começar' : 'Begin'}
                  onChange={(e) => setCopy(language, { action: e.target.value })}
                />
              </label>
            </div>
            <p className="muted">Left blank, this language is never shown it.</p>
          </section>
        ))}

        <section className="card">
          <h3>Where it leads</h3>
          <div className="fields">
            <label className="wide">
              Route (app path the button opens; blank with a program: tonight's day)
              <input
                value={draft.route}
                placeholder="/practices/christmas-novena/program"
                onChange={(e) => set({ route: e.target.value })}
              />
            </label>
            <label>
              Preset
              <select
                value=""
                onChange={(e) => {
                  if (e.target.value) set({ route: e.target.value })
                }}
              >
                <option value="">Choose…</option>
                {routePresets.map((p) => (
                  <option key={p.route} value={p.route}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="wide">
              Image (https URL)
              <input value={draft.image} onChange={(e) => set({ image: e.target.value })} />
            </label>
          </div>
        </section>

        <section className="card">
          <h3>Program it walks through</h3>
          <p className="muted">
            Optional. The app counts the nights from the first date in its own time zone, marks
            those gone, tonight and to come as stars, says tonight's line under them, and opens
            tonight's day.
          </p>
          <div className="fields">
            <label>
              Practice id
              <input
                value={draft.walkPractice}
                placeholder="christmas-novena"
                onChange={(e) => set({ walkPractice: e.target.value })}
              />
            </label>
            <label>
              First day
              <input
                type="date"
                value={draft.walkStartsOn}
                onChange={(e) => set({ walkStartsOn: e.target.value })}
              />
            </label>
            <label>
              Days
              <input
                type="number"
                value={draft.walkDays}
                placeholder="9"
                onChange={(e) => set({ walkDays: e.target.value })}
              />
            </label>
            {languages.map((language) => (
              <label className="wide" key={language}>
                Tonight's line, one a night ({language})
                <textarea
                  rows={5}
                  value={draft.walkNights[language]}
                  placeholder={language === 'pt-BR' ? 'Santo Irineu · Eis que virá o Rei' : ''}
                  onChange={(e) =>
                    set({ walkNights: { ...draft.walkNights, [language]: e.target.value } })
                  }
                />
              </label>
            ))}
          </div>
        </section>

        <section className="card">
          <h3>Audience</h3>
          <p className="muted">Every rule is optional; one left blank lets everyone through.</p>
          <div className="fields">
            <fieldset className="announce-checks">
              <legend>Languages</legend>
              {languages.map((language) => (
                <label key={language}>
                  <input
                    type="checkbox"
                    checked={draft.languages.includes(language)}
                    onChange={() => set({ languages: toggle(draft.languages, language) })}
                  />
                  {language}
                </label>
              ))}
            </fieldset>
            <fieldset className="announce-checks">
              <legend>Platforms</legend>
              {(['ios', 'android'] as const).map((platform) => (
                <label key={platform}>
                  <input
                    type="checkbox"
                    checked={draft.platforms.includes(platform)}
                    onChange={() => set({ platforms: toggle(draft.platforms, platform) })}
                  />
                  {platform}
                </label>
              ))}
            </fieldset>
            <label>
              Minimum app version
              <input
                value={draft.minVersion}
                placeholder="1.4.0"
                onChange={(e) => set({ minVersion: e.target.value })}
              />
            </label>
            <label>
              Program (practice id)
              <input
                value={draft.programPractice}
                placeholder="christmas-novena"
                onChange={(e) => set({ programPractice: e.target.value })}
              />
            </label>
            <label>
              Program state
              <select
                value={draft.programState}
                onChange={(e) => set({ programState: e.target.value as Draft['programState'] })}
              >
                <option value="not-joined">has not started it</option>
                <option value="joined">is in it</option>
                <option value="finished">has finished it</option>
              </select>
            </label>
            <span />
            <label>
              Plan of life (practice id)
              <input
                value={draft.planPractice}
                placeholder="rosary"
                onChange={(e) => set({ planPractice: e.target.value })}
              />
            </label>
            <label>
              In the plan
              <select
                value={draft.planHas}
                onChange={(e) => set({ planHas: e.target.value as Draft['planHas'] })}
              >
                <option value="yes">has it</option>
                <option value="no">does not have it</option>
              </select>
            </label>
          </div>
        </section>

        <div className="announce-actions">
          {save.error ? <p className="error">{save.error.message}</p> : null}
          {remove.error ? <p className="error">{remove.error.message}</p> : null}
          {(() => {
            const pending = save.isPending
            const status = record?.status ?? 'draft'
            return (
              <>
                <button
                  type="button"
                  disabled={pending || (record !== undefined && !dirty)}
                  onClick={() => save.mutate(undefined)}
                >
                  {status === 'draft' ? 'Save draft' : 'Save'}
                </button>
                {status !== 'live' ? (
                  <button
                    type="button"
                    className="primary"
                    disabled={pending}
                    onClick={() => save.mutate('live')}
                  >
                    {dirty ? 'Save and go live' : 'Go live'}
                  </button>
                ) : (
                  <button type="button" disabled={pending} onClick={() => save.mutate('ended')}>
                    {dirty ? 'Save and end' : 'End'}
                  </button>
                )}
                {record?.status === 'draft' ? (
                  <button
                    type="button"
                    className={confirmDelete ? 'reject' : undefined}
                    disabled={remove.isPending}
                    onClick={() =>
                      confirmDelete ? remove.mutate(record.id) : setConfirmDelete(true)
                    }
                    onBlur={() => setConfirmDelete(false)}
                  >
                    {confirmDelete ? 'Delete: sure?' : 'Delete'}
                  </button>
                ) : null}
                {dirty ? <span className="muted">Unsaved changes</span> : null}
              </>
            )
          })()}
        </div>

        {record ? <Push record={record} /> : null}
      </div>

      <aside className="announce-previews">
        {languages.map((language) => (
          <Preview key={language} announcement={preview} language={language} />
        ))}
      </aside>
    </div>
  )
}

// Tonight, counted from the program's first day in the browser's time zone, as the app counts it
// in the phone's.
function nightOf(program: NonNullable<Announcement['program']>, now = new Date()) {
  const [y, m, d] = program.startsOn.split('-').map(Number)
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((today - Date.UTC(y, m - 1, d)) / 86_400_000)
}

// Drawn roughly as the app draws it: centered over a dimmed screen, or as a carousel card.
function Preview({
  announcement,
  language,
}: {
  announcement: Announcement
  language: CopyLanguage
}) {
  const copy = announcement.content[language]
  const program = announcement.program
  const night = program && nightOf(program)
  const tonight = program && night !== undefined ? program.nights?.[language]?.[night] : undefined
  return (
    <figure className="announce-preview">
      <figcaption className="muted">{language}</figcaption>
      <div className="announce-screen">
        {copy ? (
          <div className={`announce-card announce-card--${announcement.placement}`}>
            {announcement.image ? <img src={announcement.image} alt="" /> : null}
            <div className="announce-card-text">
              {copy.label ? <small>{copy.label}</small> : null}
              <h4>{copy.title}</h4>
              <p>{announcement.placement === 'carousel' && tonight ? tonight : copy.body}</p>
              {program && night !== undefined && announcement.placement === 'card' ? (
                <p className="announce-stars">
                  {Array.from({ length: program.days }, (_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: the nights are their order
                    <span key={i} className={i === night ? 'on' : undefined}>
                      {i <= night ? '✦' : '✧'}
                    </span>
                  ))}
                  {tonight ? <em>{tonight}</em> : null}
                </p>
              ) : null}
              {announcement.placement === 'card' ? (
                <>
                  <span className="announce-action">
                    {copy.action ?? (language === 'pt-BR' ? 'Abrir' : 'Open')}
                  </span>
                  <span className="announce-later">
                    {language === 'pt-BR' ? 'Agora não' : 'Not now'}
                  </span>
                </>
              ) : null}
            </div>
          </div>
        ) : (
          <p className="muted">No copy: never shown in {language}.</p>
        )}
      </div>
    </figure>
  )
}

function Push({ record }: { record: AnnouncementRecord }) {
  const client = useQueryClient()
  const reach = useQuery({
    queryKey: ['announcements', record.id, 'reach', record.updatedAt],
    queryFn: () => call<{ reach: number }>(`/announcements/${record.id}/push-reach`),
  })
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [confirming, setConfirming] = useState(false)
  const push = useMutation({
    mutationFn: () =>
      call<{ sent: number; failed: number }>(`/announcements/${record.id}/push`, {
        title: title.trim() || undefined,
        body: body.trim() || undefined,
        confirm: true,
      }),
    onSettled: () => {
      setConfirming(false)
      void client.invalidateQueries({ queryKey: listKey })
    },
  })
  const live = record.status === 'live'

  return (
    <section className="card">
      <h3>Push notification</h3>
      <p className="muted">
        Sends the saved announcement to every device with a push token whose language, platform and
        app version its audience allows, in the copy of each device's language. The program and plan
        rules live on the device and cannot be applied to a push: everyone those rules would leave
        out gets it too.
      </p>
      <p>
        {reach.error ? <span className="error">{reach.error.message}</span> : null}
        {reach.data ? (
          <strong>Reaches {reach.data.reach} devices.</strong>
        ) : (
          <span className="muted">Counting devices…</span>
        )}{' '}
        {record.pushedAt ? (
          <span className="chip chip--warn">
            Already pushed {when(record.pushedAt)} to {record.pushedCount ?? 0}
          </span>
        ) : (
          <span className="muted">Never pushed.</span>
        )}
      </p>
      <div className="fields">
        <label className="wide">
          Title (blank: each language's title; filled: sent to every language as written)
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="wide">
          Body (likewise)
          <textarea rows={2} value={body} onChange={(e) => setBody(e.target.value)} />
        </label>
      </div>
      <div className="announce-actions">
        {push.error ? <p className="error">{push.error.message}</p> : null}
        {push.data ? (
          <span className="chip chip--good">
            Sent {push.data.sent}
            {push.data.failed ? ` · ${push.data.failed} failed` : ''}
          </span>
        ) : null}
        {(() => {
          if (!live) return <span className="muted">Only a live announcement can be pushed.</span>
          if (!confirming) {
            return (
              <button type="button" onClick={() => setConfirming(true)}>
                Send push…
              </button>
            )
          }
          return (
            <>
              <span>
                Send to {reach.data?.reach ?? '?'} devices
                {record.pushedAt ? `, again after ${when(record.pushedAt)}` : ''}? It cannot be
                taken back.
              </span>
              <button
                type="button"
                className="reject"
                disabled={push.isPending}
                onClick={() => push.mutate()}
              >
                {push.isPending ? 'Sending…' : 'Yes, send it'}
              </button>
              <button type="button" className="link" onClick={() => setConfirming(false)}>
                Cancel
              </button>
            </>
          )
        })()}
      </div>
    </section>
  )
}
