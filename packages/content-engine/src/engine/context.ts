import type {
  LiturgicalCalendarForm,
  PsalmRef,
  ReadingReference,
  Transfers,
} from '@ember/liturgical'
import { getLiturgicalSeason } from '@ember/liturgical'
import { getDate, getDay } from 'date-fns'
import type {
  BilingualText,
  ContentLanguage,
  CycleData,
  FlowSection,
  LectioTrackDef,
  LocalizedContent,
  LocalizedText,
  ResolvedProse,
} from '../types'

export type PrayerAsset = {
  title: LocalizedContent
  subtitle?: LocalizedContent
  source?: LocalizedContent
  body: FlowSection[]
}

export type EngineContext = {
  language: string
  contentLanguage: ContentLanguage
  localize: (text: string | { 'en-US'?: string; 'pt-BR'?: string; la?: string }) => BilingualText
  t: (key: string, opts?: Record<string, unknown>) => string
  parsePsalmRef: (ref: number | string) => PsalmRef
  parseTrackEntry: (
    source: 'bible' | 'catechism',
    entry: string,
    bookName: (slug: string) => string,
  ) => ReadingReference[]
  prayers: Record<string, PrayerAsset>
  canticles: Record<string, PrayerAsset>
  prose: Record<string, { 'en-US'?: string; 'pt-BR'?: string }>
  getBookChapterTitle?: (book: string, chapter: string, lang: string) => string | undefined
  loadBookChapterText?: (
    book: string,
    chapter: string,
    lang: string,
  ) => LocalizedContent | undefined
  loadBookChapterTextAsync?: (
    book: string,
    chapter: string,
    lang: string,
  ) => Promise<LocalizedContent | undefined>
  getBookLanguages?: (book: string) => string[]
  /**
   * Make these books' manifests resident before the sync hooks above read
   * them. `resolveFlowAsync` calls it with every book the flow references, so
   * a host that loads manifests lazily never has to pre-warm them itself.
   */
  prepareBooks?: (books: string[]) => Promise<void>
  /** Reader for a practice's own data declarations; defaults to `FlowContext.cycleData[path]`. */
  fetchOwnAsset?: (path: string) => Promise<unknown>
  /**
   * IDs of the ContentSources for bible / ccc / psalmody. The engine never
   * hardcodes source names; it emits an `include` pointing at these ids.
   */
  contentSources: {
    bibleChapter: string
    cccChapter: string
    psalmody: string
  }
}

export type FlowContext = {
  date: Date
  // Wall-clock time for time-of-day dispatch (`hour`, `timeOfDay`). `date` is
  // the logical day — midnight-normalized with the app's 4am cutoff — so its
  // getHours() silently reads 0; callers that resolve hour-mapped selects
  // must pass the real clock here.
  now?: Date
  numbering?: string
  liturgicalCalendar?: LiturgicalCalendarForm
  // Where the reader's Ordinary Form calendar keeps Epiphany, the Ascension
  // and Corpus Christi; absent, the General Calendar's dates.
  ofTransfers?: Transfers
  trackDefs?: Record<string, LectioTrackDef>
  trackState?: Record<string, { current_index: number }>
  cycleData?: Record<string, CycleData>
  programDay?: number
  // The round a program the calendar brings round is on, or the next to come
  // (an Ember season): the host names it, the flow selects on it.
  round?: string
  templateVars?: Record<string, string | LocalizedText>
  resolvedProse?: ResolvedProse
  // Holds both repeat-iteration arrays (RepeatEntry[]) and DataSource load results (arbitrary objects).
  flowData?: Record<string, unknown>
  selectOverrides?: Record<string, string>
  fragments?: Record<string, FlowSection[]>
}

export function getContextValue(context: FlowContext, key: string): string | undefined {
  switch (key) {
    case 'dayOfWeek':
      return String(getDay(context.date))
    case 'dayOfMonth':
      return String(getDate(context.date))
    case 'hour':
      return String((context.now ?? context.date).getHours())
    case 'timeOfDay': {
      const h = (context.now ?? context.date).getHours()
      if (h >= 5 && h < 12) return 'morning'
      if (h >= 12 && h < 17) return 'afternoon'
      if (h >= 17 && h < 21) return 'evening'
      return 'night'
    }
    case 'liturgicalCalendar':
      return context.liturgicalCalendar
    case 'numbering':
      return context.numbering
    case 'programDay':
      return context.programDay !== undefined ? String(context.programDay) : undefined
    case 'dateKey': {
      const m = String(context.date.getMonth() + 1).padStart(2, '0')
      const d = String(context.date.getDate()).padStart(2, '0')
      return `${m}-${d}`
    }
    case 'liturgicalSeason':
      return getLiturgicalSeason(context.date, context.liturgicalCalendar, context.ofTransfers)
    case 'round':
      return context.round
    default:
      return undefined
  }
}

/**
 * Single-segment lookups try flowData → templateVars → getContextValue (so
 * `select.on: 'dayOfWeek'` works). Multi-segment paths walk flowData /
 * templateVars only.
 */
export function resolvePath(context: FlowContext, path: string): unknown {
  if (!path.includes('.')) {
    const direct = context.flowData?.[path]
    if (direct !== undefined) return direct
    const tv = context.templateVars?.[path]
    if (tv !== undefined) return tv
    return getContextValue(context, path)
  }

  const [head, ...rest] = path.split('.')
  if (head === undefined) return undefined
  let value: unknown = context.flowData?.[head] ?? context.templateVars?.[head]

  for (const seg of rest) {
    if (value === null || value === undefined) return undefined
    if (typeof value !== 'object') return undefined
    value = (value as Record<string, unknown>)[seg]
  }

  return value
}

export function lookupMap(map: Record<string, string>, value: string): string | undefined {
  if (value in map) return map[value]
  // Range keys ('6-8'): declaration order, first match wins.
  const num = Number(value)
  if (Number.isNaN(num)) return undefined
  for (const [k, v] of Object.entries(map)) {
    const dash = k.indexOf('-')
    if (dash === -1) continue
    const lo = Number(k.slice(0, dash))
    const hi = Number(k.slice(dash + 1))
    if (!Number.isNaN(lo) && !Number.isNaN(hi) && num >= lo && num <= hi) return v
  }
  return undefined
}

/** Build the substitution vars from a FlowContext: flowData ∪ templateVars (templateVars wins). */
export function composeVars(
  context: FlowContext,
  overlay: Record<string, unknown> = {},
): Record<string, unknown> {
  return {
    ...(context.flowData ?? {}),
    ...(context.templateVars ?? {}),
    ...overlay,
  }
}

// Numbers become strings; everything else (strings, arrays, localized text)
// passes through unchanged, so substitution can pick a localized value's
// language at the point of use and whole-string templates get the raw value.
export function resolveEntryVars(entry: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(entry).map(([k, v]) => [k, typeof v === 'number' ? String(v) : v]),
  )
}

export const bilingualEmpty: BilingualText = { primary: '' }

// A line one language lacks is written as an empty string in the data: the
// reader of that language never sees it, and a companion that has it still does.
export function isAbsent(text: BilingualText): boolean {
  return !text.primary && !text.secondary
}

export function bilingualOf(text: string): BilingualText {
  return { primary: text }
}
