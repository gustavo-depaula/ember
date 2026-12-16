// Two scripts every page can load on demand (the account's code, the chant engraver) keep one
// name from build to build instead of a hash of their contents. A page names them, so a hashed
// name changed every page whenever anything they reach changed (the app's strings, its plan of
// life, its sync), and a deploy rendered and uploaded the whole site for it. The host serves every
// file for a minute (apps/edge), so a fixed name goes stale no longer than a page does; the chunks
// they import keep their hashed names.

/** Source file → the name its chunk is served under, in `_astro/`. */
export const stableChunks = {
  'apps/site/src/personal/account.ts': 'account',
  'apps/site/src/scripts/engrave.ts': 'engrave',
}

/** Names the stable chunks in the browser's bundle, leaving Astro's naming for the rest. */
export function stableChunkNames() {
  return {
    name: 'ember:stable-chunks',
    applyToEnvironment: (environment) => environment.name === 'client',
    outputOptions(options) {
      const named = options.chunkFileNames
      return {
        ...options,
        chunkFileNames(chunk) {
          const path = chunk.facadeModuleId?.split('?')[0]
          const source = path && Object.keys(stableChunks).find((file) => path.endsWith(`/${file}`))
          const stable = source && stableChunks[source]
          if (stable) return `_astro/${stable}.js`
          return typeof named === 'function' ? named(chunk) : named
        },
      }
    },
  }
}
