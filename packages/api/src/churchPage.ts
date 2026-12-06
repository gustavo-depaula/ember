// Every church's page on the Ember website: the link the API hands out with each church, for other
// directories to credit Ember with. It must stay the one the website builds (apps/site: routes.ts
// `href.church` and `churchLocale`, held equal by a test there), because a partner stores it.

export const siteOrigin = 'https://ember.dpgu.me'

// A church is published in the language of its country: a Brazilian parish is searched for in
// Portuguese, and a page in both languages would only compete with itself.
const portuguese = new Set(['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL'])

export function churchLocale(countryCode: string | null | undefined): 'pt-BR' | 'en-US' {
  return portuguese.has((countryCode ?? '').toUpperCase()) ? 'pt-BR' : 'en-US'
}

export function churchUrl(church: { id: string; countryCode?: string | null }): string {
  const path =
    churchLocale(church.countryCode) === 'pt-BR'
      ? 'pt/horarios-de-missa/igreja'
      : 'mass-times/church'
  return `${siteOrigin}/${path}/${encodeURIComponent(church.id)}/`
}

/** The church with its page's address, as every read of the API gives it. */
export function withUrl<T extends { id: string; countryCode?: string | null }>(
  church: T,
): T & { url: string } {
  return { ...church, url: churchUrl(church) }
}
