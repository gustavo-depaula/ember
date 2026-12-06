// Decides how much of the website a deploy has to render, by comparing what is
// about to be built with the state of the last published build.
//
//   node plan-build.mjs plan <state.json> <catalog.json> <plan.json>
//     writes plan.json: what the build compares each page with (src/site/pages.ts).
//   node plan-build.mjs state <plan.json> <state.json>
//     writes the state to publish once the upload has succeeded.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const readJson = (file) => JSON.parse(readFileSync(file, 'utf-8'))

// The share cards are photographs of pages, kept while the page is byte for byte the same; this is
// the rest of what makes the photograph.
function cardsCode() {
  return execFileSync('git', ['rev-parse', 'HEAD:apps/site/scripts/share-cards.mjs'], {
    encoding: 'utf-8',
  }).trim()
}

// Everything the dated liturgy pages (Mass, Office, calendar) are made of besides the
// code: all content but the books, which they never show, and the corpus builder.
// A book's translation, the usual commit, leaves these pages as they were.
function liturgyInputs() {
  const content = execFileSync('git', ['ls-tree', 'HEAD', 'content/'], { encoding: 'utf-8' })
    .split('\n')
    .filter((line) => line && !line.endsWith('\tcontent/books'))
  const builder = execFileSync('git', ['rev-parse', 'HEAD:scripts'], { encoding: 'utf-8' }).trim()
  return createHash('sha256')
    .update(JSON.stringify([content, builder]))
    .digest('hex')
}

const bookHashes = (catalogFile) =>
  Object.fromEntries(
    Object.entries(readJson(catalogFile).items)
      .filter(([, entry]) => entry.kind === 'book')
      .map(([id, entry]) => [id, entry.hash]),
  )

const [command, ...args] = process.argv.slice(2)

if (command === 'plan') {
  const [stateFile, catalogFile, planFile] = args
  const state = existsSync(stateFile) ? readJson(stateFile) : undefined
  const base = dirname(planFile)
  const cards = cardsCode()
  writeFileSync(
    planFile,
    JSON.stringify({
      books: bookHashes(catalogFile),
      liturgyInputs: liturgyInputs(),
      // Holds each page the last deploy published with what it was made of (`pagesToRender`),
      // read from apps/site.
      stateFile: resolve(stateFile),
      cardsCode: cards,
      cards: state?.cardsCode === cards ? state.cards : {},
      keptPagesFile: join(base, 'kept-pages.txt'),
      cardsFile: join(base, 'cards.json'),
      digestsFile: join(base, 'digests.json'),
      graphFile: join(base, 'module-graph.json'),
    }),
  )
  console.log(
    state?.pages
      ? `[plan] comparing with the ${Object.keys(state.pages).length} pages of the last deploy`
      : '[plan] no earlier deploy to compare with: rendering every page',
  )
} else if (command === 'state') {
  const [planFile, stateFile] = args
  const plan = readJson(planFile)
  writeFileSync(
    stateFile,
    JSON.stringify({
      cardsCode: plan.cardsCode,
      cards: readJson(plan.cardsFile),
      pages: existsSync(plan.digestsFile) ? readJson(plan.digestsFile) : {},
    }),
  )
} else {
  throw new Error('usage: plan-build.mjs plan|state ...')
}
