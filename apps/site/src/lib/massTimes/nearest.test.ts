import { describe, expect, it } from 'vitest'
import { type DirectoryChurch, nearestChurches } from './data'

const church = (id: string, lat: number, lng: number) => ({ id, lat, lng }) as DirectoryChurch

// The page lists the nearest churches as a full sort by distance would, ties in the list's order.
function bySorting(of: DirectoryChurch, among: DirectoryChurch[], count = 6) {
  const rad = Math.PI / 180
  return among
    .filter((other) => other.id !== of.id)
    .map((other) => {
      const x = (other.lng - of.lng) * rad * Math.cos(((of.lat + other.lat) / 2) * rad)
      const y = (other.lat - of.lat) * rad
      return { church: other, km: Math.sqrt(x * x + y * y) * 6371 }
    })
    .sort((a, b) => a.km - b.km)
    .slice(0, count)
}

describe('nearestChurches', () => {
  it('picks what sorting every church would', () => {
    let seed = 7
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const among = Array.from({ length: 2000 }, (_, i) =>
      church(`c${i}`, -23.5 + random() / 10, -46.6 + random() / 10),
    )
    for (const of of among.slice(0, 50)) {
      expect(nearestChurches(of, among).map((n) => n.church.id)).toEqual(
        bySorting(of, among).map((n) => n.church.id),
      )
    }
  })

  it('picks what sorting would across a country, sparse and dense, and far north', () => {
    let seed = 11
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const country = [
      // Spread over a country the size of Brazil, with a dense city in it.
      ...Array.from({ length: 1500 }, (_, i) =>
        church(`wide${i}`, -33 + random() * 38, -73 + random() * 39),
      ),
      ...Array.from({ length: 1500 }, (_, i) =>
        church(`city${i}`, -23.6 + random() / 5, -46.7 + random() / 5),
      ),
    ]
    const north = Array.from({ length: 500 }, (_, i) =>
      church(`north${i}`, 64 + random() * 7, 10 + random() * 20),
    )
    for (const among of [country, north]) {
      for (const of of among.filter((_, i) => i % 37 === 0)) {
        expect(nearestChurches(of, among).map((n) => n.church.id)).toEqual(
          bySorting(of, among).map((n) => n.church.id),
        )
      }
    }
  })

  it('keeps the list order among churches at the same spot', () => {
    const here = church('here', 0, 0)
    const twins = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => church(id, 0.01, 0.01))
    expect(nearestChurches(here, [here, ...twins]).map((n) => n.church.id)).toEqual([
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
    ])
  })

  it('finds the few churches of a sparse country however far apart', () => {
    const among = [
      church('a', 10, 10),
      church('b', -30, 60),
      church('c', 45, -100),
      church('d', 10.001, 10),
    ]
    expect(nearestChurches(among[0], among).map((n) => n.church.id)).toEqual(
      bySorting(among[0], among).map((n) => n.church.id),
    )
  })

  it('returns fewer when there are fewer', () => {
    const here = church('here', 0, 0)
    expect(nearestChurches(here, [here, church('a', 1, 1)])).toHaveLength(1)
  })
})
