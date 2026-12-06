import { defineConfig } from 'drizzle-kit'

// drizzle-kit only generates SQL here (offline, no DB connection). Migrations are applied to D1
// via `wrangler d1 migrations apply` — NOT `drizzle-kit migrate`. The FTS5 virtual table is a
// hand-written migration alongside the generated ones (drizzle-kit can't emit virtual tables).
// Its snapshots (migrations/meta) stop at 0003: 0004 onwards were written by hand, so
// `db:generate` would emit every table since again. Write a new migration by hand, from the
// table in packages/api/src/schema.ts, and add it to meta/_journal.json.
export default defineConfig({
  dialect: 'sqlite',
  schema: '../../packages/api/src/schema.ts',
  out: './migrations',
})
