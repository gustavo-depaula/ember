import type { ServiceKind } from '@ember/api'
import { Globe, Mail, MapPin, Phone } from 'lucide-react-native'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Linking, Platform } from 'react-native'
import { useTheme, XStack, YStack } from 'tamagui'
import { confirm, Skeleton, Typography } from '@/components'
import { lightTap } from '@/lib/haptics'
import { formatLocalized, getDateLocale } from '@/lib/i18n/dateLocale'
import type { ChurchDetail as ChurchDetailData } from '@/lib/mass-times'
import {
  nextService,
  serviceUnderway,
  useChurch,
  wallClockNow,
  weeklySchedule,
} from '@/lib/mass-times'
import { formatSoftRelative } from '@/lib/softRelative'
import { track } from '@/lib/usage'
import {
  dayLabel,
  daysAway,
  describeOtherRule,
  formatTimeOfDay,
  kindLabel,
  serviceKindOrder,
  weekdayName,
  wordCelebrationMark,
  wordCelebrationNote,
} from '../format'
import { freshness } from '../freshness'
import { ActionTile } from './ActionTile'
import { CheckIn } from './CheckIn'
import { ChurchFeedback } from './ChurchFeedback'
import { FavoriteButton } from './FavoriteButton'
import { QueryError } from './QueryError'
import { clockFigures, Hairline, SectionLabel, SmallCaps } from './SheetType'

type IconComponent = typeof Phone

export function ChurchDetail({ churchId }: { churchId: string }) {
  const { t, i18n } = useTranslation()
  const { data, isLoading, isError, refetch } = useChurch(churchId)

  if (isLoading)
    return (
      <YStack gap="$md">
        <Skeleton height={34} width="70%" borderRadius={8} />
        <Skeleton height={64} borderRadius={12} />
        <Skeleton height={180} borderRadius={12} />
      </YStack>
    )
  if (isError || !data) return <QueryError onRetry={() => refetch()} />

  const locale = i18n.language
  const now = wallClockNow(data.timezone)
  const next = nextService(data.services, { timezone: data.timezone, kind: 'mass', now })
  const underway = serviceUnderway(data.services, { timezone: data.timezone, now })
  const where = [data.address, data.city, data.region].filter(Boolean).join(' · ')

  return (
    <YStack gap={28}>
      <YStack gap="$xs">
        <XStack justifyContent="space-between" alignItems="flex-start" gap="$md">
          <Typography
            variant="sacred-title"
            fontSize={28}
            lineHeight={34}
            textAlign="left"
            flexShrink={1}
          >
            {data.longName ?? data.name}
          </Typography>
          <FavoriteButton
            church={{
              id: data.id,
              name: data.name,
              city: data.city ?? undefined,
              region: data.region ?? undefined,
            }}
          />
        </XStack>
        {where ? (
          <Typography variant="annotation" fontSize="$2">
            {where}
          </Typography>
        ) : null}
        {next ? (
          <XStack alignItems="baseline" gap="$sm" paddingTop="$xs">
            <Typography
              variant="sacred-title"
              fontSize={22}
              lineHeight={28}
              fontVariant={[...clockFigures]}
            >
              {formatTimeOfDay(next.occurrence.startTime)}
            </Typography>
            <Typography variant="annotation" fontSize="$2" flexShrink={1}>
              {t('massTimes.nextMass')} ·{' '}
              <Typography
                variant="annotation"
                fontSize="$2"
                color={daysAway(next.occurrence.date, now) <= 0 ? '$colorBurgundy' : undefined}
              >
                {dayLabel(next.occurrence.date, now, t, locale)}
              </Typography>
              {next.service.heldAsWordCelebration
                ? ` · ${wordCelebrationNote(next.service.heldAsWordCelebration, t)}`
                : null}
            </Typography>
          </XStack>
        ) : null}
        <FreshnessLines church={data} />
      </YStack>

      <CheckIn
        church={{ id: data.id, name: data.name }}
        locale={locale}
        underway={underway}
        now={now}
        actions={(checkInTile) => <ContactActions church={data}>{checkInTile}</ContactActions>}
      />

      {serviceKindOrder.map((kind) => (
        <WeeklySection key={kind} kind={kind} church={data} now={now} locale={locale} />
      ))}

      <ParishTexts church={data} />

      <ChurchFeedback churchId={data.id} churchName={data.name} />
    </YStack>
  )
}

// One service kind's standing week, bulletin-style: a ruled row per weekday that has times — today's
// day in rubric red with its already-past times dimmed — then the monthly/seasonal rules as italic
// footnotes. Hidden when the church lists no structured times of this kind (the parish's own text
// below still has them).
function WeeklySection({
  kind,
  church,
  now,
  locale,
}: {
  kind: ServiceKind
  church: ChurchDetailData
  now: Date
  locale: string
}) {
  const { t } = useTranslation()
  const { days, other } = weeklySchedule(church.services, kind)
  if (days.length === 0 && other.length === 0) return null
  const marked = (['sometimes', 'always'] as const).filter(
    (celebration) =>
      days.some((day) => Object.values(day.wordCelebrations).includes(celebration)) ||
      other.some((rule) => rule.heldAsWordCelebration === celebration),
  )

  const today = now.getUTCDay()
  const clock = (time: string) => time.padStart(5, '0')
  const nowClock = `${String(now.getUTCHours()).padStart(2, '0')}:${String(now.getUTCMinutes()).padStart(2, '0')}`

  return (
    <YStack>
      <SectionLabel>{kindLabel(kind, t)}</SectionLabel>
      <YStack paddingTop="$xs">
        {days.map(({ dow, times, wordCelebrations }, i) => {
          const isToday = dow === today
          return (
            <YStack key={dow}>
              {i > 0 ? <Hairline /> : null}
              <XStack
                justifyContent="space-between"
                alignItems="baseline"
                gap="$md"
                paddingVertical={10}
              >
                <Typography
                  variant="interface"
                  fontSize="$3"
                  color={isToday ? '$colorBurgundy' : '$color'}
                >
                  {weekdayName(dow, locale)}
                </Typography>
                <XStack flexShrink={1} flexWrap="wrap" justifyContent="flex-end" columnGap={12}>
                  {times.map((time) => (
                    <Typography
                      key={time}
                      variant="interface"
                      fontSize="$2"
                      fontVariant={[...clockFigures]}
                      color={isToday ? '$color' : '$colorSecondary'}
                      opacity={isToday && clock(time) < nowClock ? 0.4 : 1}
                    >
                      {formatTimeOfDay(time)}
                      {wordCelebrations[time] ? wordCelebrationMark[wordCelebrations[time]] : ''}
                    </Typography>
                  ))}
                </XStack>
              </XStack>
            </YStack>
          )
        })}
        {other.length > 0 ? (
          <YStack gap="$xs" paddingTop={days.length > 0 ? '$sm' : 0}>
            {days.length > 0 ? <Hairline /> : null}
            {other.map((rule) => (
              <XStack
                key={`${rule.kind}-${JSON.stringify(rule)}`}
                justifyContent="space-between"
                gap="$md"
              >
                <Typography variant="caption" fontSize="$2" flexShrink={1}>
                  {describeOtherRule(rule, t, locale)}
                </Typography>
                <Typography variant="caption" fontSize="$2" fontVariant={[...clockFigures]}>
                  {formatTimeOfDay(rule.startTime)}
                  {rule.heldAsWordCelebration
                    ? wordCelebrationMark[rule.heldAsWordCelebration]
                    : ''}
                </Typography>
              </XStack>
            ))}
          </YStack>
        ) : null}
        {marked.length > 0 ? (
          <YStack gap={2} paddingTop="$sm">
            {marked.map((celebration) => (
              <Typography key={celebration} variant="caption" fontSize="$1">
                {wordCelebrationMark[celebration]} {wordCelebrationNote(celebration, t)}
              </Typography>
            ))}
          </YStack>
        ) : null}
      </YStack>
    </YStack>
  )
}

const textKindOrder = ['mass_times', 'seasonal_mass_times', 'confession', 'adoration', 'info']

// The parish's own free-text hours — the authoritative source for seasonal/holyday times the
// structured rules deliberately omit.
function ParishTexts({ church }: { church: ChurchDetailData }) {
  const { t } = useTranslation()
  const texts = church.texts
    .filter((x) => x.rawText)
    .sort((a, b) => textKindOrder.indexOf(a.kind) - textKindOrder.indexOf(b.kind))
  if (texts.length === 0) return null

  return (
    <YStack gap="$md">
      <SectionLabel>{t('massTimes.asListed')}</SectionLabel>
      {/* The left rule marks these as the parish's own words, quoted — not our structured reading. */}
      <YStack gap={18} borderLeftWidth={2} borderColor="$borderColor" paddingLeft={14}>
        {texts.map((text) => (
          <YStack key={`${text.kind}-${(text.rawText ?? '').slice(0, 12)}`} gap="$xs">
            <SmallCaps fontSize={10}>
              {t(`massTimes.textKind.${text.kind}`, { defaultValue: t('massTimes.information') })}
            </SmallCaps>
            <Typography variant="interface" fontSize="$2" lineHeight={24}>
              {text.rawText}
            </Typography>
          </YStack>
        ))}
      </YStack>
    </YStack>
  )
}

// Directions / call / email / website as a row of equal tiles, icon over label (the Maps place-card
// action bar), so they read as one control instead of wrapping chips. `children` joins the row last
// (the check-in tile).
function ContactActions({ church, children }: { church: ChurchDetailData; children?: ReactNode }) {
  const { t } = useTranslation()
  const website = church.links.find((l) => l.kind === 'website')?.url

  const actions: Array<{ id: string; label: string; icon: IconComponent; url: string }> = [
    {
      id: 'directions',
      label: t('massTimes.directions'),
      icon: MapPin,
      url: directionsUrl(church.lat, church.lng, church.name),
    },
  ]
  if (church.phoneE164)
    actions.push({
      id: 'call',
      label: t('massTimes.call'),
      icon: Phone,
      url: `tel:${church.phoneE164}`,
    })
  if (church.email)
    actions.push({
      id: 'email',
      label: t('massTimes.email'),
      icon: Mail,
      url: `mailto:${church.email}`,
    })
  if (website)
    actions.push({ id: 'website', label: t('massTimes.website'), icon: Globe, url: website })

  return (
    <XStack gap="$sm">
      {actions.map(({ id, ...action }) => (
        <ContactButton
          key={id}
          {...action}
          onOpen={() => track('church_action', { church: church.id, action: id })}
        />
      ))}
      {children}
    </XStack>
  )
}

function ContactButton({
  label,
  icon: Icon,
  url,
  onOpen,
}: {
  label: string
  icon: IconComponent
  url: string
  onOpen: () => void
}) {
  const { t } = useTranslation()
  const theme = useTheme()
  const open = () => {
    void lightTap()
    onOpen()
    // No mail account, no dialer (iPad), a malformed parish URL — say so rather than do nothing.
    Linking.openURL(url).catch(() =>
      confirm({ title: t('error.somethingWrong'), description: url, singleAction: true }),
    )
  }
  return (
    <ActionTile label={label} icon={<Icon size={20} color={theme.color?.val} />} onPress={open} />
  )
}

function directionsUrl(lat: number, lng: number, name: string): string {
  const label = encodeURIComponent(name)
  return Platform.select({
    ios: `http://maps.apple.com/?ll=${lat},${lng}&q=${label}`,
    default: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
  })
}

// How far to trust the times, read before them: when a visitor last confirmed them and when the
// desk last corrected them, or, past 60 days of neither, that they may be out of date.
function FreshnessLines({ church }: { church: ChurchDetailData }) {
  const { t } = useTranslation()
  const state = freshness(church, new Date())
  const ago = (date: Date) =>
    formatSoftRelative(date, {
      locale: getDateLocale(),
      justNow: t('common.justNow'),
      aMomentAgo: t('common.aMomentAgo'),
    })
  const day = (date: Date) => formatLocalized(date, 'PPP')

  if (state.state === 'stale') {
    return (
      <YStack paddingTop="$xs" gap={2}>
        <Typography variant="annotation" fontSize="$2" color="$colorBurgundy">
          {state.checkedAt
            ? t('massTimes.freshness.staleSince', { date: day(state.checkedAt) })
            : t('massTimes.freshness.neverChecked')}
        </Typography>
        <Typography variant="caption">{t('massTimes.freshness.nudge')}</Typography>
      </YStack>
    )
  }
  return (
    <YStack paddingTop="$xs" gap={2}>
      {state.confirmedAt ? (
        <Typography variant="caption">
          ✓ {t('massTimes.freshness.confirmed', { when: ago(state.confirmedAt) })}
        </Typography>
      ) : null}
      {state.correctedAt ? (
        <Typography variant="caption">
          ✎ {t('massTimes.freshness.corrected', { date: day(state.correctedAt) })}
        </Typography>
      ) : null}
    </YStack>
  )
}
