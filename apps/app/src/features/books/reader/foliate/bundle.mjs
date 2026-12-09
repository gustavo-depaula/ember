#!/usr/bin/env node
// Wraps both vendored and in-house WebView scripts into TS modules.
//
//   paginator.raw.js  → paginatorScript.ts   (MIT, vendored foliate-js;
//                                              patched in-place via .replace
//                                              for snappier paging + GPU layer)
//   bootstrap.raw.js  → bootstrapScript.ts   (our IIFE that wires foliate +
//                                              highlights + selection + taps)
//
// Both files are loaded as classic `<script>` tags inside the WebView host
// HTML emitted by FoliateReader.tsx. Re-run after editing either:
//
//   node bundle.mjs

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))

// paginatorScript.ts — vendored foliate-js paginator + our patches

const paginatorRaw = readFileSync(join(here, 'paginator.raw.js'), 'utf8')

// Strip ES-module syntax so the script can run as a classic `<script>` inside
// a WebView whose document is `about:blank`. Module scripts get "Script error.
// @0" with CORS masking; classic scripts just run. The only top-level export
// is `export class Paginator`, and the side effect we actually want is the
// `customElements.define(...)` at the bottom, so dropping the `export` is
// sufficient.
//
// We also patch #onTouchMove to bail out (without calling preventDefault) when
// iOS native text selection is active — otherwise every drag of the selection
// handle calls scrollBy and the page wiggles. The line we anchor to is unique
// (the early-return guard for scrolled/pinched mode). Selection-active = a
// non-collapsed Range exists in the iframe's document.
const paginatorSrc = paginatorRaw
  .replace(/^export\s+class\b/m, 'class')
  .replace(
    'if (this.scrolled || state.pinched) return',
    "if (this.scrolled || state.pinched) return; const __sel = e.target && e.target.ownerDocument && e.target.ownerDocument.getSelection && e.target.ownerDocument.getSelection(); if (__sel && __sel.type === 'Range' && !__sel.isCollapsed) return",
  )
  // Snappier page turn: foliate ships 300ms with `easeOutQuad`, which lingers
  // at the tail. 150ms with `easeOutCubic` reads as instantaneous without
  // dropping the in-flight motion cue. Anchor on the unique 3-arg slot of the
  // `animate(...)` call inside the page-scroll path.
  .replace(
    'element[scrollProp], offset, 300, easeOutQuad',
    'element[scrollProp], offset, 150, easeOutCubic',
  )
  // Inject `easeOutCubic` next to the existing `easeOutQuad` definition so
  // the patched `animate(...)` call above has the symbol in scope.
  .replace(
    'const easeOutQuad = x => 1 - (1 - x) * (1 - x)',
    'const easeOutQuad = x => 1 - (1 - x) * (1 - x)\nconst easeOutCubic = x => 1 - (1 - x) * (1 - x) * (1 - x)',
  )
  // Snap each animation frame's scrollLeft to an integer pixel. `animate()`
  // lerps a floating-point offset and writes it straight to `scrollProp`;
  // sub-pixel scrollLeft values force WebKit/Blink to re-rasterize text with
  // a different sub-pixel antialiasing pattern every frame, which reads as
  // shimmery / "low-res image being slid" during the flip. Math.round keeps
  // the layer's text raster identical frame-to-frame, so only the integer
  // translation actually changes — the compositor's job.
  // A chapter arrives as its whole document and loads through `srcdoc`, not as
  // a blob: URL in `src`. The host page has an opaque origin (the WebView loads
  // it with base URL about:blank), so its blobs are blob:null URLs. When the
  // load handler reads `contentDocument` of an iframe that was in the page
  // before it navigated to one, newer Chromium kills the renderer (Android
  // WebView 161: a failed CHECK in binding_security.cc; desktop Chrome 157
  // hangs instead): no book opened on those phones, at any fallback level.
  // A srcdoc document shares the host's origin.
  .replace('this.#iframe.src = src', 'this.#iframe.srcdoc = src')
  .replace(
    'x => element[scrollProp] = x',
    'x => element[scrollProp] = Math.round(x)',
  )
  // Promote #container to a compositor layer so JS-driven scrollLeft writes
  // are GPU-accelerated. Without a layer hint, WebKit re-lays-out the
  // multi-column content on every requestAnimationFrame frame and the page
  // turn reads as low-fps even at the correct duration. `will-change:
  // scroll-position` is the canonical hint; backstop with translateZ(0) for
  // older WebKit versions that don't act on the hint.
  .replace(
    '#container {\n            grid-column: 2 / 5;\n            grid-row: 2;\n            overflow: hidden;\n        }',
    '#container {\n            grid-column: 2 / 5;\n            grid-row: 2;\n            overflow: hidden;\n            will-change: scroll-position;\n            transform: translateZ(0);\n        }',
  )

// biome.json excludes this generated file from both the linter and the
// formatter (the embedded blob is unformattable + contains `${…}` sequences
// that would trip noTemplateCurlyInString). Re-add the exclude there if you
// rename the file.
const paginatorOut = `/**
 * Vendored from foliate-js (https://github.com/johnfactotum/foliate-js) — MIT.
 * See LICENSE.foliate-js. Source kept verbatim in paginator.raw.js; this file
 * is generated by bundle.mjs and contains the same script embedded as a
 * single-line string for injection into a WebView. Do not hand-edit; re-run
 * bundle.mjs after updating paginator.raw.js.
 */
export const paginatorScript = ${JSON.stringify(paginatorSrc)}
`
writeFileSync(join(here, 'paginatorScript.ts'), paginatorOut)
console.log(`wrote paginatorScript.ts (${paginatorOut.length} bytes)`)

// bootstrapScript.ts — our highlights / selection / tap wiring around foliate
//
// A standalone file rather than a template literal in FoliateReader.tsx, so
// comments and strings inside can use backticks freely. It defines
// `window.__foliateInit = (cfg, chapters, idx, frac) => { … }`; the host
// invokes it with one trailing `<script>` after this one loads.

const bootstrapRaw = readFileSync(join(here, 'bootstrap.raw.js'), 'utf8')

// Splice the vendored justif bundle into bootstrap.raw.js's `justifSrc`
// placeholder. It rides inside the bootstrap rather than being its own module
// because each CHAPTER is a separate document (an iframe's srcdoc), so the library
// has to be injected per chapter — bootstrap.raw.js is what builds that HTML.
// JSON.stringify makes it a valid JS string literal; the whole bootstrap is
// stringified again below, which nests cleanly.
const justifRaw = readFileSync(join(here, 'justif.raw.js'), 'utf8')
const bootstrapWithJustif = bootstrapRaw.replace("'__JUSTIF_SRC__'", () => JSON.stringify(justifRaw))
if (bootstrapWithJustif === bootstrapRaw) {
  throw new Error("bundle.mjs: '__JUSTIF_SRC__' placeholder not found in bootstrap.raw.js")
}

// Same exclusion story as paginatorScript.ts — see the note above.
const bootstrapOut = `/**
 * Foliate reader bootstrap. Source lives in bootstrap.raw.js; this file is
 * generated by bundle.mjs and contains the same script embedded as a single-
 * line string for injection into a WebView. Do not hand-edit; re-run
 * bundle.mjs after updating bootstrap.raw.js.
 */
export const bootstrapScript = ${JSON.stringify(bootstrapWithJustif)}
`
writeFileSync(join(here, 'bootstrapScript.ts'), bootstrapOut)
console.log(`wrote bootstrapScript.ts (${bootstrapOut.length} bytes)`)
