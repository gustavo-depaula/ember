import {
  type Catalog,
  type Copy,
  type DayAct,
  type EngineInput,
  type Grant,
  historyStart,
  type Offer,
  offersToday,
  pendingCards,
  redeem,
  type Season,
} from '@ember/holy-cards'
import { useMutation, useQuery } from '@tanstack/react-query'
import { addDays, format, parseISO } from 'date-fns'
import { useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useEventStore } from '@/db/events'
import { getPreference, recordHolyCardCopy, setPreference } from '@/db/repositories'
import { useCompletionRange } from '@/features/plan-of-life/completion'
import { getToday, useToday, useViewedDay } from '@/hooks/useToday'
import { getLiturgicalSeason } from '@/lib/liturgical'
import { loadMissalCalendar } from '@/lib/missal/loaders'
import { useOfRegions, useOfTransfers } from '@/lib/missal/useOfTransfers'

import { lineageOccurrences, liturgicalActs, novenaActs, prayedDayActs, roundActs } from './acts'
import { type HolyCard, useHolyCardCatalog } from './useHolyCards'

const sinceKey = 'holy-cards.since'

/** The day holy cards began for this user: the starter cards date from it. */
async function holyCardsSince(): Promise<string> {
  const stored = await getPreference(sinceKey)
  if (stored) return stored
  const today = format(getToday(), 'yyyy-MM-dd')
  await setPreference(sinceKey, today)
  return today
}

// Each season's two cards: Mass on all its Sundays, and on two thirds of its weekdays.
const seasonCards: Record<Season, { sunday: string; weekday: string }> = {
  advent: { sunday: 'advent_sunday', weekday: 'advent_weekday' },
  christmas: { sunday: 'christmas_sunday', weekday: 'christmas_weekday' },
  lent: { sunday: 'lent_sunday', weekday: 'lent_weekday' },
  easter: { sunday: 'easter_sunday', weekday: 'easter_weekday' },
  ordinary1: { sunday: 'ordinary_time_1_sunday', weekday: 'ordinary_time_1_weekday' },
  ordinary2: { sunday: 'ordinary_time_2_sunday', weekday: 'ordinary_time_2_weekday' },
}

/**
 * The engine's catalog: every drawn card under the door that gives it.
 * `novenas` maps a novena to the cards it is prayed to.
 */
export function holyCardCatalog(
  cards: HolyCard[],
  starters: string[],
  novenas: Record<string, string[]>,
  // The cards a program dated by a rule gives, by round: the Ember days' four, by season.
  rounds: Record<string, string> = {},
  // A devotion → the cards it gives one after another, kept on 20 of 30 days.
  lineages: Record<string, string[]> = {},
): Catalog {
  const drawn = new Set(cards.map((c) => c.id))
  const ifDrawn = (id: string) => (drawn.has(id) ? id : undefined)
  return {
    // A feast's card, by its Mass or its date. Season, Mass-part and object cards
    // name a formulary only for the collect they show; their own doors give them.
    saints: cards
      .filter((c) => c.feast || c.kind === 'moveable')
      .map((c) => ({ id: c.id, celebration: c.proper, day: c.feast })),
    liturgical: cards.filter((c) => c.kind === 'mass' || c.kind === 'object').map((c) => c.id),
    seasons: Object.fromEntries(
      Object.entries(seasonCards).map(([season, { sunday, weekday }]) => [
        season,
        { sunday: ifDrawn(sunday), weekday: ifDrawn(weekday) },
      ]),
    ),
    triduum: ifDrawn('triduum'),
    gaudete: ifDrawn('gaudete'),
    laetare: ifDrawn('laetare'),
    emberDays: Object.fromEntries(Object.entries(rounds).filter(([, card]) => drawn.has(card))),
    // Only the cards drawn so far; a novena naming none of them gives nothing.
    novenas: Object.fromEntries(
      Object.entries(novenas).map(([novena, cards]) => [novena, cards.filter((c) => drawn.has(c))]),
    ),
    // Nothing in the app yet records finishing a book, so that door stays shut.
    books: {},
    lineages: Object.fromEntries(
      Object.entries(lineages)
        .map(([practice, cards]) => [practice, cards.filter((c) => drawn.has(c))] as const)
        .filter(([, cards]) => cards.length > 0),
    ),
    starters: starters.filter((id) => drawn.has(id)),
  }
}

/**
 * What the holy-card rules read: the acts the plan's records hold, the
 * calendar and the cards drawn so far. Undefined while the calendar and the
 * cards load.
 *
 * Cards are won and lapse on the real day (`today`); the day Today's date
 * scrubber looks at (`viewed`) only chooses which day's cards are shown. Judged
 * on a scrubbed day, a novena would take its one-miss allowance before its last
 * day had gone by, and an envelope already lapsed would open again.
 */
function useHolyCardInput(): { input: EngineInput; today: string; viewed: string } | undefined {
  const day = useToday()
  const today = format(day, 'yyyy-MM-dd')
  const viewed = format(useViewedDay(), 'yyyy-MM-dd')
  const holyCards = useHolyCardCatalog()
  const regions = useOfRegions()
  const transfers = useOfTransfers()
  const { data: statics } = useQuery({
    queryKey: ['missal-calendar'],
    queryFn: async () => (await loadMissalCalendar()) ?? null,
    staleTime: Number.POSITIVE_INFINITY,
  })
  const { data: since } = useQuery({
    queryKey: ['holy-cards-since'],
    queryFn: holyCardsSince,
    staleTime: Number.POSITIVE_INFINITY,
  })
  // Far enough back for the day viewed, when it is one gone by.
  const start = useMemo(
    () => historyStart(viewed < today ? viewed : today, transfers),
    [viewed, today, transfers],
  )
  const completions = useCompletionRange(start, today)
  const plan = useEventStore(
    useShallow((s) => ({
      slots: s.slots,
      cursors: s.cursors,
      completions: s.completions,
      completionsByPractice: s.completionsByPractice,
    })),
  )

  // Memoized apart so a completion or a redeem re-runs only the step it changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `today` keys the day; `day` is read from the closure
  const novenas = useMemo(() => novenaActs(plan, day), [plan, today])
  // biome-ignore lint/correctness/useExhaustiveDependencies: `today` keys the day; `day` is read from the closure
  const rounds = useMemo(() => roundActs(plan, day), [plan, today])
  // biome-ignore lint/correctness/useExhaustiveDependencies: `today` keys the day; `day` is read from the closure
  const lineages = useMemo(
    () => lineageOccurrences(plan, day, (d) => getLiturgicalSeason(d, 'of', transfers)),
    [plan, today, transfers],
  )
  const acts = useMemo(
    () => [
      ...liturgicalActs(completions),
      ...prayedDayActs(completions),
      ...novenas.acts,
      ...rounds.acts,
    ],
    [completions, novenas, rounds],
  )
  const catalog = useMemo(
    () =>
      holyCards &&
      holyCardCatalog(
        holyCards.cards,
        holyCards.starters,
        novenas.cards,
        rounds.cards,
        lineages.lineages,
      ),
    [holyCards, novenas, rounds, lineages],
  )

  return useMemo(() => {
    if (!statics || !catalog || !since) return undefined
    const calendar = { statics, regions, transfers }
    const occurrences = lineages.occurrences
    const input = { acts, occurrences, calendar, catalog, firstOpened: since }
    return { input, today, viewed }
  }, [statics, regions, transfers, catalog, since, acts, lineages, today, viewed])
}

/**
 * The holy cards waiting to be redeemed today — sealed envelopes, soonest
 * deadline first. Undefined while the calendar and the cards load.
 */
export function usePendingHolyCards(): Grant[] | undefined {
  const rules = useHolyCardInput()
  const copies = useEventStore((s) => s.holyCards)
  return useMemo(
    () =>
      rules && pendingCards({ ...rules.input, copies: [...copies.values()], today: rules.today }),
    [rules, copies],
  )
}

/**
 * A card today can give: the acts that give it (the Office and a prayed day
 * give the same saint, so they share a line), and how far it has come — still
 * to be won, won and waiting in its envelope, or opened, when `card` is the
 * one it held.
 */
export type TodayCard = {
  acts: DayAct[]
  grant: Grant
  state: 'open' | 'won' | 'redeemed'
  card?: string
}

/**
 * Today's cards, in the order of their acts; `opened` is the card each
 * redeemed grant gave. Pure, so the merging can be read apart from the hooks.
 */
export function todayCards(offers: Offer[], opened: ReadonlyMap<string, string>): TodayCard[] {
  const cards: TodayCard[] = []
  for (const { act, done, grant } of offers) {
    const card = opened.get(grant.id)
    const state = done ? (card ? 'redeemed' : 'won') : 'open'
    const same = cards.find(
      (c) =>
        state === 'open' && c.state === 'open' && c.grant.choice.join() === grant.choice.join(),
    )
    if (same && !grant.drawn) same.acts.push(act)
    else cards.push({ acts: [act], grant, state, card })
  }
  return cards
}

/** The holy cards today's Mass, Office and prayed day give. Undefined while the calendar and the cards load. */
export function useCardsToday(): TodayCard[] | undefined {
  const rules = useHolyCardInput()
  const copies = useEventStore((s) => s.holyCards)
  return useMemo(
    () =>
      rules &&
      todayCards(
        offersToday(rules.input, rules.viewed, [...copies.values()]),
        new Map([...copies.values()].map((c) => [c.grant, c.card])),
      ),
    [rules, copies],
  )
}

/** A day ahead and the holy cards its Mass, Office and prayed day will give. */
export type CardsAhead = { date: string; cards: TodayCard[] }

/**
 * The cards each of the next `days` days will give, tomorrow first, each asked
 * of the rules as today's are. A day that gives none is left out. Undefined
 * while the calendar and the cards load.
 */
export function useCardsAhead(days: number): CardsAhead[] | undefined {
  const rules = useHolyCardInput()
  return useMemo(() => {
    if (!rules) return undefined
    const today = parseISO(rules.viewed)
    return Array.from({ length: days }, (_, i) => format(addDays(today, i + 1), 'yyyy-MM-dd'))
      .map((date) => ({ date, cards: todayCards(offersToday(rules.input, date), new Map()) }))
      .filter((day) => day.cards.length > 0)
  }, [rules, days])
}

/** Redeem an envelope: store its copy for good. `card` is the pick when it offers a choice. */
export function useRedeemHolyCard() {
  return useMutation({
    mutationFn: async ({ grant, card }: { grant: Grant; card?: string }): Promise<Copy> => {
      const today = format(getToday(), 'yyyy-MM-dd')
      const copies = [...useEventStore.getState().holyCards.values()]
      const copy = redeem(grant, today, copies, card)
      await recordHolyCardCopy(copy)
      return copy
    },
  })
}
