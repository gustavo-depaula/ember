import { expect, it } from 'vitest'

import { redirectSystemPath } from '@/app/+native-intent'
import { renderApp } from '@/test/renderApp'
import { currentPath } from '@/test/router-fake'

const routes = [
  {
    pattern: '/pray/[practiceId]',
    loader: () =>
      import(
        '@/app/(tabs)/(today,you,search,prayers,bible,library,saints,calendar)/pray/[practiceId]'
      ),
  },
  {
    pattern: '/practices/[manifestId]/program',
    loader: () =>
      import(
        '@/app/(tabs)/(today,you,search,prayers,bible,library,saints,calendar)/practices/[manifestId]/program'
      ),
  },
]

it("a novena's web link opens its page of days, with today's marked among them", async () => {
  const { screen } = await renderApp({
    route: redirectSystemPath({ path: '/pt/oracoes/christmas-novena/', initial: false }),
    fixtures: { now: '2026-12-20' },
    routes,
  })
  expect(await screen.findByRole('button', { name: /^V, .*, today$/ })).toBeInTheDocument()
  expect(screen.getAllByRole('button', { name: /^[IVX]+, / })).toHaveLength(9)
  expect(currentPath()).toBe('/practices/christmas-novena/program')
}, 20_000)

it('a link that launches the app names the Today tab, which every device has', () => {
  expect(redirectSystemPath({ path: '/prayers/rosary/', initial: true })).toBe(
    '/(tabs)/(today)/pray/rosary',
  )
})

it('a joined novena lists today among its days', async () => {
  const { screen } = await renderApp({
    route: '/practices/christmas-novena/program',
    fixtures: { now: '2026-12-20', enableSlotKeys: ['practice/christmas-novena::1'] },
    routes,
  })
  expect(await screen.findAllByRole('button', { name: /^[IVX]+, / })).toHaveLength(9)
}, 20_000)

it('a day opened to be read is headed by its place in the novena, not by today', async () => {
  const { screen } = await renderApp({
    route: '/pray/christmas-novena?programDay=2&read=1',
    fixtures: { now: '2026-12-20' },
    routes,
  })
  expect(await screen.findByText('day 3 of 9')).toBeInTheDocument()
  expect(screen.queryByText(/december 20/)).not.toBeInTheDocument()
}, 20_000)
