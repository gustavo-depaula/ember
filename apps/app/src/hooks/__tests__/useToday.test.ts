import { act, renderHook } from '@testing-library/react'
import { format } from 'date-fns'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useDayChoice, useToday } from '../useToday'

const dayOf = (date: Date) => format(date, 'yyyy-MM-dd')

describe('useToday', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('moves to the next day at 4am while the app stays open', () => {
    vi.setSystemTime(new Date(2026, 9, 4, 23, 50))
    const { result } = renderHook(() => useToday())
    expect(dayOf(result.current)).toBe('2026-10-04')

    // Past midnight is still last night.
    act(() => {
      vi.advanceTimersByTime(60 * 60_000)
    })
    expect(dayOf(result.current)).toBe('2026-10-04')

    act(() => {
      vi.advanceTimersByTime(4 * 60 * 60_000)
    })
    expect(dayOf(result.current)).toBe('2026-10-05')
  })

  it('catches up when the app returns to the foreground', () => {
    vi.setSystemTime(new Date(2026, 9, 4, 22, 0))
    const { result } = renderHook(() => useToday())

    // Backgrounded overnight: the clock moves but no timer fires.
    vi.setSystemTime(new Date(2026, 9, 5, 8, 0))
    expect(dayOf(result.current)).toBe('2026-10-04')

    act(() => {
      document.dispatchEvent(new Event('visibilitychange'))
    })
    expect(dayOf(result.current)).toBe('2026-10-05')
  })
})

// Puts the app in the background or brings it back, as react-native-web's
// AppState reads it in tests.
function setVisible(visible: boolean) {
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    get: () => (visible ? 'visible' : 'hidden'),
  })
  document.dispatchEvent(new Event('visibilitychange'))
}

describe('useDayChoice', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    setVisible(true)
    vi.useRealTimers()
  })

  it('lapses back to today when the day turns', () => {
    vi.setSystemTime(new Date(2026, 11, 23, 21, 0))
    const { result } = renderHook(() => useDayChoice<string>())
    act(() => result.current[1]('2026-12-24'))
    expect(result.current[0]).toBe('2026-12-24')

    // Before the 4am cutoff it is still the day the choice was made on.
    act(() => {
      vi.advanceTimersByTime(6 * 60 * 60_000)
    })
    expect(result.current[0]).toBe('2026-12-24')

    act(() => {
      vi.advanceTimersByTime(60 * 60_000)
    })
    expect(result.current[0]).toBeUndefined()
  })

  it('lapses when the app returns after days in the background', () => {
    vi.setSystemTime(new Date(2026, 11, 24, 10, 0))
    const { result } = renderHook(() => useDayChoice<string>())
    act(() => result.current[1]('2026-12-24'))

    act(() => setVisible(false))
    vi.setSystemTime(new Date(2026, 11, 26, 9, 0))
    act(() => setVisible(true))
    expect(result.current[0]).toBeUndefined()
  })

  it('lapses after a long stay away on the same day, but not a short one', () => {
    vi.setSystemTime(new Date(2026, 11, 26, 9, 0))
    const { result } = renderHook(() => useDayChoice<string>())
    act(() => result.current[1]('2026-12-31'))

    act(() => setVisible(false))
    vi.setSystemTime(new Date(2026, 11, 26, 9, 5))
    act(() => setVisible(true))
    expect(result.current[0]).toBe('2026-12-31')

    act(() => setVisible(false))
    vi.setSystemTime(new Date(2026, 11, 26, 11, 0))
    act(() => setVisible(true))
    expect(result.current[0]).toBeUndefined()

    // A choice made after the return holds again.
    act(() => result.current[1]('2026-12-31'))
    expect(result.current[0]).toBe('2026-12-31')
  })
})
