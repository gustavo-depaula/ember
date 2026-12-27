import { describe, expect, it } from 'vitest'

import { useEventStore } from '@/db/events'
import { archivePractice } from '@/db/repositories'
import { renderApp } from '@/test/renderApp'

import { RuleGuide } from '../components/RuleGuide'

const slotsOf = (practiceId: string) =>
  [...useEventStore.getState().slots.values()].filter((s) => s.practice_id === practiceId)

async function openGuide() {
  return renderApp({
    route: '/plan/add',
    routes: [{ pattern: '/plan/add', loader: async () => ({ default: RuleGuide }) }],
  })
}

describe('adding from “Add to the rule”', () => {
  it('asks how the Rosary joins, proposing its own evening hour, and adds it once confirmed', async () => {
    const { screen, user } = await openGuide()
    await user.click(await screen.findByRole('button', { name: /Add .*Rosary.* to your rule/ }))

    await screen.findByTestId('add-time')
    expect(slotsOf('practice/rosary')).toHaveLength(0)
    await user.click(await screen.findByRole('button', { name: 'Add' }))
    await expect.poll(() => slotsOf('practice/rosary')).toHaveLength(1)
    expect(slotsOf('practice/rosary')[0]).toMatchObject({ time: '20:00', enabled: 1 })
  }, 30_000)

  it('adds only the hours of the Office chosen, and takes them back with their slots', async () => {
    const office = 'practice/liturgy-of-the-hours'
    const { screen, user } = await openGuide()
    const add = { name: /Add Liturgy of the Hours to your rule/ }
    await user.click(await screen.findByRole('button', add))
    await user.click(await screen.findByTestId('add-hour-lauds'))
    await user.click(await screen.findByTestId('add-hour-compline'))
    await user.click(await screen.findByRole('button', { name: 'Add 2 hours' }))
    await expect
      .poll(() => slotsOf(office).map((s) => [s.pins?.hour, s.time]))
      .toEqual([
        ['lauds', '06:00'],
        ['compline', '21:00'],
      ])
    const lauds = slotsOf(office)[0].id

    await archivePractice(office)
    await user.click(await screen.findByRole('button', add))
    // Compline, kept before, comes chosen; it is let go this time.
    await user.click(await screen.findByTestId('add-hour-compline'))
    await user.click(await screen.findByRole('button', { name: 'Add 1 hour' }))
    await expect
      .poll(() =>
        slotsOf(office)
          .filter((s) => s.enabled === 1)
          .map((s) => s.id),
      )
      .toEqual([lauds])
  }, 60_000)
})
