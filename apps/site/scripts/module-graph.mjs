// Which of the repository's source files import which, as the build bundled them: what lets a
// deploy tell the pages a code change can reach from those it cannot (src/site/pages.ts).
// Recorded from each environment's bundle as it ends, before Astro renders a page.
import { writeFileSync } from 'node:fs'
import { relative } from 'node:path'
import { repoRoot } from '../seam.mjs'

// A module id as a path from the repository root, or undefined for what is not a source file of
// the repository: a dependency (its version is in pnpm-lock.yaml), a virtual module.
function sourceOf(id) {
  const path = id.split('?')[0]
  if (!path.startsWith(repoRoot) || path.includes('/node_modules/')) return undefined
  return relative(repoRoot, path)
}

/** Writes `{ [file]: files it imports }` to `file` when each bundle ends. */
export function moduleGraph(file) {
  const graph = new Map()
  return {
    name: 'ember:module-graph',
    buildEnd() {
      for (const id of this.getModuleIds()) {
        const from = sourceOf(id)
        if (!from) continue
        const info = this.getModuleInfo(id)
        const to = graph.get(from) ?? new Set()
        for (const dep of [...(info?.importedIds ?? []), ...(info?.dynamicallyImportedIds ?? [])]) {
          const source = sourceOf(dep)
          if (source && source !== from) to.add(source)
        }
        graph.set(from, to)
      }
      writeFileSync(
        file,
        JSON.stringify(Object.fromEntries([...graph].map(([from, to]) => [from, [...to].sort()]))),
      )
    },
  }
}
