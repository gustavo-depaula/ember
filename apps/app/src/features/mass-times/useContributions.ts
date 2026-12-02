import type { CorrectionBody } from '@ember/api'
import { type QueryClient, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { AppState } from 'react-native'

import { useSubmitCorrection } from '@/lib/mass-times'

import {
  type Contribution,
  loadContributions,
  recordContribution,
  refreshContributions,
  saveContactEmail,
} from './contributions'
import { scheduleOutcomeChecks } from './outcomeChecks'

const contributionsKey = ['mass-times-contributions']

/** The corrections this install sent, newest first. Every write lands in the cache, so it is read once. */
export function useContributions() {
  return useQuery({
    queryKey: contributionsKey,
    queryFn: loadContributions,
    staleTime: Number.POSITIVE_INFINITY,
  })
}

export function setContributions(client: QueryClient, list: Contribution[]) {
  client.setQueryData(contributionsKey, list)
}

// The desk settles corrections over days, so asking more than every quarter hour finds nothing new.
const outcomeCheck = (client: QueryClient) => ({
  queryKey: ['mass-times-outcomes'],
  queryFn: async () => {
    setContributions(client, await refreshContributions())
    return Date.now()
  },
  staleTime: 15 * 60_000,
})

/**
 * While a correction is pending, asks after it now and on each return to the app, at most every
 * quarter hour. The answer lands in the contributions list. A failure (offline) is counted for the
 * health desk like any read, and the next return asks again.
 */
export function useOutcomeCheck() {
  const client = useQueryClient()
  const pending = !!useContributions().data?.some((c) => c.status === 'pending')
  useQuery({ ...outcomeCheck(client), enabled: pending })
  useEffect(() => {
    if (!pending) return
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void client.prefetchQuery(outcomeCheck(client))
    })
    return () => sub.remove()
  }, [client, pending])
}

/**
 * Sends a correction and keeps it, so its outcome can be told: in the list, on Today, and by the
 * background check, which runs only from the first correction on. The address is remembered for
 * the next form, a cleared one as cleared.
 */
export function useSendCorrection(church: { id: string; name: string }) {
  const client = useQueryClient()
  const submit = useSubmitCorrection(church.id)
  const send = (body: CorrectionBody, address: string, onSent: () => void) =>
    submit.mutate(body, {
      onSuccess: async ({ id }) => {
        onSent()
        const [list] = await Promise.all([
          recordContribution({
            id,
            churchId: church.id,
            churchName: church.name,
            comment: body.comment || undefined,
          }),
          saveContactEmail(address),
        ])
        setContributions(client, list)
        await scheduleOutcomeChecks()
      },
    })
  return { send, isPending: submit.isPending, isSuccess: submit.isSuccess }
}
