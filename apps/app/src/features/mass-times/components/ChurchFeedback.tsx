import type { CorrectionBody } from '@ember/api'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Image } from 'expo-image'
import { Camera, X } from 'lucide-react-native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Input, useTheme, XStack, YStack } from 'tamagui'
import { AnimatedCheckbox, AnimatedPressable, confirm, Typography } from '@/components'
import { useSync } from '@/features/sync'
import { accountViewKey, loadAccountView } from '@/features/sync/account'
import { lightTap, selectionTick, successBuzz } from '@/lib/haptics'
import { useUploadAttachment, useVerifyChurch } from '@/lib/mass-times'
import { track } from '@/lib/usage'
import { pickCorrectionPhotos } from '../attachments'
import { loadContactEmail } from '../contributions'
import { useSendCorrection } from '../useContributions'
import { ChipButton } from './ChipButton'
import { SectionLabel } from './SheetType'
import { useSheetLift } from './sheetLift'

const maxPhotos = 10
// Enough to catch a slip of the thumb; the backend checks it properly.
const looksLikeEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)

// Crowd-correction on the detail screen: confirm the times are right (verify), or open an inline form
// to report what's wrong (a free-text note, a photo of the parish bulletin, or flag the church as
// permanently closed). Inline rather than a modal — the app favors in-place disclosure over overlays.
export function ChurchFeedback({ churchId, churchName }: { churchId: string; churchName: string }) {
  const { t, i18n } = useTranslation()
  const theme = useTheme()
  const verify = useVerifyChurch(churchId)
  const correction = useSendCorrection({ id: churchId, name: churchName })
  const upload = useUploadAttachment(churchId)
  const [editing, setEditing] = useState(false)
  const liftSheet = useSheetLift()
  const [comment, setComment] = useState('')
  const [closed, setClosed] = useState(false)
  const [photos, setPhotos] = useState<{ key: string; uri: string }[]>([])
  const offered = useContactEmail(editing)
  const [typed, setTyped] = useState<string>()
  const shownEmail = typed ?? offered ?? ''
  const address = shownEmail.trim()

  const [uploading, setUploading] = useState(false)
  const emailOk = address === '' || looksLikeEmail(address)
  const canSubmit =
    (closed || comment.trim().length > 0) && emailOk && !correction.isPending && !uploading
  const toggleClosed = () => {
    void selectionTick()
    setClosed((v) => !v)
  }

  const addPhotos = async () => {
    if (photos.length >= maxPhotos || uploading) return
    let picked: Awaited<ReturnType<typeof pickCorrectionPhotos>>
    try {
      picked = await pickCorrectionPhotos(maxPhotos - photos.length)
    } catch (err) {
      // Native picker absent from this binary, or an image couldn't be read/compressed.
      confirm({
        title: t('error.somethingWrong'),
        description: err instanceof Error ? err.message : String(err),
        singleAction: true,
      })
      return
    }
    if (picked.length === 0) return
    setUploading(true)
    // Settled rather than all-or-nothing, so one that fails doesn't take the others with it (the
    // failure itself surfaces via the global mutationCache dialog), and added together so they
    // keep the order they were picked in, not the order their uploads finished.
    const results = await Promise.allSettled(
      picked.map(async (photo) => ({ key: await upload.mutateAsync(photo), uri: photo.uri })),
    )
    const uploaded = results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
    setPhotos((p) => [...p, ...uploaded])
    setUploading(false)
    void lightTap()
  }

  const submit = () => {
    const text = comment.trim()
    const keys = photos.map((p) => p.key)
    const attachmentKeys = keys.length ? keys : undefined
    const contact: CorrectionBody['contact'] = address
      ? { email: address, language: i18n.language.startsWith('pt') ? 'pt' : 'en' }
      : undefined
    const body: CorrectionBody = closed
      ? { kind: 'flag_closed', comment: text || undefined, attachmentKeys, contact }
      : { kind: 'note', comment: text, attachmentKeys, contact }
    correction.send(body, address, () => {
      void successBuzz()
      track('church_correction', { church: churchId, kind: body.kind })
      setEditing(false)
      setComment('')
      setClosed(false)
      setPhotos([])
    })
  }

  if (correction.isSuccess) {
    return (
      <YStack gap="$sm">
        <SectionLabel>{t('massTimes.feedbackTitle')}</SectionLabel>
        <Typography variant="annotation">
          {t(address ? 'massTimes.correctionThanksWrite' : 'massTimes.correctionThanks')}
        </Typography>
      </YStack>
    )
  }

  return (
    <YStack gap="$md">
      <SectionLabel>{t('massTimes.feedbackTitle')}</SectionLabel>

      <XStack gap="$sm" flexWrap="wrap">
        {verify.isSuccess ? (
          <Typography variant="annotation">
            {t(verify.data?.deduped ? 'massTimes.alreadyVerified' : 'massTimes.verifyThanks')}
          </Typography>
        ) : (
          <ChipButton
            label={t('massTimes.timesCorrect')}
            onPress={() =>
              verify.mutate(undefined, {
                onSuccess: () => {
                  void successBuzz()
                  track('church_verified', { church: churchId })
                },
              })
            }
            disabled={verify.isPending}
          />
        )}
        <ChipButton
          label={t('massTimes.suggestEdit')}
          onPress={() => {
            liftSheet()
            setEditing((v) => !v)
          }}
          selected={editing}
          soft
        />
      </XStack>

      {editing ? (
        <YStack gap="$sm">
          <Input
            value={comment}
            onChangeText={setComment}
            placeholder={t('massTimes.commentPlaceholder')}
            multiline
            numberOfLines={3}
            minHeight={80}
            verticalAlign="top"
          />

          <XStack gap="$sm" flexWrap="wrap" alignItems="center">
            {photos.map((photo) => (
              <YStack key={photo.key}>
                <Image
                  source={{ uri: photo.uri }}
                  style={{ width: 56, height: 56, borderRadius: 8 }}
                  contentFit="cover"
                />
                <AnimatedPressable
                  onPress={() => setPhotos((p) => p.filter((x) => x.key !== photo.key))}
                  hitSlop={8}
                  accessibilityRole="button"
                  style={{ position: 'absolute', top: -6, right: -6 }}
                >
                  <RemoveBadge />
                </AnimatedPressable>
              </YStack>
            ))}
            {photos.length < maxPhotos ? (
              <ChipButton
                label={uploading ? t('massTimes.photoUploading') : t('massTimes.addPhoto')}
                icon={<Camera size={15} color={theme.color?.val} />}
                onPress={addPhotos}
                disabled={uploading}
              />
            ) : null}
          </XStack>

          <YStack gap="$xs">
            <Input
              value={shownEmail}
              onChangeText={setTyped}
              placeholder={t('massTimes.contactPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              accessibilityLabel={t('massTimes.contactPlaceholder')}
              height={52}
            />
            <Typography variant="caption" color={emailOk ? undefined : '$colorDestructive'}>
              {t(emailOk ? 'massTimes.contactHint' : 'massTimes.contactInvalid')}
            </Typography>
          </YStack>

          <XStack alignItems="center" gap="$sm">
            <AnimatedCheckbox
              checked={closed}
              onToggle={toggleClosed}
              accessibilityLabel={t('massTimes.markClosed')}
              size={22}
              subtle
            />
            <AnimatedPressable onPress={toggleClosed}>
              <Typography variant="interface" fontSize="$3">
                {t('massTimes.markClosed')}
              </Typography>
            </AnimatedPressable>
          </XStack>
          <XStack gap="$sm">
            <ChipButton label={t('massTimes.submit')} onPress={submit} disabled={!canSubmit} />
            <ChipButton label={t('massTimes.cancel')} onPress={() => setEditing(false)} />
          </XStack>
        </YStack>
      ) : null}
    </YStack>
  )
}

function RemoveBadge() {
  const theme = useTheme()
  return (
    <XStack
      width={20}
      height={20}
      borderRadius={10}
      backgroundColor="$background"
      borderWidth={1}
      borderColor="$borderColor"
      alignItems="center"
      justifyContent="center"
    >
      <X size={12} color={theme.colorSecondary?.val} />
    </XStack>
  )
}

// The address to offer on the form: the last one left here (a cleared field stays clear), or else
// the account's own.
function useContactEmail(editing: boolean): string | undefined {
  const account = useSync((s) => s.account)
  const client = useQueryClient()
  return (
    useQuery({
      queryKey: ['mass-times-contact', account?.device],
      enabled: editing,
      queryFn: async () => {
        const saved = await loadContactEmail()
        if (saved !== undefined || !account) return saved ?? null
        const view = await client.fetchQuery({
          queryKey: accountViewKey(account.device),
          queryFn: loadAccountView,
        })
        return view.profile.email ?? null
      },
    }).data ?? undefined
  )
}
