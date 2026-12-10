import {
  lirioProposalJsonSchema,
  lirioProposalSchema,
  type Resolution,
} from '@ember/api/src/moderation'
import { church as churchTable, lirioItem } from '@ember/api/src/schema'
import {
  boundingBox,
  coveringPrefixes,
  haversineKm,
  prefixRanges,
} from '@ember/backend/src/lib/geo'
import { changeState, type LirioRecord, lirioChanges } from '@ember/backend/src/lib/lirio'
import { createD1, fromRow, lit, type Row } from './d1'
import { asRun, type DeskApi, issues, message } from './desk'
import type { Env } from './env'
import { lirioBriefVersion, lirioCaseFile, lirioPrompt, refinePrompt, revisePrompt } from './prompt'
import { type ReviewJob, reviewer } from './reviewer'
import type { LirioDesk, LirioItem, LirioProgress, LirioReview, Run, Seen } from './types'

// The Lírio desk. Lírio Católico's directory grew from the same scrape as ours; each week the
// moderator downloads his copy and uploads it here. Every church of his whose `atualizado` moved
// since the copy before becomes an item: what he changed, set against our church, to carry over or
// skip. Nothing reaches the directory except through the moderation desk's own apply, so the change
// log and undo hold these changes like any other.

// A church of his and one of ours are the same when they stand this close: his import kept the
// scrape's coordinates to 4 decimals (about 10 m).
const sameKm = 0.02
// How far the desk looks for a church of ours that one he added may already be, and for the one a
// new church takes its country and timezone from.
const nearbyKm = 1
const anchorKm = 60
const nearbyLimit = 6
// Statements per D1 batch when an upload writes many rows.
const batchSize = 200
// How the reviewer's runs for this desk are told apart from the moderation desk's when they report.
export const lirioRunPrefix = 'lirio-'

// A review run as `lirio_item.run` holds it.
type RunRecord = {
  id: string
  status: Run['status']
  activity: string[]
  error?: string
  updatedAt: string
}

export function createLirio(
  env: Pick<Env, 'DB' | 'REVIEWER' | 'MODERATION_MODEL'>,
  target: LirioDesk['target'],
  desk: DeskApi,
) {
  const d1 = createD1(env.DB)

  async function load(): Promise<LirioDesk> {
    // Undoing a change on the moderation desk puts the item it carried back in the queue.
    await d1.execute([
      `UPDATE lirio_item SET status = 'pending', settled_at = NULL, change_id = NULL
       WHERE status = 'applied'
         AND change_id IN (SELECT id FROM moderation_change WHERE undone_at IS NOT NULL)`,
    ])
    const [itemRows, [held], settled] = await d1.query(
      "SELECT * FROM lirio_item WHERE status = 'pending' ORDER BY created_at, lirio_id",
      'SELECT COUNT(*) AS n, MAX(updated) AS latest FROM lirio_church',
      "SELECT status, COUNT(*) AS n FROM lirio_item WHERE status != 'pending' GROUP BY status",
    )
    const items = itemRows.map((row) => fromRow(lirioItem, row))
    const ids = [...new Set(items.flatMap((item) => item.churchId ?? []))]
    const [churchRows] = await d1.query(
      `SELECT * FROM church WHERE id IN (${ids.map(lit).join(', ') || "''"})`,
    )
    const churches = new Map(churchRows.map((row) => [row.id as string, fromRow(churchTable, row)]))
    // A church of ours Claude says one he added already is, wherever it stands.
    const named = items.flatMap((item) => {
      const sameAs = (item.review as LirioReview | null)?.proposal.sameAs
      return !item.churchId && sameAs ? [sameAs] : []
    })
    const [namedRows] = await d1.query(
      `SELECT * FROM church WHERE id IN (${named.map(lit).join(', ') || "''"})`,
    )
    const namedById = new Map(namedRows.map((row) => [row.id as string, fromRow(churchTable, row)]))

    // For a church of his we can't name: ours around where he puts it.
    const unplaced = items.filter((item) => {
      const record = item.after as LirioRecord | null
      return !item.churchId && record?.lat !== undefined && record.lng !== undefined
    })
    const around = unplaced.length
      ? await d1.query(
          ...unplaced.map((item) => {
            const { lat, lng } = item.after as Required<LirioRecord>
            return `SELECT * FROM church WHERE ${cells(lat, lng, nearbyKm)}`
          }),
        )
      : []
    const nearby = new Map(
      unplaced.map((item, index) => {
        const { lat, lng } = item.after as Required<LirioRecord>
        const found = around[index]
          .map((row) => fromRow(churchTable, row))
          .map((c) => ({
            church: c,
            distanceKm: Math.round(haversineKm(lat, lng, c.lat, c.lng) * 100) / 100,
          }))
          .filter((n) => n.distanceKm <= nearbyKm)
          .sort((a, b) => a.distanceKm - b.distanceKm)
          .slice(0, nearbyLimit)
        return [item.id, found]
      }),
    )

    return {
      target,
      held: Number(held?.n ?? 0),
      latestEdit: (held?.latest as string | null) ?? undefined,
      items: items.flatMap((item): LirioItem[] => {
        const before = (item.before as LirioRecord | null) ?? undefined
        const after = (item.after as LirioRecord | null) ?? undefined
        const church = item.churchId ? churches.get(item.churchId) : undefined
        const changes = after
          ? lirioChanges(before, after).map((change) => ({
              ...change,
              state: changeState(church, change),
            }))
          : []
        // An edit he took back leaves nothing to decide.
        if (after && changes.length === 0) return []
        const review = (item.review as LirioReview | null) ?? undefined
        const close = nearby.get(item.id) ?? []
        const sameAs = review?.proposal.sameAs
        const claimed =
          sameAs && !close.some((n) => n.church.id === sameAs) && namedById.get(sameAs)
        const place = after ?? before
        return [
          {
            id: item.id,
            lirioId: item.lirioId,
            createdAt: item.createdAt,
            before,
            after,
            church,
            nearby: claimed
              ? [
                  ...close,
                  {
                    church: claimed,
                    distanceKm:
                      Math.round(
                        haversineKm(place?.lat ?? 0, place?.lng ?? 0, claimed.lat, claimed.lng) *
                          100,
                      ) / 100,
                  },
                ]
              : close,
            changes,
            review: review && {
              ...review,
              outdated: review.brief !== lirioBriefVersion || review.edit !== after?.atualizado,
            },
            run: item.run ? asRun(item.run as RunRecord) : undefined,
          },
        ]
      }),
      applied: Number(settled.find((row) => row.status === 'applied')?.n ?? 0),
      skipped: Number(settled.find((row) => row.status === 'skipped')?.n ?? 0),
    }
  }

  // A week's download, as the page read it out of the zip. The first ever only sets the baseline.
  async function upload(records: LirioRecord[]): Promise<LirioDesk & { report: string }> {
    if (records.length < 1000) {
      throw new Error(`The download holds ${records.length} churches; his has some 15,000.`)
    }
    const [heldRows, pendingRows] = await d1.query(
      'SELECT lirio_id, updated, church_id, record FROM lirio_church',
      "SELECT id, lirio_id, before FROM lirio_item WHERE status = 'pending'",
    )
    const held = new Map(heldRows.map((row) => [Number(row.lirio_id), row]))
    const pending = new Map(pendingRows.map((row) => [Number(row.lirio_id), row]))
    const baseline = held.size === 0
    const now = new Date().toISOString()
    const statements: string[] = []
    const counts = { added: 0, changed: 0, removed: 0 }

    const item = (
      lirioId: number,
      churchId: unknown,
      before: LirioRecord | undefined,
      after: LirioRecord | null,
    ): string[] => {
      const open = pending.get(lirioId)
      // A church already waiting keeps the copy it was first compared with; only his latest moves.
      const from = open
        ? ((JSON.parse(open.before as string) as LirioRecord | null) ?? undefined)
        : before
      // An edit only to what we don't take from him (his pin, his neighbourhood), or one he took
      // back, leaves nothing to decide: closed at once, or it would wait unseen on the desk.
      const idle = after !== null && from !== undefined && lirioChanges(from, after).length === 0
      if (open) {
        return [
          idle
            ? `UPDATE lirio_item SET after = ${json(after)}, status = 'skipped',
               settled_at = ${lit(now)} WHERE id = ${lit(open.id as string)}`
            : `UPDATE lirio_item SET after = ${json(after)} WHERE id = ${lit(open.id as string)}`,
        ]
      }
      if (idle) return []
      return [
        `INSERT INTO lirio_item (id, lirio_id, church_id, status, before, after, created_at)
        VALUES (${lit(crypto.randomUUID())}, ${lirioId}, ${lit(churchId ?? null)}, 'pending',
        ${json(before)}, ${json(after)}, ${lit(now)})`,
      ]
    }

    const fresh = records.filter((record) => !held.has(record.id))
    const joined = await joinByPlace(fresh)
    for (const record of records) {
      const prior = held.get(record.id)
      const updated = record.atualizado ?? null
      if (!prior) {
        const churchId = joined.get(record.id) ?? null
        statements.push(
          `INSERT INTO lirio_church (lirio_id, record, updated, church_id)
           VALUES (${record.id}, ${json(record)}, ${lit(updated)}, ${lit(churchId)})`,
        )
        if (!baseline) {
          statements.push(...item(record.id, churchId, undefined, record))
          counts.added++
        }
        continue
      }
      if (prior.updated === updated) continue
      statements.push(
        `UPDATE lirio_church SET record = ${json(record)}, updated = ${lit(updated)}
         WHERE lirio_id = ${record.id}`,
      )
      const edit = item(record.id, prior.church_id, JSON.parse(prior.record as string), record)
      statements.push(...edit)
      if (edit.length > 0) counts.changed++
    }
    const present = new Set(records.map((record) => record.id))
    for (const [lirioId, prior] of held) {
      if (present.has(lirioId)) continue
      statements.push(
        ...item(lirioId, prior.church_id, JSON.parse(prior.record as string), null),
        `DELETE FROM lirio_church WHERE lirio_id = ${lirioId}`,
      )
      counts.removed++
    }
    for (let i = 0; i < statements.length; i += batchSize) {
      await d1.execute(statements.slice(i, i + batchSize))
    }

    const report = baseline
      ? `Took ${records.length} churches as the starting copy. Next week's upload lists what he changed.`
      : `${counts.changed} changed, ${counts.added} added, ${counts.removed} removed since the last upload.`
    return { ...(await load()), report }
  }

  // Ours for each church of his standing where one of ours stands.
  async function joinByPlace(records: LirioRecord[]): Promise<Map<number, string>> {
    const placed = records.filter((r) => r.lat !== undefined && r.lng !== undefined)
    if (placed.length === 0) return new Map()
    const found = await d1.query(
      ...placed.map(
        (r) => `SELECT id, lat, lng FROM church WHERE ${cells(r.lat ?? 0, r.lng ?? 0, sameKm)}`,
      ),
    )
    return new Map(
      placed.flatMap((record, index) => {
        const match = found[index].find(
          (row: Row) =>
            haversineKm(record.lat ?? 0, record.lng ?? 0, row.lat as number, row.lng as number) <=
            sameKm,
        )
        return match ? [[record.id, match.id as string]] : []
      }),
    )
  }

  async function pendingItem(id: string) {
    const [[row]] = await d1.query(
      `SELECT * FROM lirio_item WHERE id = ${lit(id)} AND status = 'pending'`,
    )
    if (!row) throw new Error('That change is no longer waiting. Refresh.')
    return fromRow(lirioItem, row)
  }

  // Say which church of ours a church he added (or one we couldn't place) is.
  async function match(id: string, churchId: string | undefined): Promise<LirioDesk> {
    const found = await pendingItem(id)
    await d1.execute([
      `UPDATE lirio_item SET church_id = ${lit(churchId ?? null)} WHERE id = ${lit(id)}`,
      `UPDATE lirio_church SET church_id = ${lit(churchId ?? null)} WHERE lirio_id = ${found.lirioId}`,
    ])
    return load()
  }

  // Carry an item over: a resolution about our church, or, for a church we don't hold, one that
  // creates it beside the nearest church of ours, whose country and timezone it takes.
  async function apply(
    id: string,
    body: { resolution: Resolution; seen: Seen; churchId?: string },
  ): Promise<LirioDesk> {
    // A church he added that turned out to be one of ours (Claude's `sameAs`): matched, then changed.
    if (body.churchId && !(await pendingItem(id)).churchId) await match(id, body.churchId)
    const found = await pendingItem(id)
    const created = body.resolution.created?.[0]
    const anchor = found.churchId ? undefined : created && (await nearest(created.lat, created.lng))
    const churchId = found.churchId ?? anchor?.id
    if (!churchId) {
      throw new Error(
        created
          ? `No church of ours stands within ${anchorKm} km to take a timezone from.`
          : 'Pick the church of ours this is, or add it as a new church.',
      )
    }
    const seen = anchor ? { [anchor.id]: anchor.updatedAt } : body.seen
    const record = (found.after ?? found.before) as LirioRecord
    const edited = record.atualizado ? `, edited ${record.atualizado.slice(0, 10)}` : ''
    const changeId = await desk.write(
      churchId,
      body.resolution,
      seen,
      `Lírio Católico: ${record.nome}${edited}`,
    )
    // A church created from his record is his from now on: without the link, his next edit to it
    // would come back as a church we don't hold and be added a second time.
    if (anchor) {
      const [[change]] = await d1.query(
        `SELECT json_extract(r.value, '$.after.id') AS id FROM moderation_change m, json_each(m.records) r
         WHERE m.id = ${lit(changeId)} AND json_extract(r.value, '$.before') IS NULL LIMIT 1`,
      )
      if (change?.id) await match(id, change.id as string)
    }
    await settle(id, 'applied', changeId)
    return load()
  }

  // Widening, so a city centre stops at its first few streets.
  async function nearest(lat: number, lng: number) {
    for (const km of [2, 15, anchorKm]) {
      const [rows] = await d1.query(`SELECT * FROM church WHERE ${cells(lat, lng, km)}`)
      const found = rows
        .map((row) => fromRow(churchTable, row))
        .map((c) => ({ c, km: haversineKm(lat, lng, c.lat, c.lng) }))
        .filter((n) => n.km <= km)
        .sort((a, b) => a.km - b.km)[0]?.c
      if (found) return found
    }
    return undefined
  }

  async function skip(id: string): Promise<LirioDesk> {
    await pendingItem(id)
    await settle(id, 'skipped')
    return load()
  }

  async function settle(id: string, status: 'applied' | 'skipped', changeId?: string) {
    await d1.execute([
      `UPDATE lirio_item SET status = ${lit(status)}, settled_at = ${lit(new Date().toISOString())},
       change_id = ${lit(changeId ?? null)} WHERE id = ${lit(id)}`,
    ])
  }

  // Have Claude draft (or, given an instruction, redraft) what one item should do to ours. Hands the
  // item to the moderation desk's reviewer and returns; the draft arrives through `finish`.
  async function review(id: string, instruction?: string) {
    const item = (await load()).items.find((candidate) => candidate.id === id)
    if (!item) throw new Error('That change is no longer waiting. Refresh.')
    if (item.run && item.run.status !== 'failed') return
    const runId = `${lirioRunPrefix}${crypto.randomUUID()}`
    await writeRun(id, { id: runId, status: 'queued', activity: [], updatedAt: now() })
    try {
      const prior = instruction ? item.review : undefined
      const job: ReviewJob = {
        id: runId,
        churchId: `lirio-${item.id}`,
        files: [{ name: 'case.json', text: lirioCaseFile(item, new Date()) }],
        prompt: (() => {
          if (!instruction) return lirioPrompt
          if (prior) return revisePrompt(prior.proposal, instruction, lirioPrompt)
          return `${lirioPrompt}\n\nThe moderator adds:\n\n${instruction}`
        })(),
        resume: prior
          ? { sessionId: prior.sessionId, prompt: refinePrompt(instruction ?? '') }
          : undefined,
        schema: lirioProposalJsonSchema(),
        model: env.MODERATION_MODEL || undefined,
      }
      const response = await reviewer(env as Env).fetch('http://reviewer/runs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job),
      })
      if (!response.ok) throw new Error(`The reviewer refused the item: ${await response.text()}`)
    } catch (error) {
      await updateRun(runId, { status: 'failed', error: message(error) })
    }
  }

  // Every waiting item without a current draft.
  async function reviewAll() {
    for (const item of (await load()).items) {
      if (!item.review || item.review.outdated) await review(item.id)
    }
  }

  async function stop(id: string) {
    const [[row]] = await d1.query(`SELECT run FROM lirio_item WHERE id = ${lit(id)}`)
    const run = row?.run ? (JSON.parse(row.run as string) as RunRecord) : undefined
    if (!run) return
    await d1.execute([`UPDATE lirio_item SET run = NULL WHERE id = ${lit(id)}`])
    if (run.status !== 'failed') {
      await reviewer(env as Env).fetch(`http://reviewer/runs/${run.id}`, { method: 'DELETE' })
    }
  }

  async function progress(): Promise<LirioProgress> {
    const [rows] = await d1.query(
      `SELECT id, run, json_extract(review, '$.reviewedAt') AS reviewed_at FROM lirio_item
       WHERE status = 'pending' AND (run IS NOT NULL OR review IS NOT NULL)`,
    )
    return {
      runs: Object.fromEntries(
        rows.flatMap((row) =>
          row.run ? [[row.id, asRun(JSON.parse(row.run as string) as RunRecord)]] : [],
        ),
      ),
      reviewedAt: Object.fromEntries(
        rows.flatMap((row) => (row.reviewed_at ? [[row.id, row.reviewed_at]] : [])),
      ),
    }
  }

  // The item a run is about, and the run as stored.
  async function byRun(runId: string) {
    const [[row]] = await d1.query(
      `SELECT * FROM lirio_item WHERE json_extract(run, '$.id') = ${lit(runId)}`,
    )
    if (!row) return undefined
    return { item: fromRow(lirioItem, row), run: JSON.parse(row.run as string) as RunRecord }
  }

  // What the reviewer says while a run is under way. False once the run is no longer wanted.
  async function report(runId: string, lines: string[]): Promise<boolean> {
    const found = await byRun(runId)
    if (!found || found.run.status === 'failed') return false
    await updateRun(runId, {
      status: 'running',
      activity: [...found.run.activity, ...lines],
      updatedAt: now(),
    })
    return true
  }

  // How a run ended: with Claude's draft, or with why there is none.
  async function finish(
    runId: string,
    result: { output?: unknown; sessionId?: string; costUsd?: number; error?: string },
  ) {
    const found = await byRun(runId)
    if (!found) return
    const parsed = lirioProposalSchema.safeParse(result.output)
    const error = (() => {
      if (result.error) return result.error
      if (!result.sessionId) return 'The reviewer returned no session.'
      if (!parsed.success) return `Claude's draft doesn't fit the record: ${issues(parsed.error)}`
      return undefined
    })()
    if (error || !parsed.success || !result.sessionId) {
      await updateRun(runId, { status: 'failed', error: error ?? 'The review failed.' })
      return
    }
    const review: LirioReview = {
      proposal: parsed.data,
      sessionId: result.sessionId,
      reviewedAt: now(),
      costUsd: result.costUsd,
      brief: lirioBriefVersion,
      edit: (found.item.after as LirioRecord | null)?.atualizado,
    }
    await d1.execute([
      `UPDATE lirio_item SET review = ${json(review)}, run = NULL WHERE id = ${lit(found.item.id)}`,
    ])
  }

  // Claude's directory search, from our church or from where he puts his.
  async function searchFor(runId: string, query: string) {
    const found = await byRun(runId)
    if (!found) throw new Error('This review was stopped.')
    const { item } = found
    const [[ours]] = item.churchId
      ? await d1.query(`SELECT lat, lng FROM church WHERE id = ${lit(item.churchId)}`)
      : [[]]
    const record = (item.after ?? item.before) as LirioRecord | null
    const point = (() => {
      if (ours) return { lat: ours.lat as number, lng: ours.lng as number }
      if (record?.lat !== undefined && record.lng !== undefined)
        return { lat: record.lat, lng: record.lng }
      return undefined
    })()
    return desk.searchNear(point, query, item.churchId ?? undefined)
  }

  async function writeRun(id: string, run: RunRecord) {
    await d1.execute([`UPDATE lirio_item SET run = ${json(run)} WHERE id = ${lit(id)}`])
  }

  // By run id, so a late report from a run that was stopped and started again changes nothing.
  async function updateRun(runId: string, set: Partial<RunRecord>) {
    const found = await byRun(runId)
    if (!found) return
    await writeRun(found.item.id, { ...found.run, ...set })
  }

  return {
    load,
    upload,
    match,
    apply,
    skip,
    review,
    reviewAll,
    stop,
    progress,
    report,
    finish,
    searchFor,
  }
}

const now = () => new Date().toISOString()

// A JSON column's literal; NULL for a record that isn't there.
function json(value: unknown): string {
  return value === null || value === undefined ? 'NULL' : lit(JSON.stringify(value))
}

// The geohash ranges covering a disc, as a WHERE clause on `church`.
function cells(lat: number, lng: number, km: number): string {
  const precision = km < 0.1 ? 7 : km < 5 ? 5 : km < 20 ? 4 : 3
  const prefixes = coveringPrefixes(boundingBox(lat, lng, km), precision)
  return prefixRanges(prefixes)
    .map(([lo, hi]) => `(geohash >= ${lit(lo)} AND geohash < ${lit(hi)})`)
    .join(' OR ')
}
