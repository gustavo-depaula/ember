// An account's log, opened: what it holds, the plan of life it folds to, and how to bring several
// accounts' logs into one. Mirrors the plan's part of the app's fold
// (apps/app/src/db/events/projections.ts): events apply in id order, an id being a hybrid clock
// reading (apps/app/src/db/events/clock.ts), so a log brought in from elsewhere folds in where its
// time puts it.

/** An event as it travels, sealed, through the relay: the app's row, payload as JSON. */
export type Travelling = { id: string; t: number; v: number; e: string }
type Payload = { type: string; [key: string]: unknown }

const payload = (event: Travelling) => JSON.parse(event.e) as Payload
const byId = (a: Travelling, b: Travelling) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)

export type PlanPractice = {
  practiceId: string
  archived: boolean
  slots: { slotKey: string; enabled: boolean }[]
}

export function foldPlan(log: Travelling[]): PlanPractice[] {
  const practices = new Map<string, { archived: boolean }>()
  const slots = new Map<string, { practiceId: string; enabled: boolean }>()
  const each = (practiceId: unknown, change: (slot: { enabled: boolean }) => void) => {
    for (const slot of slots.values()) if (slot.practiceId === practiceId) change(slot)
  }
  for (const event of [...log].sort(byId)) {
    const e = payload(event)
    const practiceId = e.practiceId as string
    switch (e.type) {
      case 'PracticeCreated':
        practices.set(practiceId, { archived: false })
        break
      case 'PracticeArchived':
        if (practices.has(practiceId)) practices.set(practiceId, { archived: true })
        each(practiceId, (slot) => (slot.enabled = false))
        break
      case 'PracticeUnarchived':
        if (practices.has(practiceId)) practices.set(practiceId, { archived: false })
        each(practiceId, (slot) => (slot.enabled = true))
        break
      case 'PracticeDeleted':
        practices.delete(practiceId)
        for (const [key, slot] of slots) if (slot.practiceId === practiceId) slots.delete(key)
        break
      case 'PracticeMerged': {
        const from = practices.get(e.fromId as string)
        if (!from || e.fromId === e.toId) break
        const to = practices.get(e.toId as string)
        if (!to) practices.set(e.toId as string, from)
        else if (!from.archived) to.archived = false
        practices.delete(e.fromId as string)
        for (const slot of slots.values()) {
          if (slot.practiceId === e.fromId) slot.practiceId = e.toId as string
        }
        break
      }
      case 'SlotAdded':
        slots.set(e.slotKey as string, { practiceId, enabled: Boolean(e.enabled) })
        break
      case 'SlotUpdated': {
        const enabled = (e.changes as { enabled?: unknown } | undefined)?.enabled
        const slot = slots.get(e.slotKey as string)
        if (slot && enabled !== undefined) slot.enabled = Boolean(enabled)
        break
      }
      case 'SlotDeleted':
        slots.delete(e.slotKey as string)
        break
    }
  }
  return [...practices]
    .map(([practiceId, { archived }]) => ({
      practiceId,
      archived,
      slots: [...slots]
        .filter(([, slot]) => slot.practiceId === practiceId)
        .map(([slotKey, slot]) => ({ slotKey, enabled: slot.enabled })),
    }))
    .sort(
      (a, b) => Number(a.archived) - Number(b.archived) || a.practiceId.localeCompare(b.practiceId),
    )
}

export type LogSummary = {
  events: number
  first?: number
  last?: number
  types: Record<string, number>
  holyCards: number
  completions: number
  plan: PlanPractice[]
}

export function summarize(log: Travelling[]): LogSummary {
  const types: Record<string, number> = {}
  for (const event of log) {
    const { type } = payload(event)
    types[type] = (types[type] ?? 0) + 1
  }
  const times = log.map((event) => event.t).sort((a, b) => a - b)
  return {
    events: log.length,
    first: times[0],
    last: times.at(-1),
    types,
    holyCards: types.HolyCardRedeemed ?? 0,
    completions: (types.CompletionLogged ?? 0) + (types.CompletionsBatchLogged ?? 0),
    plan: foldPlan(log),
  }
}

export function describePlan(plan: PlanPractice[]): string {
  return plan
    .map(({ practiceId, archived, slots }) => {
      const on = slots.filter((slot) => slot.enabled).length
      const times = slots.length === 1 ? '1 slot' : `${slots.length} slots`
      return `  ${archived ? 'archived' : 'active  '}  ${practiceId.replace(/^practice\//, '')}  (${times}, ${on} on)`
    })
    .join('\n')
}

// Events that describe a device of the account, not the person's prayer: a merged account's
// devices are gone, and would linger in the device list.
const deviceEvents = new Set(['DeviceNamed', 'DeviceRemoved'])

/** A clock reading after every event here, in the app's id format, for events the merge writes. */
function writer(now: number) {
  const tag = [...crypto.getRandomValues(new Uint8Array(4))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
  let counter = 0
  return (): Pick<Travelling, 'id' | 't' | 'v'> => ({
    id: `${String(now).padStart(13, '0')}-${(counter++).toString(36).padStart(4, '0')}-${tag}`,
    t: now,
    v: 1,
  })
}

export type MergePlan = {
  /** What to store in the target: the sources' events it lacks, then the tidying the merge adds. */
  events: Travelling[]
  brought: number
  skipped: { deviceEvents: number; alreadyThere: number }
  /** Slots of a practice that a newer account also has, deleted so the practice shows once. */
  slotsDeleted: string[]
  /** Practices kept under an id the corpus has since merged into another. */
  folded: { fromId: string; toId: string }[]
  before: PlanPractice[]
  after: PlanPractice[]
}

/**
 * Brings `sources` (older accounts of one person) into `target` (the one they use now). The union
 * is safe, an event being stored once by id; two things are tidied after it. A practice set up again
 * in each account would show once per account: of each practice, the slots of the newest account
 * that has it stay, and the older accounts' are deleted (slots within one account are left as they
 * are, a second slot being often meant). A practice under a retired id (`aliases`: former id →
 * current, from the corpus manifests' `formerIds`) is folded into its successor, as the app does
 * on launch.
 */
export function planMerge({
  sources,
  target,
  aliases,
  now = Date.now(),
}: {
  sources: Travelling[][]
  target: Travelling[]
  aliases: Record<string, string>
  now?: number
}): MergePlan {
  const held = new Set(target.map((event) => event.id))
  const brought = new Map<string, Travelling>()
  let deviceSkipped = 0
  let alreadyThere = 0
  for (const event of sources.flat()) {
    if (deviceEvents.has(payload(event).type)) deviceSkipped++
    else if (held.has(event.id)) alreadyThere++
    else brought.set(event.id, event)
  }
  const union = [...brought.values(), ...target]
  const before = foldPlan(union)

  // Each surviving slot's account, newest last: accounts are ordered by their latest event.
  const logs = [...sources, target]
    .map((log) => ({ log, last: Math.max(0, ...log.map((e) => e.t)) }))
    .sort((a, b) => a.last - b.last)
  const accountOf = new Map<string, number>()
  logs.forEach(({ log }, index) => {
    for (const event of log) {
      const e = payload(event)
      if (e.type === 'SlotAdded') accountOf.set(e.slotKey as string, index)
    }
  })
  // The target always counts as newest: it is what the person uses now.
  const targetIndex = logs.findIndex(({ log }) => log === target)
  const rank = (index: number) => (index === targetIndex ? logs.length : index)

  const next = writer(now)
  const tidying: Travelling[] = []
  const slotsDeleted: string[] = []
  for (const practice of before) {
    const ranks = practice.slots.map((slot) => rank(accountOf.get(slot.slotKey) ?? targetIndex))
    const newest = Math.max(...ranks)
    practice.slots.forEach((slot, i) => {
      if (ranks[i] === newest) return
      const slotId = slot.slotKey.slice(slot.slotKey.indexOf('::') + 2)
      const event = {
        type: 'SlotDeleted',
        slotKey: slot.slotKey,
        practiceId: practice.practiceId,
        slotId,
      }
      tidying.push({ ...next(), e: JSON.stringify(event) })
      slotsDeleted.push(slot.slotKey)
    })
  }
  const folded: MergePlan['folded'] = []
  for (const practice of before) {
    const toId = aliases[practice.practiceId]
    if (!toId) continue
    folded.push({ fromId: practice.practiceId, toId })
    tidying.push({
      ...next(),
      e: JSON.stringify({ type: 'PracticeMerged', fromId: practice.practiceId, toId }),
    })
  }

  return {
    events: [...[...brought.values()].sort(byId), ...tidying],
    brought: brought.size,
    skipped: { deviceEvents: deviceSkipped, alreadyThere },
    slotsDeleted,
    folded,
    before,
    after: foldPlan([...union, ...tidying]),
  }
}
