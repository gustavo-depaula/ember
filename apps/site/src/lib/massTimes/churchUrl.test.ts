import { churchLocale, churchUrl, siteOrigin } from '@ember/api'
import { describe, expect, it } from 'vitest'
import { href } from '~/routes'

// The API hands every church's page to partner directories, who store it: it must be the page
// this site builds, or every credit they give links to a 404.
describe('the church link the API gives out', () => {
  it('is the page the site builds, in the church’s language', () => {
    for (const [id, countryCode] of [
      ['se-sp', 'BR'],
      ['st-patricks-cathedral-new-york', 'US'],
      ['no-country', null],
    ] as const) {
      expect(churchUrl({ id, countryCode })).toBe(
        new URL(href.church(churchLocale(countryCode), id), siteOrigin).href,
      )
    }
  })
})
