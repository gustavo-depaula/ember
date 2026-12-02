import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { YStack } from 'tamagui'

import { AnimatedPressable, Typography } from '@/components'
import { formatLocalized } from '@/lib/i18n/dateLocale'

import type { Contribution } from '../contributions'
import { OutcomeRow } from './OutcomeRow'

/** Every correction sent from this install, newest first, each with what came of it. */
export function ContributionsList({ contributions }: { contributions: Contribution[] }) {
  const { t } = useTranslation()
  const router = useRouter()

  if (contributions.length === 0) {
    return (
      <Typography tone="muted" fontStyle="italic">
        {t('massTimes.contributions.empty')}
      </Typography>
    )
  }

  return (
    <YStack>
      {contributions.map((c, i) => (
        <AnimatedPressable
          key={c.id}
          onPress={() =>
            router.push({
              pathname: '/mass-times',
              params: { church: c.churchId, name: c.churchName },
            })
          }
          accessibilityRole="button"
          accessibilityLabel={t('a11y.openChurch', { name: c.churchName })}
        >
          <OutcomeRow contribution={c} first={i === 0}>
            {c.comment ? (
              <Typography tone="muted" fontSize="$3" fontStyle="italic" numberOfLines={2}>
                “{c.comment}”
              </Typography>
            ) : null}
            <Typography variant="caption">
              {t('massTimes.contributions.sentOn', {
                date: formatLocalized(new Date(c.sentAt), 'PPP'),
              })}
            </Typography>
          </OutcomeRow>
        </AnimatedPressable>
      ))}
    </YStack>
  )
}
