import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'

import { openDbOnce } from '@/db/client'
import i18n from '@/lib/i18n'
import { countError } from '@/lib/usageHealth'

import { allTold, markNotified, refreshContributions, unseenOutcomes } from './contributions'

// While the app is closed, the system wakes it every few hours to ask how the person's Mass-times
// corrections were settled, and tells of each new outcome in a notification. Opening the app, from
// the notification or not, still shows them on Today: a notification marks an outcome told, not
// seen, so the tap needs no route of its own.
//
// The task needs expo-background-task in the native build. A build from before it skips this, and
// outcomes wait for the app to be opened.

const taskName = 'mass-times-outcomes'
// Minutes; the system decides when within it, and never more often than every 15.
const everyMinutes = 4 * 60

function backgroundModules() {
  if (Platform.OS === 'web') return undefined
  const { requireOptionalNativeModule } = require('expo') as typeof import('expo')
  if (!requireOptionalNativeModule('ExpoBackgroundTask')) return undefined
  if (!requireOptionalNativeModule('ExpoTaskManager')) return undefined
  return {
    task: require('expo-background-task') as typeof import('expo-background-task'),
    manager: require('expo-task-manager') as typeof import('expo-task-manager'),
  }
}

const modules = backgroundModules()

/**
 * A notification for each outcome neither seen on Today nor told yet. Once nothing is pending or
 * untold, the check stops asking the system to wake the app; the next correction sent starts it.
 */
async function notifyNewOutcomes(): Promise<void> {
  await openDbOnce()
  const list = await refreshContributions()
  const fresh = unseenOutcomes(list).filter((c) => !c.notified)
  const { status } = await Notifications.getPermissionsAsync()
  if (fresh.length === 0 || status !== 'granted') {
    if (allTold(list) || status !== 'granted') await modules?.task.unregisterTaskAsync(taskName)
    return
  }
  for (const c of fresh) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: i18n.t('massTimes.contributions.notificationTitle', { church: c.churchName }),
        body: i18n.t(`massTimes.contributions.outcome.${c.status}`),
      },
      trigger: null,
    })
  }
  if (allTold(await markNotified(fresh.map((c) => c.id)))) {
    await modules?.task.unregisterTaskAsync(taskName)
  }
}

// Defined as the bundle loads, as the task manager requires: a background launch runs no React,
// only the modules the root layout imports.
if (modules && !modules.manager.isTaskDefined(taskName)) {
  modules.manager.defineTask(taskName, async () => {
    try {
      await notifyNewOutcomes()
      return modules.task.BackgroundTaskResult.Success
    } catch (error) {
      // Offline, most likely; the system runs the task again later. Counted for the health desk,
      // which hears of it once the app next sends its counts.
      countError('task', error, taskName)
      return modules.task.BackgroundTaskResult.Failed
    }
  })
}

/** Asks the system to run the check from time to time, from a correction sent on; it persists. */
export async function scheduleOutcomeChecks(): Promise<void> {
  if (!modules) return
  if (await modules.manager.isTaskRegisteredAsync(taskName)) return
  await modules.task.registerTaskAsync(taskName, { minimumInterval: everyMinutes })
}
