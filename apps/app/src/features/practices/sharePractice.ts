import { Alert, Platform, Share } from 'react-native'

import type { PracticeManifest } from '@/content/manifestTypes'
import { lightTap } from '@/lib/haptics'
import i18n, { localizeContent } from '@/lib/i18n'
import { corpusRef, track } from '@/lib/usage'
import { practiceWebUrl } from '@/lib/webLinks'

/** Sends the practice's web address through the system share sheet: a friend with the app lands in it. */
export function sharePractice(manifest: PracticeManifest) {
  lightTap()
  const url = practiceWebUrl(manifest.id, i18n.language)
  const shared = corpusRef(manifest.id, 'practice')
  track('shared', shared ? { id: shared } : {})
  // iOS previews a `url` in the share sheet; Android's intent carries text.
  const content =
    Platform.OS === 'ios' ? { url } : { message: url, title: localizeContent(manifest.name) }
  Share.share(content).catch((error: Error) => {
    // The web's share dialog rejects when it is dismissed.
    if (error.name !== 'AbortError') Alert.alert(i18n.t('practice.shareFailed'))
  })
}
