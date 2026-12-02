import { xchacha20poly1305 } from '@noble/ciphers/chacha.js'
import { x25519 } from '@noble/curves/ed25519.js'
import { hkdf } from '@noble/hashes/hkdf.js'
import { hmac } from '@noble/hashes/hmac.js'
import { sha256 } from '@noble/hashes/sha2.js'
import { bytesToHex, concatBytes, hexToBytes, utf8ToBytes } from '@noble/hashes/utils.js'

// The account's cryptography as the app does it (apps/app/src/features/sync/keys.ts), for the
// keeper of the recovery key: what it seals here, a device opens, and the other way round. Change
// a derivation in one and change it in the other, byte for byte.

export type AccountKeys = { account: string; auth: string; seal: Uint8Array; file: Uint8Array }

const random = (count: number) => crypto.getRandomValues(new Uint8Array(count))
export const randomHex = (count: number) => bytesToHex(random(count))

const derive = (secret: Uint8Array, purpose: string, length = 32) =>
  hkdf(sha256, secret, undefined, utf8ToBytes(`ember/${purpose}`), length)

export function accountKeys(secret: string): AccountKeys {
  const bytes = hexToBytes(secret)
  return {
    account: bytesToHex(derive(bytes, 'account', 16)),
    auth: bytesToHex(derive(bytes, 'auth')),
    seal: derive(bytes, 'log'),
    file: derive(bytes, 'file'),
  }
}

function toBase64(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}
const fromBase64 = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))

export function seal(key: Uint8Array, text: string): string {
  const nonce = random(24)
  return toBase64(concatBytes(nonce, xchacha20poly1305(key, nonce).encrypt(utf8ToBytes(text))))
}

export function open(key: Uint8Array, sealed: string): string {
  const bytes = fromBase64(sealed)
  return new TextDecoder().decode(
    xchacha20poly1305(key, bytes.subarray(0, 24)).decrypt(bytes.subarray(24)),
  )
}

export const fileKey = (keys: AccountKeys, eventId: string) =>
  bytesToHex(hmac(sha256, keys.file, utf8ToBytes(eventId)))

export type PairingKeys = { secretKey: Uint8Array; publicKey: string }

export function newPairingKeys(secretKey = random(32)): PairingKeys {
  return { secretKey, publicKey: bytesToHex(x25519.getPublicKey(secretKey)) }
}

export function pairingBond(mine: PairingKeys, theirs: string, asker: string) {
  const shared = x25519.getSharedSecret(mine.secretKey, hexToBytes(theirs))
  const answerer = asker === mine.publicKey ? theirs : mine.publicKey
  const material = hkdf(
    sha256,
    shared,
    hexToBytes(asker + answerer),
    utf8ToBytes('ember/pairing'),
    36,
  )
  const number = new DataView(material.buffer, material.byteOffset + 32, 4).getUint32(0)
  return { key: material.subarray(0, 32), check: String(number % 10_000).padStart(4, '0') }
}

/** `text` sealed for the holder of `recipient`'s secret half, as `sealFor` in the app. */
export function sealFor(recipient: string, text: string): string {
  const sender = newPairingKeys()
  const { key } = pairingBond(sender, recipient, sender.publicKey)
  return `${sender.publicKey}.${seal(key, text)}`
}

/** Opens a recovery copy (`accounts.recovery`) with the offline private key: the account's secret. */
export function openRecovery(privateKey: string, sealed: string): string {
  const [sender, body] = sealed.split('.')
  if (!sender || !body) throw new Error('Not a recovery copy')
  const mine = newPairingKeys(hexToBytes(privateKey))
  const { key } = pairingBond(mine, sender, sender)
  return open(key, body)
}

export { bytesToHex, hexToBytes }
