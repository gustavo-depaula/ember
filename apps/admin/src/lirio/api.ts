import type { Resolution } from '@ember/api/src/moderation'
import { type QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import type { LirioDesk, LirioItem, LirioProgress, Seen } from '../../worker/types'
import { call } from '../api'
import { readLirioZip } from './unzip'

const lirioKey = ['lirio']

const working = (desk: LirioDesk | undefined) =>
  desk?.items.some((item) => item.run && item.run.status !== 'failed') ?? false

// Lay the runs as they now stand over the desk, and read it again once a draft has landed.
function follow(client: QueryClient, progress: LirioProgress) {
  const desk = client.getQueryData<LirioDesk>(lirioKey)
  if (!desk) return
  client.setQueryData<LirioDesk>(lirioKey, {
    ...desk,
    items: desk.items.map((item) => ({ ...item, run: progress.runs[item.id] })),
  })
  const landed = desk.items.some(
    (item) => (progress.reviewedAt[item.id] ?? '') !== (item.review?.reviewedAt ?? ''),
  )
  if (landed) void client.invalidateQueries({ queryKey: lirioKey })
}

// The Lírio desk, and while Claude is reviewing, a poll of how each run is getting on.
export function useLirio() {
  const client = useQueryClient()
  const desk = useQuery({ queryKey: lirioKey, queryFn: () => call<LirioDesk>('/lirio') })
  const progress = useQuery({
    queryKey: ['lirio-progress'],
    queryFn: () => call<LirioProgress>('/lirio/progress'),
    enabled: working(desk.data),
    refetchInterval: 2000,
  })
  useEffect(() => {
    if (progress.data) follow(client, progress.data)
  }, [client, progress.data])
  return desk
}

// Every write answers with the Lírio desk as it now stands.
function useLirioMutation<Input, Output extends LirioDesk = LirioDesk>(
  request: (input: Input) => Promise<Output>,
) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: request,
    onSuccess: (desk) => {
      client.setQueryData(lirioKey, desk)
      // The moderation desk's change log now holds what this applied.
      void client.invalidateQueries({ queryKey: ['desk'] })
    },
  })
}

// Starting and stopping reviews answer with the runs as they now stand.
function useRunMutation<Input>(request: (input: Input) => Promise<LirioProgress>) {
  const client = useQueryClient()
  return useMutation({ mutationFn: request, onSuccess: (progress) => follow(client, progress) })
}

export function useUpload() {
  return useLirioMutation(async (file: File) =>
    call<LirioDesk & { report: string }>('/lirio/upload', { churches: await readLirioZip(file) }),
  )
}

export function useMatch() {
  return useLirioMutation(({ id, churchId }: { id: string; churchId?: string }) =>
    call<LirioDesk>(`/lirio/items/${id}/match`, { churchId }),
  )
}

// The resolution goes with what this page saw of every church of ours it may name, so the Worker
// refuses it if one changed in the meantime. `churchId` matches a church he added to ours first.
export function useApplyLirio() {
  return useLirioMutation(
    ({
      item,
      resolution,
      churchId,
    }: {
      item: LirioItem
      resolution: Resolution
      churchId?: string
    }) => {
      const churches = [item.church, ...item.nearby.map((n) => n.church)].flatMap((c) => c ?? [])
      const seen: Seen = Object.fromEntries(churches.map((c) => [c.id, c.updatedAt]))
      return call<LirioDesk>(`/lirio/items/${item.id}/apply`, { resolution, seen, churchId })
    },
  )
}

export function useSkip() {
  return useLirioMutation((id: string) => call<LirioDesk>(`/lirio/items/${id}/skip`, {}))
}

export function useReviewLirio() {
  return useRunMutation(({ id, instruction }: { id: string; instruction?: string }) =>
    call<LirioProgress>(`/lirio/items/${id}/review`, { instruction }),
  )
}

export function useReviewAllLirio() {
  return useRunMutation<void>(() => call<LirioProgress>('/lirio/review-all', {}))
}

export function useStopLirio() {
  return useRunMutation((id: string) => call<LirioProgress>(`/lirio/items/${id}/stop`, {}))
}
