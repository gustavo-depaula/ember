/**
 * Hearth v2 catalog & item-manifest shapes.
 *
 * The catalog at `/hearth/v2/catalog.json` is the master index. Every item has
 * a stable global id (e.g. `practice/our-father`, `practice/rosary`, `mass/of/...`)
 * and a content hash for its manifest blob. Manifests in turn reference the
 * actual content blobs by hash. All blobs live at `/hearth/v2/blobs/{ab}/{cd}/{hash}`.
 */

import type { ContentLanguage } from '@ember/content-engine'
import type { LiturgicalAnchor } from '@ember/liturgical'
import type { Tier } from '@/db/schema'
import type { Schedule } from '@/features/plan-of-life/schedule'
import type { FlowDefinition, LocalizedText } from './types'

export type CatalogItemKind =
  | 'practice'
  | 'chapter'
  | 'book'
  | 'mass-formulary'
  | 'mass-lectionary'
  | 'mass-eucharistic-prayer'
  | 'mass-order'
  | 'mass-extra'
  | 'mass-prefaces'
  | 'mass-calendar'
  | 'loth-calendar'
  | 'loth-index'
  | 'loth-parts'
  | 'loth-extras'
  | 'loth-library'
  | 'do-data'
  | 'chant'
  | 'chant-book'
  | 'chant-index'
  | 'chant-bundle'
  | 'collection'
  | 'plan-of-life-template'
  | 'checkup'
  | 'creator'
  | 'author'

export type CreatorRole = 'priest' | 'religious' | 'lay-theologian' | 'bishop' | 'deacon'
export type CreatorLanguage = 'en-US' | 'pt-BR' | 'la'
export type CreatorCharism =
  | 'diocesan'
  | 'dominican'
  | 'franciscan'
  | 'jesuit'
  | 'carmelite'
  | 'opus-dei'
  | 'monastic'
  | 'lay'

export type CatalogEntry = {
  kind: CatalogItemKind
  hash: string
  size: number
  langs?: string[]
  // Per-kind hint metadata used for browse/list rendering without a manifest fetch.
  name?: LocalizedText
  title?: LocalizedText
  description?: LocalizedText
  tags?: string[]
  icon?: string
  category?: string
  author?: LocalizedText
  group?: string
  season?: string
  rite?: string
  rank?: string
  liturgicalColor?: string
  itemCount?: number
  /** Collection items by ref kind (`book`, `practice`, …) — "48 volumes" on the cover. */
  itemCounts?: Partial<Record<string, number>>
  // Book hints for the Books screen (scripts/build-corpus.py: build_books).
  /** Minutes to read the whole book, per language it reads in. */
  minutes?: Record<string, number>
  /** The day each language arrived; the earliest is the book's own. */
  arrived?: Record<string, string>
  /** The Bible books it comments, as the Bible tab ids them (`john`, `1-corinthians`). */
  commentsOn?: string[]
  /** Its author's `author/<id>` entry, without the prefix. */
  authorRef?: string
  /** The work this book is an edition of (`augustine/confessions`), shared by every edition of it. */
  work?: string
  // Author hints (build_authors).
  /** The century most of the author's work was written in; absent for anonymous collections. */
  century?: number
  /** The holy card that gives the author a face. */
  saint?: string
  // Creator-kind hints (populated by build_creators in scripts/build-corpus.py).
  creatorRole?: CreatorRole
  creatorLanguages?: CreatorLanguage[]
  hasQa?: boolean
  // Tile hints: practices marked as prayers draw a holy card (liturgical ones a
  // breviary page) instead of the colored practice card; books and collections
  // name their cover; chapters draw a tract with subtitle and reading time.
  form?: 'prayer'
  liturgical?: boolean
  estimatedMinutes?: number
  // An office's shortest and longest hour, in place of its `hourMinutes`.
  minutesRange?: [number, number]
  duration?: PracticeDuration
  cover?: string
  subtitle?: LocalizedText
  /** A chant's mode, as its book numbers it (`1`–`8`, or a letter for a tonus). */
  mode?: string
  /** A chant's genre: `in` an Introit, `an` an antiphon, … (`ChantGenre`). */
  genre?: string
  /** A chant that is a Mass or Office proper, printed in the Graduale or the Antiphonale. */
  proper?: boolean
  // Praying this practice is Mass or the Office (holy cards); forms carry their
  // group primary's, resolved at build.
  liturgicalAct?: LiturgicalAct
  // Praying this practice is one of the three prayers of a prayed day (holy
  // cards); carried to forms as `liturgicalAct` is.
  dayPrayer?: DayPrayer
  // A former id of a practice merged into another: this entry is that practice
  // published again under the old id, so older apps still open it.
  aliasOf?: string
}

export type LiturgicalAct = 'mass' | 'office'

/**
 * A length the text can't give. `chosen`: as long as the person gives it
 * (mental prayer, a holy hour) — the plan keeps their choice among `choices`.
 * `by-day`: as long as the celebration, which Sundays and holy days of
 * obligation lengthen (Mass).
 */
export type PracticeDuration =
  | { type: 'chosen'; default: number; choices: number[] }
  | { type: 'by-day'; weekday: number; sunday: number }

/**
 * The prayers of a prayed day, which gives what the Office gives: the rosary
 * alone, or the morning offering, a midday prayer (the Angelus, Regina Caeli
 * or the daily liturgy) and the examination of conscience, all three.
 */
export type DayPrayer = 'offering' | 'rosary' | 'midday' | 'examen'

export type Catalog = {
  version: 2
  generated: string
  items: Record<string, CatalogEntry>
}

export type BlobRef = { hash: string; size: number }

export type AlternativeToRef = {
  id: string
  label: LocalizedText
  description: LocalizedText
  // Position in the Form list. Forms without one follow, by label.
  order?: number
}

export type SlotDefault = {
  slotId?: string
  schedule: Schedule
  tier?: Tier
  time?: string
  enabled?: boolean
}

export type LocalizedMessagePool = {
  'en-US'?: string | string[]
  'pt-BR'?: string | string[]
}

export type NotificationsManifest = {
  defaultReminders?: { offset: number }[]
  messages?: LocalizedMessagePool
}

export type ProgramConfig = {
  totalDays: number
  perDayFlows?: string
  progressPolicy: 'continue' | 'wait' | 'restart'
  completionBehavior: 'auto-disable' | 'offer-restart' | 'keep'
  restartThreshold?: number
  /**
   * The last day of a program kept before a feast — its eve, for a novena:
   * 'MM-DD', or days from one of the calendar's moveable anchors. The first
   * day counts back from it.
   */
  ends?: string | { anchor: LiturgicalAnchor; offset: number }
  /**
   * The calendar rule that dates the days of a program the calendar brings
   * round (the Ember days): each round is `totalDays` long and has a key. Its
   * days are never begun or restarted: a day missed stays missed, and the days
   * after it are still offered.
   */
  days?: { type: 'ember-days' }
  /**
   * Kept on the calendar's dates alone, so there is no first day to choose
   * (the Christmas novena). A program dated by `days` is always so.
   */
  fixedDates?: boolean
  /** The cards of a program dated by `days`, by round: given for a round kept whole. */
  holyCard?: Record<string, string>
  /** The line a day shows on the program's page, read from a source on its date. */
  excerpt?: { ref: string; params?: Record<string, unknown> }
}

export type PracticeManifest = {
  id: string
  name: LocalizedText
  subtitle?: LocalizedText
  source?: LocalizedText
  description?: LocalizedText
  history?: LocalizedText
  howToPray?: LocalizedText
  categories?: string[]
  // Minutes to pray it. What a manifest leaves out is counted from its text at
  // build: `estimatedMinutes`, and for an office `hourMinutes` (by option id
  // of its hour select). An office an engine assembles has no text to count:
  // its `hourMinutes` are measured by scripts/measure-hour-minutes.ts.
  // `duration` is for a length no text gives. Read them through
  // `practiceMinutes`.
  estimatedMinutes?: number
  hourMinutes?: Record<string, number>
  duration?: PracticeDuration
  icon?: string
  image?: string
  thumbnail?: string
  flowMode?: 'scroll' | 'step'
  completion?: 'flow-end' | 'manual'
  program?: ProgramConfig
  theme?: 'office'
  // Read with the day's Mass (the daily liturgy): its end also offers "I went
  // to Mass", which marks the Mass instead of this practice.
  followsMass?: boolean
  // Praying this counts as attending Mass or praying the Divine Office (holy
  // cards). Set on a form group's primary; the build gives it to every form.
  liturgicalAct?: LiturgicalAct
  // Praying this is one of the three prayers of a prayed day (holy cards). Set
  // on a form group's primary; the build gives it to every form.
  dayPrayer?: DayPrayer
  // Saint of the Day: the holy cards a new user picks two starters from.
  holyCardStarters?: string[]
  // A novena: the holy card it gives once finished (its saint or feast), or the
  // cards to pick one from for a novena to several (Sts. Peter and Paul). A
  // generic novena ("any saint") names none.
  holyCard?: string | string[]
  alternativeTo?: AlternativeToRef
  // Its languages (`LanguageTraits`): the one it is prayed in by tradition,
  // which the stance "Latin where it is tradition" follows; the ones it can be
  // prayed in, absent all; and which pairings its text has. Set on a form
  // group's primary, a form without its own inherits them at build.
  prayedIn?: ContentLanguage
  languages?: ContentLanguage[]
  parallel?: false | 'la'
  // Flow template vars (`{{rubrics}}`). Forms of one practice share a flow and
  // differ only here, e.g. which Divinum Officium version the breviary follows.
  vars?: Record<string, string>
  pack?: string
  tags?: string[]
  // What search reads beyond the names, by language. Written by the corpus
  // build: `keywords` are the manifest's own plus the collection headings the
  // practice is filed under; `lines` open the prayers its flow words itself.
  search?: {
    keywords?: Partial<Record<string, string[]>>
    lines?: Partial<Record<string, string[]>>
  }
  defaults?: { sortOrder?: number; slots?: SlotDefault[] }
  notifications?: NotificationsManifest
  /** Inline flow — alternative to a separate flow.json hashed into flowHash. */
  flow?: FlowDefinition
  flowHash?: BlobRef
  fragments?: { id: string; hash: string; size: number }[]
  dataHashes?: { name: string; hash: string; size: number }[]
  trackHashes?: { name: string; hash: string; size: number }[]
  perDay?: Record<string, BlobRef>
  images?: { rel: string; hash: string; size: number; mime: string }[]
}

export type ChapterManifest = {
  id: string
  title: LocalizedText
  subtitle?: LocalizedText
  image?: string
  estimatedMinutes?: number
  tags?: string[]
  contentHash?: BlobRef
  prose?: { file: string; lang: string; hash: string; size: number }[]
  images?: { rel: string; hash: string; size: number; mime: string }[]
}

export type TocNode = {
  id: string
  title: LocalizedText
  children?: TocNode[]
  /** Overrides the depth-inferred reading role (part for top-level groups,
   *  section for nested groups, chapter for leaves). The role styles the body's
   *  promoted title — see flattenReadingFlow / promoteFirstHeading. */
  role?: 'part' | 'section' | 'chapter'
  /** Range of point numbers in this chapter, shown in the TOC for books of
   *  numbered maxims (e.g. Escrivá's The Way → "1–46"). */
  pointRange?: { from: number; to: number }
}

// Bundled chapters point at a content-addressed blob in Hearth; external-book
// chapters defer fetching to the referenced producer at runtime. Discriminate
// on `'type' in ref`.
export type ChapterRef = (BlobRef & { format?: 'html' }) | { type: 'external'; url: string }

/**
 * Who made one language's text of a book. A book is one source edition plus
 * the translations made from it; other editions of the same work are other
 * books sharing its `work`.
 */
export type BookEdition = {
  editor?: string
  translator?: string
  /** The language of this book it was translated from (`la`, `es-ES`). */
  from?: string
  year?: number | string
}

export type BookEntry = {
  id: string
  name: LocalizedText
  author?: LocalizedText
  description?: LocalizedText
  composed?: number | string
  languages?: string[]
  /** See CatalogEntry.work. */
  work?: string
  /** Per language. */
  editions?: Record<string, BookEdition>
  toc?: TocNode[]
  image?: string
  style?: BlobRef
  chapters: Record<string, Record<string, ChapterRef>>
  images?: { rel: string; hash: string; size: number; mime: string }[]
  // External books fetch chapters from a third-party site at runtime via a
  // named producer. Presence flips the runtime loader path.
  source?: { type: 'external'; producer: string; homepage: string }
  // Anchor → chapter index. Lets `book/<id>#<anchor>` resolve directly to a
  // chapter without scanning. Producers can compute this implicitly when URL
  // structure encodes anchors; bundled books emit it from heading ids.
  // `element` is the target's DOM id when it differs from the anchor key.
  anchors?: Record<string, { chapter: string; element?: string }>
  // Stemmed inverted index per language, fetched on first in-book search.
  // See scripts/build-corpus.py:build_search_index_for_book for the shape.
  searchIndex?: Record<string, BlobRef>
  /** Languages translated for Ember by language model rather than taken from a published edition. */
  machineTranslated?: string[]
}

export type DataItemManifest = {
  id: string
  data: BlobRef
}

// Divinum Officium dataset index.
// `files` maps a DO file id ('01-25', 'Psalmi/Psalmi major', 'Kalendaria/1960')
// to per-language blob refs, or directly to a blob ref for the
// language-independent datasets (ordinarium, tabulae). The meta item has neither.
export type DoDataItemManifest = {
  id: string
  doCommit: string
} & (
  | { localized: true; files: Record<string, Record<string, BlobRef>> }
  | { localized: false; files: Record<string, BlobRef> }
  | { localized?: undefined; files?: undefined }
)

// A Collection is a structured, hierarchical index. Sections group items by
// purpose (Section → optional Sub-section → Items). The renderer caps visible
// nesting at depth 2; deeper trees are rejected at validation time.
//
// Authors may attach editorial apparatus to each item — rubric, indulgence,
// attribution, context — and weave selective prose blocks (collection prologue,
// section description, in-section prose) where it earns its keep.

export type CollectionProseBody = { body: LocalizedText }

export type CollectionItemAnnotation = {
  rubric?: LocalizedText
  indulgence?: LocalizedText
  attribution?: LocalizedText
  context?: LocalizedText
  recommendedTime?: 'morning' | 'noon' | 'evening' | 'night'
}

export type CollectionItem = {
  ref: string
  label?: LocalizedText
  annotation?: CollectionItemAnnotation
  seeAlso?: string[]
}

export type CollectionTodo = {
  title: LocalizedText
  notes?: LocalizedText
  proposedKind?: 'practice' | 'chapter' | 'book'
  proposedRef?: string
  priority?: 'high' | 'medium' | 'low'
}

export type CollectionBlock =
  | ({ kind: 'item' } & CollectionItem)
  | ({ kind: 'section' } & CollectionSection)
  | { kind: 'prose'; body: CollectionProseBody }
  | ({ kind: 'todo' } & CollectionTodo)

export type CollectionSection = {
  id: string
  title: LocalizedText
  description?: CollectionProseBody
  defaultCollapsed?: boolean
  blocks: CollectionBlock[]
}

export type CollectionItemManifest = {
  id: string
  version?: string
  name?: LocalizedText
  description?: LocalizedText
  languages?: string[]
  tags?: string[]
  icon?: string
  image?: string
  defaults?: { autoSeed?: boolean }
  prologue?: CollectionProseBody
  sections: CollectionSection[]
}

// A plan-of-life template is a starter pack for a rule of life: a set of
// practice refs with their default tier / schedule / time-block, plus a
// manifesto framing the school of holiness it embodies. Adopting a template
// is non-destructive cherry-pick — each checked practice becomes a slot.

/** A real corpus practice the template pins into the rule. */
export type PlanOfLifeTemplatePracticeRef = {
  ref: string
  tier: Tier
  schedule: Schedule
  time?: string
  enabled?: boolean
  /** One sentence on this practice's role in *this* rule — the why/what. */
  note?: LocalizedText
}

/**
 * A practice the tradition genuinely prescribes that the corpus does not host
 * yet (e.g. Lectio Divina, the Franciscan Crown, a praesidium meeting). Shown in
 * the rule for fidelity but NOT adoptable — a content placeholder, never
 * approximated by substituting a different real practice.
 */
export type PlanOfLifeTemplatePlaceholder = {
  placeholder: true
  name: LocalizedText
  tier?: Tier
  /** Human cadence string, since a placeholder carries no Schedule. */
  cadence?: LocalizedText
  /** Optional one-line gloss of what it is. */
  note?: LocalizedText
  icon?: string
}

export type PlanOfLifeTemplatePractice =
  | PlanOfLifeTemplatePracticeRef
  | PlanOfLifeTemplatePlaceholder

export function isTemplatePlaceholder(
  p: PlanOfLifeTemplatePractice,
): p is PlanOfLifeTemplatePlaceholder {
  return 'placeholder' in p && p.placeholder === true
}

export type PlanOfLifeTemplateManifest = {
  id: string
  name: LocalizedText
  /** Short blurb for browse/list rendering. */
  description: LocalizedText
  /** 1–3 paragraphs: what this rule is and who it's for. */
  manifesto: LocalizedText
  attribution?: LocalizedText
  /** Provenance — primary URLs/works the rule of life is drawn from. Markdown links allowed. */
  source?: LocalizedText
  icon?: string
  tags?: string[]
  practices: PlanOfLifeTemplatePractice[]
  /**
   * What the tradition keeps beside its rule (Opus Dei's customs): offered one
   * by one on its page, adopted only when picked.
   */
  customs?: PlanOfLifeTemplatePracticeRef[]
  /** Collection refs (e.g. `collection/carmelite`) to pre-pin alongside the plan. */
  collections?: string[]
}

export type CreatorChannelKind = 'podcast' | 'youtube' | 'rss'
export type CreatorChannelFormat = 'qa' | 'homily' | 'lecture' | 'reflection' | 'news' | 'mixed'

export type CreatorChannel = {
  kind: CreatorChannelKind
  feedUrl?: string
  channelId?: string
  title?: LocalizedText
  format?: CreatorChannelFormat
  /** When true, the article reader renders feed HTML in-app (allowlist). */
  fullText?: boolean
}

export type CreatorManifest = {
  id: string
  name: LocalizedText
  byline?: LocalizedText
  bio: LocalizedText
  avatarHash?: BlobRef
  bannerHash?: BlobRef
  languages: CreatorLanguage[]
  charism?: CreatorCharism
  role?: CreatorRole
  channels: CreatorChannel[]
  links?: { website?: string; donate?: string }
  tags?: string[]
}
