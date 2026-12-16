#!/usr/bin/env tsx
/**
 * Validate every flow.json + manifest.json under content/practices/ and content/chapters/.
 *
 * Catches the silent-typo class that bit Divinum Officium for years:
 *  - unknown section `type`
 *  - `call.ref` pointing at a fragment that doesn't exist in scope
 *  - `prayer.ref` pointing at a practice id that doesn't exist
 *  - `from:` referencing a key that no resolve/load step provides
 *  - `data:` references in manifest.json without a corresponding file
 *  - missing required fields per section type
 *
 * Run: pnpm tsx scripts/validate-flows.ts
 * Exit code: 0 = clean, 1 = errors found.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { validateGallery as validateGalleryRules } from './validate-flows-rules'

const REPO_ROOT = resolve(__dirname, '..')
const PRACTICES_ROOT = join(REPO_ROOT, 'content', 'practices')
const CONTENT_ROOTS = [PRACTICES_ROOT, join(REPO_ROOT, 'content', 'chapters')]

// Mirrors `canticleRefs` in apps/app/src/content/resolver.ts: the runtime
// resolves these via `resolveCanticle`, so `{type:"prayer", ref:"magnificat"}`
// silently returns undefined and the section disappears at render time.
const CANTICLE_REFS = new Set(['magnificat', 'benedictus', 'nunc-dimittis'])

function collectPracticeIds(): Set<string> {
  const ids = new Set<string>()
  if (!existsSync(PRACTICES_ROOT)) return ids
  for (const name of readdirSync(PRACTICES_ROOT)) {
    const manifestPath = join(PRACTICES_ROOT, name, 'manifest.json')
    if (!existsSync(manifestPath)) continue
    try {
      const m = JSON.parse(readFileSync(manifestPath, 'utf-8')) as { id?: unknown }
      if (typeof m.id === 'string') ids.add(m.id)
    } catch {
      // Malformed manifests are reported by validateManifest below.
    }
  }
  return ids
}

// Matches the `canonicalize(ref, 'practice')` branch in
// apps/app/src/content/contentIndex.ts: strip any leading `kind/` prefix, then
// check the bare id against the practice catalog.
function resolvePrayerRef(ref: string, practiceIds: Set<string>): 'ok' | 'unknown' | 'canticle' {
  const bare = ref.replace(/^[^/]+\//, '')
  if (CANTICLE_REFS.has(bare)) return 'canticle'
  return practiceIds.has(bare) ? 'ok' : 'unknown'
}

const practiceIds = collectPracticeIds()

const BOOKS_ROOT = join(REPO_ROOT, 'content', 'books')

// `{type:"prose", book, chapter}` fails silently: resolve.ts returns [] for a
// chapter it cannot load, and a container left empty is then dropped, so a
// renamed or mistyped chapter deletes content with no error anywhere. Nothing
// else checks these — refIntegrity.test.ts covers `prayer ref` only.
type ProseIssue = { book?: string; chapter?: string }
const bookChapterCache = new Map<string, Set<string> | undefined>()

function chapterIdsFor(bookId: string): Set<string> | undefined {
  if (bookChapterCache.has(bookId)) return bookChapterCache.get(bookId)
  let ids: Set<string> | undefined
  const bookDir = join(BOOKS_ROOT, bookId)
  if (existsSync(join(bookDir, 'book.json'))) {
    ids = new Set<string>()
    for (const name of readdirSync(bookDir)) {
      const langDir = join(bookDir, name)
      if (!statSync(langDir).isDirectory()) continue
      for (const file of readdirSync(langDir)) {
        if (file.endsWith('.md')) ids.add(file.slice(0, -3))
      }
    }
  }
  bookChapterCache.set(bookId, ids)
  return ids
}

function validateProseChapter(obj: ProseIssue, file: string, path: string): Issue[] {
  const { book, chapter } = obj
  // A templated book ({{book}}) is filled from cycle data at runtime.
  if (typeof book !== 'string' || book.includes('{{')) return []
  const found: Issue[] = []
  const chapterIds = chapterIdsFor(book)
  if (!chapterIds) {
    // External books (Escrivá et al.) resolve through a producer, not disk.
    return [
      {
        file,
        path,
        severity: 'warning',
        message: `prose.book="${book}" — no content/books/${book}/book.json; cannot verify its chapters`,
      },
    ]
  }
  if (typeof chapter !== 'string') {
    return [{ file, path, message: `prose missing string \`chapter\` field` }]
  }
  // Templated chapters ({{chapterId}}) are filled from cycle/resolve data at
  // runtime; the literal id is unknown here.
  if (chapter.includes('{{')) return found
  if (!chapterIds.has(chapter)) {
    found.push({
      file,
      path,
      message: `prose.chapter="${chapter}" — book/${book} has no such chapter (renders empty, no error at runtime)`,
    })
  }
  return found
}

type Issue = {
  file: string
  path: string
  message: string
  severity?: 'error' | 'warning'
}
const issues: Issue[] = []

function validateGallery(obj: Record<string, unknown>, file: string, path: string): void {
  for (const issue of validateGalleryRules(obj, file, path)) issues.push(issue)
}

const KNOWN_SECTION_TYPES = new Set([
  'rubric',
  'divider',
  'heading',
  'image',
  'chant',
  'prayer',
  'hymn',
  'canticle',
  'meditation',
  'psalm',
  'response',
  'antiphon',
  'subheading',
  'proper',
  'options',
  'repeat',
  'cycle',
  'psalmody',
  'lectio',
  'prose',
  'select',
  'gallery',
  'holy-card',
  'fragment',
  'call',
  'include',
  'liturgical-color',
  'liturgical-color-scope',
  'celebration-banner',
  'collapsible',
  'section-marker',
  'group',
])

function visit(node: unknown, path: string, ctx: WalkCtx): void {
  if (Array.isArray(node)) {
    node.forEach((item, i) => visit(item, `${path}[${i}]`, ctx))
    return
  }
  if (!node || typeof node !== 'object') return

  const obj = node as Record<string, unknown>
  if (typeof obj.type === 'string') {
    if (!KNOWN_SECTION_TYPES.has(obj.type)) {
      issues.push({
        file: ctx.file,
        path,
        message: `unknown section type "${obj.type}"`,
      })
    }
    if (obj.type === 'fragment' || obj.type === 'call') {
      const ref = obj.ref
      if (typeof ref !== 'string') {
        issues.push({
          file: ctx.file,
          path,
          message: `${obj.type} missing string \`ref\` field`,
        })
      } else if (!ctx.fragmentRefs.has(ref)) {
        issues.push({
          file: ctx.file,
          path,
          message: `${obj.type}.ref="${ref}" — no fragment with that id is defined in this flow`,
        })
      }
    }
    if (obj.type === 'include' && typeof obj.ref !== 'string') {
      issues.push({
        file: ctx.file,
        path,
        message: `include missing string \`ref\` field`,
      })
    }
    // A templated ref ({{chant}}) is filled from cycle data at runtime.
    if (obj.type === 'chant' && typeof obj.ref === 'string' && !obj.ref.includes('{{')) {
      // A score is a chant of its own (content/chants) or a chant of the
      // Hours (content/chant-hours): both are `chant/<id>` in the corpus.
      const id = obj.ref.replace(/^chant\//, '')
      const exists = ['chants', 'chant-hours'].some((dir) =>
        existsSync(join(REPO_ROOT, 'content', dir, `${id}.gabc`)),
      )
      if (!obj.ref.startsWith('chant/') || !exists) {
        issues.push({
          file: ctx.file,
          path,
          message: `chant.ref="${obj.ref}" — no score with that id exists in content/chants/ or content/chant-hours/`,
        })
      }
    }
    if (obj.type === 'prayer' && typeof obj.ref === 'string' && !obj.ref.includes('{{')) {
      const ref = obj.ref
      const status = resolvePrayerRef(ref, ctx.practiceIds)
      if (status === 'unknown') {
        issues.push({
          file: ctx.file,
          path,
          message: `prayer.ref="${ref}" — no practice with that id exists in content/practices/`,
        })
      } else if (status === 'canticle') {
        issues.push({
          file: ctx.file,
          path,
          message: `prayer.ref="${ref}" is a canticle — use type="canticle" instead (the runtime returns undefined for canticle refs typed as "prayer")`,
        })
      }
    }
    // The engine reads a prayer's own words from `inline`; a localized `text`
    // matches no prayer variant and resolves to nothing, so the prayer vanishes
    // from the screen without an error.
    if (
      obj.type === 'prayer' &&
      typeof obj.text === 'object' &&
      !('ref' in obj || 'inline' in obj || 'sections' in obj)
    ) {
      issues.push({
        file: ctx.file,
        path,
        message: 'prayer carries its words in "text" — use "inline" (the runtime drops this block)',
      })
    }
    if (obj.type === 'prose' && typeof obj.book === 'string') {
      for (const issue of validateProseChapter(obj, ctx.file, path)) issues.push(issue)
    }
    if (obj.type === 'gallery') {
      validateGallery(obj, ctx.file, path)
    }
    // A cycle renders only through its sections (the entry becomes their
    // template vars); without them the engine throws while opening the flow.
    if (obj.type === 'cycle' && (typeof obj.data !== 'string' || !Array.isArray(obj.sections))) {
      issues.push({
        file: ctx.file,
        path,
        message: 'cycle requires `data` (string) and `sections` (array)',
      })
    }
    if (obj.type === 'select' && 'from' in obj) {
      if (typeof obj.from !== 'string') {
        issues.push({
          file: ctx.file,
          path,
          message: `select.from must be a string`,
        })
      }
      if (typeof obj.as !== 'string') {
        issues.push({
          file: ctx.file,
          path,
          message: `select.from variant requires \`as\` (string)`,
        })
      }
      if (!Array.isArray(obj.body)) {
        issues.push({
          file: ctx.file,
          path,
          message: `select.from variant requires \`body\` (array)`,
        })
      }
    }
  }

  for (const [k, v] of Object.entries(obj)) {
    visit(v, `${path}.${k}`, ctx)
  }
}

type WalkCtx = {
  file: string
  fragmentRefs: Set<string>
  practiceIds: Set<string>
}

function validateFlow(file: string): void {
  const raw = readFileSync(file, 'utf-8')
  let parsed: Record<string, unknown>
  try {
    parsed = JSON.parse(raw)
  } catch (err) {
    issues.push({
      file,
      path: '$',
      message: `invalid JSON: ${(err as Error).message}`,
    })
    return
  }
  validateFlowBody(parsed, file, '$')
}

/**
 * Validate a flow definition wherever it lives — a standalone flow.json, or
 * inlined under a manifest's `flow` key. `pathPrefix` roots the reported JSON
 * paths; relative paths (fragmentSources) resolve against `file`'s directory,
 * which is the same practice directory either way.
 */
function validateFlowBody(
  parsed: Record<string, unknown>,
  file: string,
  pathPrefix: string,
): void {
  const fragments = (parsed.fragments ?? {}) as Record<string, unknown>
  const fragmentRefs = new Set(Object.keys(fragments))

  // Pull in fragments from external sources listed in `fragmentSources` so that
  // `call.ref` resolution can validate cross-file refs (e.g. mass/flow.json
  // calls fragments defined in mass/fragments/of-rite-bodies.json).
  const sources = parsed.fragmentSources
  if (Array.isArray(sources)) {
    for (let i = 0; i < sources.length; i++) {
      const src = sources[i]
      if (typeof src !== 'string') {
        issues.push({
          file,
          path: `${pathPrefix}.fragmentSources[${i}]`,
          message: 'fragmentSources entry must be a string path',
        })
        continue
      }
      const sourcePath = join(dirname(file), src)
      if (!existsSync(sourcePath)) {
        issues.push({
          file,
          path: `${pathPrefix}.fragmentSources[${i}]`,
          message: `fragmentSources["${src}"] — file not found at ${sourcePath}`,
        })
        continue
      }
      try {
        const sourceParsed = JSON.parse(readFileSync(sourcePath, 'utf-8'))
        const sourceFragments = (sourceParsed?.fragments ?? {}) as Record<string, unknown>
        for (const id of Object.keys(sourceFragments)) fragmentRefs.add(id)
      } catch (err) {
        issues.push({
          file: sourcePath,
          path: '$',
          message: `invalid JSON: ${(err as Error).message}`,
        })
      }
    }
  }

  const ctx: WalkCtx = { file, fragmentRefs, practiceIds }

  if (Array.isArray(parsed.sections)) visit(parsed.sections, `${pathPrefix}.sections`, ctx)
  if (parsed.fragments) visit(parsed.fragments, `${pathPrefix}.fragments`, ctx)
  if (parsed.load) visit(parsed.load, `${pathPrefix}.load`, ctx)
}

function validateManifest(file: string): void {
  const raw = readFileSync(file, 'utf-8')
  let m: Record<string, unknown>
  try {
    m = JSON.parse(raw)
  } catch (err) {
    issues.push({ file, path: '$', message: `invalid JSON: ${(err as Error).message}` })
    return
  }

  if (typeof m.id !== 'string') {
    issues.push({ file, path: '$.id', message: 'manifest.id must be a string' })
  }
  // `flow` is either a path to a sibling flow.json or the flow inline (the shape
  // build-corpus.py prefers). An inline flow gets the same section validation a
  // flow.json would.
  if (m.flow && typeof m.flow === 'object' && !Array.isArray(m.flow)) {
    validateFlowBody(m.flow as Record<string, unknown>, file, '$.flow')
  } else if (m.flow && typeof m.flow !== 'string') {
    issues.push({
      file,
      path: '$.flow',
      message: 'manifest.flow must be a string path or an inline flow object',
    })
  }
  if (m.flow && typeof m.flow === 'string') {
    const flowPath = join(file, '..', m.flow)
    if (!existsSync(flowPath)) {
      issues.push({
        file,
        path: '$.flow',
        message: `manifest.flow="${m.flow}" — file not found at ${flowPath}`,
      })
    }
  }
  if (m.data && typeof m.data === 'object') {
    for (const [key, declaredPath] of Object.entries(m.data as Record<string, string>)) {
      if (typeof declaredPath !== 'string') {
        issues.push({ file, path: `$.data.${key}`, message: 'data path must be a string' })
        continue
      }
      const dataPath = join(file, '..', declaredPath)
      if (!existsSync(dataPath)) {
        issues.push({
          file,
          path: `$.data.${key}`,
          message: `data["${key}"]="${declaredPath}" — file not found at ${dataPath}`,
        })
      }
    }
  }
  // An hour misnamed here is no error at runtime: the practice just falls back
  // to the span of its hours, and the wrong minutes go unnoticed.
  if (m.hourMinutes && typeof m.hourMinutes === 'object' && typeof m.flow === 'string') {
    const flowPath = join(file, '..', m.flow)
    const hours = existsSync(flowPath) ? hourOptionIds(flowPath) : undefined
    for (const hour of Object.keys(m.hourMinutes)) {
      if (hours && !hours.has(hour)) {
        issues.push({
          file,
          path: `$.hourMinutes.${hour}`,
          message: `hourMinutes names "${hour}", not an option of the flow's hour select`,
        })
      }
    }
  }
}

function hourOptionIds(flowPath: string): Set<string> | undefined {
  try {
    const flow = JSON.parse(readFileSync(flowPath, 'utf-8')) as {
      sections?: { type?: string; on?: unknown; pin?: boolean; options?: { id: string }[] }[]
    }
    const select = flow.sections?.find((s) => s.type === 'select' && s.pin && s.on === 'hour')
    return new Set(select?.options?.map((o) => o.id) ?? [])
  } catch {
    // A malformed flow is reported where flows are validated.
    return undefined
  }
}

function walk(dir: string): void {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) {
      walk(full)
      continue
    }
    // Only validate manifest.json that lives inside practices/<id>/ or
    // chapters/<id>/ — other manifest.json files (e.g. book images) follow
    // unrelated conventions.
    if (name === 'manifest.json' && /\/(practices|chapters)\/[^/]+\/manifest\.json$/.test(full)) {
      validateManifest(full)
    }
    if (name === 'flow.json') validateFlow(full)
  }
}

for (const root of CONTENT_ROOTS) {
  if (existsSync(root)) walk(root)
}

const filesByPath = new Map<string, Issue[]>()
for (const i of issues) {
  const arr = filesByPath.get(i.file) ?? []
  arr.push(i)
  filesByPath.set(i.file, arr)
}

const errors = issues.filter((i) => i.severity !== 'warning')
const warnings = issues.filter((i) => i.severity === 'warning')

if (issues.length === 0) {
  console.log('✓ all flows + manifests valid')
  process.exit(0)
}

for (const [file, fileIssues] of filesByPath) {
  const hasError = fileIssues.some((i) => i.severity !== 'warning')
  console.error(`\n${hasError ? '✗' : '⚠'} ${relative(REPO_ROOT, file)}`)
  for (const i of fileIssues) {
    const tag = i.severity === 'warning' ? '[warn]' : '[err] '
    console.error(`    ${tag} at ${i.path}: ${i.message}`)
  }
}
console.error(
  `\n${errors.length} error${errors.length === 1 ? '' : 's'}, ${warnings.length} warning${warnings.length === 1 ? '' : 's'} across ${filesByPath.size} file${filesByPath.size === 1 ? '' : 's'}`,
)
process.exit(errors.length > 0 ? 1 : 0)
