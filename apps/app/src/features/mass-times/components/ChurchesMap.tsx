import { lazy, Suspense, useCallback, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Platform, useWindowDimensions } from 'react-native'
import { YStack } from 'tamagui'
import { Typography } from '@/components'
import type { Cluster } from '@/lib/mass-times'
import type { MassTimesNearby } from '../useMassTimesNearby'
import { MapErrorBoundary } from './MapErrorBoundary'
import type { CameraIdle, MapHandle, PinnedChurch } from './NativeChurchesMap'

// Loaded only when the map view is shown, so the list path never executes expo-maps' native binding.
const NativeChurchesMap = lazy(() => import('./NativeChurchesMap'))

const overviewZoom = 12
const userZoom = 14

// How long to wait after the camera settles before redrawing for the viewed area, how far it must pan
// (as a fraction of the visible latitude span), and how much it must zoom (span grow/shrink ratio) to
// count. The view is drawn from tiles already in hand, so these only spare a redraw for a nudge.
const regionSettleMs = 150
const regionMoveFraction = 0.05
const regionZoomRatio = 1.05

// Fraction of the visible latitude span to shift the focus camera south by, so the pin lands in the
// upper area clear of the half-height sheet (pin ends up ~22% from the top, not dead center under it).
const focusOffsetFraction = 0.28
// Visible span before the first real camera move reports one.
const fallbackLatitudeDelta = 0.07

// The latitude span a screen `heightPt` tall shows at `zoom` (Web Mercator), where the world at zoom 0
// is `worldPt` wide. Computed rather than read from the last camera report: Android's MapLibre
// reports no camera until the map first moves, so a pin tapped straight away was offset by a guess
// and landed under the sheet.
function visibleLatitudeSpan(
  heightPt: number,
  worldPt: number,
  zoom: number,
  latitude: number,
): number {
  return (heightPt * 360 * Math.cos((latitude * Math.PI) / 180)) / (worldPt * 2 ** zoom)
}

// The full-bleed map canvas behind the sheet: it drives the camera through the native ref (auto-center
// on GPS, focus-a-pin), keeps the native pin selection in sync with the sheet, and reports the viewed
// region up so the nearby query can follow the map. Recenter + re-north are the map's own native
// controls (see NativeChurchesMap uiSettings), which the system keeps clear of the sheet.
export function ChurchesMap({
  nearby,
  onSelectChurch,
  onDismiss,
  onRegionChange,
  focused,
}: {
  nearby: MassTimesNearby
  onSelectChurch?: (church: PinnedChurch) => void
  // Tapping the empty map deselects — used to dismiss the open detail (and the pin) together.
  onDismiss?: () => void
  // The viewed area settled somewhere meaningfully new — refetch churches around it.
  onRegionChange?: (region: CameraIdle) => void
  // The selected church (place mode): swing the camera to it (offset above the sheet) and select its pin.
  focused?: { id: string; lat?: number; lng?: number }
}) {
  const { t } = useTranslation()
  const { location } = nearby
  const { height: windowHeight, width: windowWidth } = useWindowDimensions()
  // A zoom level's scale differs by platform. MapLibre on Android counts 256-pt tiles. expo-maps on
  // iOS fits 360 / 2^zoom degrees of longitude across the whole map (MapUtils.swift), so the world at
  // zoom 0 is as wide as the screen. Taken as 256 there, the offset came out half again too large
  // on a phone and put the church at the top edge of the map instead of above the sheet.
  const worldPt = Platform.OS === 'ios' ? windowWidth : 256

  const mapRef = useRef<MapHandle>(null)
  // The native view takes its first camera from this; later moves go through the ref. Captured once so
  // re-renders never reset it.
  const initialCamera = useRef({
    coordinates: { latitude: location.coords.lat, longitude: location.coords.lng },
    zoom: overviewZoom,
  }).current

  // Latest settled camera (updated synchronously on every move) — read for the focus offset.
  const lastCamera = useRef<CameraIdle>({
    latitude: location.coords.lat,
    longitude: location.coords.lng,
    latitudeDelta: fallbackLatitudeDelta,
    longitudeDelta: fallbackLatitudeDelta,
    zoom: overviewZoom,
  })
  // The last region we reported up + a settle timer, so refetches debounce and only fire on real moves.
  const lastReported = useRef({
    latitude: location.coords.lat,
    longitude: location.coords.lng,
    latitudeDelta: fallbackLatitudeDelta,
  })
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const onCameraIdle = useCallback(
    (camera: CameraIdle) => {
      lastCamera.current = camera
      if (settleTimer.current) clearTimeout(settleTimer.current)
      settleTimer.current = setTimeout(() => {
        const moved = Math.hypot(
          camera.latitude - lastReported.current.latitude,
          camera.longitude - lastReported.current.longitude,
        )
        const pannedEnough = moved >= camera.latitudeDelta * regionMoveFraction
        const spanRatio = camera.latitudeDelta / lastReported.current.latitudeDelta
        const zoomedEnough = spanRatio >= regionZoomRatio || spanRatio <= 1 / regionZoomRatio
        if (!pannedEnough && !zoomedEnough) return
        lastReported.current = {
          latitude: camera.latitude,
          longitude: camera.longitude,
          latitudeDelta: camera.latitudeDelta,
        }
        onRegionChange?.(camera)
      }, regionSettleMs)
    },
    [onRegionChange],
  )
  useEffect(() => () => clearTimeout(settleTimer.current), [])

  // A cluster opens up: zoom in two levels on it, which splits it into smaller clusters or pins.
  const zoomIntoCluster = useCallback((cluster: Cluster) => {
    mapRef.current?.setCameraPosition({
      coordinates: { latitude: cluster.lat, longitude: cluster.lng },
      zoom: lastCamera.current.zoom + 2,
    })
  }, [])

  const centerOnUser = useCallback(
    () =>
      mapRef.current?.setCameraPosition({
        coordinates: { latitude: location.coords.lat, longitude: location.coords.lng },
        zoom: userZoom,
      }),
    [location.coords],
  )

  // Auto-center the moment GPS resolves — the native maps pattern of swinging to "you" once located.
  const prevStatus = useRef(location.status)
  useEffect(() => {
    const becameGranted = prevStatus.current !== 'granted' && location.status === 'granted'
    prevStatus.current = location.status
    if (becameGranted) centerOnUser()
  }, [location.status, centerOnUser])

  // Place mode: swing to the focused church (offset above the sheet) and select its pin. Clearing the
  // focus (back to browse) deselects the pin — keeping map and sheet in lockstep both ways.
  const fId = focused?.id
  const fLat = focused?.lat
  const fLng = focused?.lng
  useEffect(() => {
    if (!fId) {
      mapRef.current?.deselect()
      return
    }
    if (fLat == null || fLng == null) return
    const offset = visibleLatitudeSpan(windowHeight, worldPt, userZoom, fLat) * focusOffsetFraction
    mapRef.current?.setCameraPosition({
      coordinates: { latitude: fLat - offset, longitude: fLng },
      zoom: userZoom,
    })
    mapRef.current?.select(fId)
  }, [fId, fLat, fLng, windowHeight, worldPt])

  return (
    <YStack flex={1}>
      <MapErrorBoundary fallback={<MapUnavailable message={t('massTimes.mapUnavailable')} />}>
        <Suspense fallback={<YStack flex={1} backgroundColor="$backgroundSurface" />}>
          <NativeChurchesMap
            ref={mapRef}
            nearby={nearby}
            initialCamera={initialCamera}
            onSelect={(church) => onSelectChurch?.(church)}
            onCluster={zoomIntoCluster}
            onDeselect={onDismiss}
            onCameraIdle={onCameraIdle}
          />
        </Suspense>
      </MapErrorBoundary>
    </YStack>
  )
}

function MapUnavailable({ message }: { message: string }) {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$lg">
      <Typography variant="annotation" textAlign="center">
        {message}
      </Typography>
    </YStack>
  )
}
