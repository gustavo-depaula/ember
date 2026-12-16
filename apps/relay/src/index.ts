import app from './app'
import { pruneAnalytics, prunePushTokens } from './prune'
import { ensureSchema } from './schema'
import { purgeDeleted } from './support'

// The Worker: the routes, and a nightly run that thins the usage counts as they age, purges
// accounts deleted longer ago than the grace period, and drops push tokens long failed.
export default {
  fetch: app.fetch,
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(
      ensureSchema(env.DB).then(() =>
        Promise.all([
          pruneAnalytics(env.DB, new Date().toISOString().slice(0, 10)),
          purgeDeleted(env.DB),
          prunePushTokens(env.DB),
        ]),
      ),
    )
  },
} satisfies ExportedHandler<{ DB: D1Database }>
