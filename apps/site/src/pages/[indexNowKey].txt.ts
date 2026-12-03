import type { APIRoute } from 'astro'
import { indexNowKey } from '../../scripts/indexnow.mjs'

// The IndexNow key file: a search engine reads it to trust the deploy's submissions.
export function getStaticPaths() {
  return [{ params: { indexNowKey } }]
}

export const GET: APIRoute = () =>
  new Response(indexNowKey, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
