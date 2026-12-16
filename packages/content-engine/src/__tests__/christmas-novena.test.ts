import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { makeContext, makeEngineContext } from '../__fixtures__/engine'
import { type EngineContext, resolveFlowAsync } from '../engine'
import type { ContentLanguage, CycleData, FlowDefinition, RenderedSection } from '../types'

// Every part of a Christmas novena day comes from that day's entry in
// days.json, scores included (a day may carry one, several or none), so a
// missing or misspelled field only shows on the day that has it. Each day is
// resolved here in each language.
const content = join(__dirname, '../../../../content')
const practice = join(content, 'practices/christmas-novena')
const flow = JSON.parse(readFileSync(join(practice, 'flow.json'), 'utf8')) as FlowDefinition
const days = JSON.parse(readFileSync(join(practice, 'data/days.json'), 'utf8')) as CycleData

function engineFor(lang: ContentLanguage): EngineContext {
  return {
    ...makeEngineContext(),
    language: lang,
    contentLanguage: lang,
    localize: (text) => {
      if (typeof text === 'string') return { primary: text }
      return { primary: text[lang] ?? '' }
    },
  }
}

const chantExists = (ref: string) =>
  ['chants', 'chant-hours'].some((dir) =>
    existsSync(join(content, dir, `${ref.replace(/^chant\//, '')}.gabc`)),
  )

const dates = ['16', '17', '18', '19', '20', '21', '22', '23', '24']

describe('the Christmas novena, day by day', () => {
  for (const lang of ['pt-BR', 'en-US'] as const) {
    it.each(
      dates.map((d, i) => [d, i]),
    )(`December %s resolves whole in ${lang}`, async (_, day) => {
      const sections: RenderedSection[] = await resolveFlowAsync(
        flow,
        makeContext({ cycleData: { 'christmas-novena-days': days }, programDay: day }),
        engineFor(lang),
      )
      expect(JSON.stringify(sections)).not.toContain('{{')

      // The Scripture, then the Father, each in this language and whole.
      const prose = sections.flatMap((s) => (s.type === 'prose' ? [s.text.primary] : []))
      expect(prose).toHaveLength(2)
      for (const passage of prose) expect(passage.length).toBeGreaterThan(400)

      const chants = sections.flatMap((s) => (s.type === 'chant' ? [s.ref] : []))
      expect(chants.length).toBeGreaterThanOrEqual(1)
      for (const ref of chants) expect(chantExists(ref), ref).toBe(true)

      for (const s of sections) {
        if (s.type === 'response')
          for (const v of s.verses) expect(v.v?.primary ?? v.r?.primary).toBeTruthy()
        if (s.type === 'meditation' || s.type === 'antiphon') expect(s.text.primary).toBeTruthy()
        if (s.type === 'rubric') expect(s.label.primary).toBeTruthy()
      }
    })
  }
})
