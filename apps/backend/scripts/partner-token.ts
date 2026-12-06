// A new token for a partner directory: prints the token, to hand to the partner and keep nowhere
// else, and its hash, to add under the partner in wrangler.jsonc's PARTNER_TOKENS and deploy.
//   pnpm --filter @ember/backend partner-token <partner>
import { tokenHash } from '../src/lib/partners'

const partner = process.argv[2]
if (!partner || !/^[a-z0-9-]+$/.test(partner)) {
  console.error('Usage: partner-token <partner>, a short lower-case name such as missas-app')
  process.exit(1)
}
const token = `ember_${Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url')}`
console.log(`Token for ${partner} (give it to them; it is not stored):\n  ${token}\n`)
console.log(
  `Add to PARTNER_TOKENS in apps/backend/wrangler.jsonc, then deploy:\n  "${partner}": ["${await tokenHash(token)}"]`,
)
