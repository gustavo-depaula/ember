import { describe, expect, it } from 'vitest'
import { flow, makeContext, makeEngineContext } from '../../../__fixtures__/engine'
import { resolveFlow } from '../../../engine'
import type { ContentLanguage } from '../../../types'

// The Latin absolution has a ℣/℟ the English one lacks, so the English is ''.
const absolution = flow(
  { type: 'prayer', inline: { 'en-US': '', la: 'Orémus.' } },
  {
    type: 'response',
    verses: [
      {
        v: { 'en-US': '', la: 'Et ne nos indúcas in tentatiónem.' },
        r: { 'en-US': '', la: 'Sed líbera nos a malo.' },
      },
      { v: { 'en-US': 'May he rest in peace.', la: 'Requiéscat in pace.' } },
    ],
  },
)

function resolveIn(primary: ContentLanguage, secondary?: ContentLanguage) {
  return resolveFlow(absolution, makeContext(), {
    ...makeEngineContext(),
    localize: (text) => {
      if (typeof text === 'string') return { primary: text }
      const companion = secondary && text[secondary]
      return { primary: text[primary] ?? '', ...(companion ? { secondary: companion } : {}) }
    },
  })
}

describe('a line one language lacks', () => {
  it('is skipped for a reader of that language', () => {
    expect(resolveIn('en-US')).toEqual([
      { type: 'response', verses: [{ v: { primary: 'May he rest in peace.' } }] },
    ])
  })

  it('stays when the language beside it has the line', () => {
    const [prayer, response] = resolveIn('en-US', 'la')
    expect(prayer).toMatchObject({ text: { primary: '', secondary: 'Orémus.' } })
    expect(response.type === 'response' && response.verses).toHaveLength(2)
  })
})
