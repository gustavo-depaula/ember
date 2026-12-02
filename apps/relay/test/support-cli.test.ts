import { describe, expect, it } from 'vitest'
import {
  accountKeys,
  newPairingKeys,
  open,
  openRecovery,
  pairingBond,
  randomHex,
  seal,
  sealFor,
} from '../scripts/lib/crypto'
import { foldPlan, planMerge, type Travelling } from '../scripts/lib/plan'

describe('opening an account', () => {
  it('opens the recovery copy a device sealed, to the secret its account id derives from', () => {
    const keeper = newPairingKeys()
    const secret = randomHex(32)
    const copy = sealFor(keeper.publicKey, secret)
    const opened = openRecovery(Buffer.from(keeper.secretKey).toString('hex'), copy)
    expect(opened).toBe(secret)
    expect(accountKeys(opened).account).toBe(accountKeys(secret).account)
    expect(() => openRecovery(randomHex(32), copy)).toThrow()
  })

  it('answers a pairing so the asking device reads the same check and opens the secret', () => {
    const asker = newPairingKeys()
    const support = newPairingKeys()
    const ours = pairingBond(support, asker.publicKey, asker.publicKey)
    const theirs = pairingBond(asker, support.publicKey, asker.publicKey)
    expect(ours.check).toBe(theirs.check)
    expect(open(theirs.key, seal(ours.key, 'the secret'))).toBe('the secret')
  })
})

// Events as an account stores them, with clock ids from `at`, in minutes.
let counter = 0
function event(at: number, payload: Record<string, unknown>): Travelling {
  const t = Date.UTC(2026, 10, 1) + at * 60_000
  return {
    id: `${String(t).padStart(13, '0')}-${(counter++).toString(36).padStart(4, '0')}-testtest`,
    t,
    v: 1,
    e: JSON.stringify(payload),
  }
}
const practice = (at: number, practiceId: string) =>
  event(at, { type: 'PracticeCreated', practiceId })
const slot = (at: number, practiceId: string, slotId: string) =>
  event(at, { type: 'SlotAdded', practiceId, slotKey: `${practiceId}::${slotId}`, enabled: 1 })

describe('merging accounts', () => {
  const older = [
    practice(0, 'practice/rosary'),
    slot(0, 'practice/rosary', 'a-old'),
    practice(1, 'practice/mass'),
    slot(1, 'practice/mass', 'mass-old'),
    practice(2, 'practice/gospel-of-the-day'),
    slot(2, 'practice/gospel-of-the-day', 'gospel'),
    event(3, { type: 'HolyCardRedeemed', cardId: 'card/st-joseph' }),
    event(3, { type: 'DeviceNamed', deviceId: 'old-phone', name: 'iPhone' }),
  ]
  const now = [
    practice(100, 'practice/mass'),
    slot(100, 'practice/mass', 'mass-new'),
    // A second Mass, meant: the same account's slots are left as they are.
    slot(5000, 'practice/mass', 'mass-sunday'),
  ]

  it('brings what the person did, and shows each practice once', () => {
    const plan = planMerge({
      sources: [older],
      target: now,
      aliases: { 'practice/gospel-of-the-day': 'practice/daily-liturgy' },
    })
    expect(plan.brought).toBe(7)
    expect(plan.skipped).toEqual({ deviceEvents: 1, alreadyThere: 0 })
    expect(plan.slotsDeleted).toEqual(['practice/mass::mass-old'])
    expect(plan.folded).toEqual([
      { fromId: 'practice/gospel-of-the-day', toId: 'practice/daily-liturgy' },
    ])
    expect(plan.after).toEqual([
      {
        practiceId: 'practice/daily-liturgy',
        archived: false,
        slots: [{ slotKey: 'practice/gospel-of-the-day::gospel', enabled: true }],
      },
      {
        practiceId: 'practice/mass',
        archived: false,
        slots: [
          { slotKey: 'practice/mass::mass-new', enabled: true },
          { slotKey: 'practice/mass::mass-sunday', enabled: true },
        ],
      },
      {
        practiceId: 'practice/rosary',
        archived: false,
        slots: [{ slotKey: 'practice/rosary::a-old', enabled: true }],
      },
    ])
    // What it writes folds after everything brought, so the tidying is applied last.
    expect(foldPlan([...plan.events, ...now])).toEqual(plan.after)
  })

  it('brings nothing twice', () => {
    const first = planMerge({ sources: [older], target: now, aliases: {} })
    const again = planMerge({ sources: [older], target: [...now, ...first.events], aliases: {} })
    expect(again.brought).toBe(0)
    expect(again.skipped.alreadyThere).toBe(7)
    expect(again.slotsDeleted).toEqual([])
  })
})
