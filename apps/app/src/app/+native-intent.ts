import { corpusRef, track } from '@/lib/usage'
import { practiceIdFromWebPath } from '@/lib/webLinks'

// The app answers the website's prayer addresses (ios.associatedDomains and
// android.intentFilters in app.json), which are not its own routes: a shared
// `/pt/oracoes/rosary/` opens the Rosary's prayer page.
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }): string {
  const practiceId = practiceIdFromWebPath(path)
  // What the website and shared links bring in: a prayer's web address, or any
  // web link. The app's own scheme opens here too (the dev client), and is not
  // a link from outside.
  if (practiceId || /^https?:/.test(path)) {
    const id = corpusRef(practiceId, 'practice')
    track('link_opened', { start: initial ? 'cold' : 'warm', ...(id ? { id } : {}) })
  }
  if (!practiceId) return path
  const prayer = `/pray/${encodeURIComponent(practiceId)}`
  // Every tab holds this route. With no tab open yet the router would take the
  // first by name, (bible), which a phone doesn't have: it fell back to Today's
  // own page and the link was lost. A link to a running app stays in its tab.
  return initial ? `/(tabs)/(today)${prayer}` : prayer
}
