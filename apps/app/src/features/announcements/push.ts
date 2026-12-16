import * as Application from 'expo-application'
import Constants from 'expo-constants'
import * as Device from 'expo-device'
import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'

import { getPreference, removePreference, setPreference } from '@/db/repositories/preferences'
import { relay } from '@/features/sync/relay'
import i18n from '@/lib/i18n'
import { installId, isUsageShared } from '@/lib/usage'
import { countError } from '@/lib/usageHealth'

/**
 * The first Android build (versionCode, which EAS keeps remotely and raises on
 * every production build) that ships `google-services.json` — without Firebase
 * Android cannot mint a push token, and asking for one throws. Undefined until
 * that build exists: set it to that build's versionCode, and add
 * `"googleServicesFile": "./google-services.json"` under `android` in app.json.
 */
const firstAndroidPushBuild: number | undefined = undefined

// What was last sent, so a launch sends again only when something changed or a day went by.
const sentKey = 'announcements.push'
const resendMs = 24 * 60 * 60 * 1000

type Registration = {
  token: string
  platform: 'ios' | 'android'
  language: string
  version: string
  install?: string
}
type Sent = Registration & { at: number }

// A development build registers only with a relay it was pointed at, so the
// live list never holds a dev client's token.
const registers = !__DEV__ || Boolean(process.env.EXPO_PUBLIC_RELAY_URL)

function canHoldToken(): boolean {
  if (!registers || !Device.isDevice) return false
  if (Platform.OS === 'ios') return true
  if (Platform.OS !== 'android' || firstAndroidPushBuild === undefined) return false
  return Number(Application.nativeBuildVersion) >= firstAndroidPushBuild
}

async function lastSent(): Promise<Sent | undefined> {
  const stored = await getPreference(sentKey)
  return stored ? (JSON.parse(stored) as Sent) : undefined
}

const same = (a: Registration, b: Registration) =>
  a.token === b.token &&
  a.language === b.language &&
  a.version === b.version &&
  a.install === b.install

async function register(): Promise<void> {
  const sent = await lastSent()
  const { granted } = await Notifications.getPermissionsAsync()
  if (!granted) {
    // Notifications switched off since: the relay lets go of the token.
    if (!sent) return
    await relay.removePushToken(sent.token)
    return removePreference(sentKey)
  }
  const { data: token } = await Notifications.getExpoPushTokenAsync({
    projectId: Constants.expoConfig?.extra?.eas?.projectId,
  })
  const registration: Registration = {
    token,
    platform: Platform.OS as 'ios' | 'android',
    language: i18n.language,
    version: Constants.expoConfig?.version ?? '',
    ...((await isUsageShared()) ? { install: await installId() } : {}),
  }
  if (sent && same(sent, registration) && Date.now() - sent.at < resendMs) return
  await relay.savePushToken(registration)
  await setPreference(sentKey, JSON.stringify({ ...registration, at: Date.now() }))
}

/**
 * Hands this device's push token to the relay, once notifications are allowed
 * (asked for the plan's reminders; never asked for this alone). A failure is
 * counted on the usage desk and nothing more: the record of what was sent is
 * only written on success, so the next launch tries again, and until then the
 * person misses at most a push.
 */
export function syncPushToken(): void {
  if (!canHoldToken()) return
  register().catch((error) => countError('task', error, 'push-token'))
}
