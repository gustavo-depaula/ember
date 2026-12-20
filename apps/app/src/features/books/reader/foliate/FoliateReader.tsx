import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import WebView from 'react-native-webview'
import type { ReaderFlowMode } from '@/config/readerFlow'
import { bootstrapScript } from './bootstrapScript'
import { paginatorScript } from './paginatorScript'

export type FoliateConfig = {
  fontFamily: string
  fontSizePx: number
  lineHeightPx: number
  marginPx: number
  textAlign: 'justify' | 'left'
  background: string
  color: string
  /** BCP-47 language tag for the chapter content (e.g. `en-US`, `pt-BR`, `la`).
   *  Drives WebKit's `hyphens: auto` dictionary selection. */
  lang: string
  /** 'paginated' = horizontal columns; 'scrolled' = vertical scroll. */
  flow: ReaderFlowMode
  /** No justification engine and no hyphenation: the host's fallback after the
   *  WebView renderer crashed on a full-featured chapter. */
  plain?: boolean
}

/** A font file for the WebView to register as an `@font-face` (see `readerFontFaces`). */
export type ReaderFontFace = {
  family: string
  weight: number
  style: 'normal' | 'italic'
  base64: string
}

export type FoliateMessage =
  | { type: 'ready' }
  | { type: 'painted' }
  | { type: 'relocate'; index: number; fraction: number; page: number; pages: number }
  | { type: 'load'; index: number }
  | { type: 'centerTap' }
  | { type: 'footnoteTap'; html: string }
  | { type: 'crossRefTap'; href?: string; ref?: string }
  | {
      type: 'selectionChange'
      chapterIndex: number
      text: string
      anchor: { startOffset: number; endOffset: number }
      rect: { x: number; y: number; width: number; height: number }
    }
  | { type: 'selectionCleared' }
  | {
      type: 'highlightTap'
      id: string
      chapterIndex: number
      rect: { x: number; y: number; width: number; height: number }
    }
  /** Bridge asks the host for a chapter body the WebView doesn't have yet.
   *  The host fetches via the BookSession and answers with provideChapter. */
  | { type: 'requestChapter'; index: number }
  | { type: 'log'; message: string }
  | { type: 'error'; message: string }
  /** How far the engine got: the last one before a renderer crash names where it died. */
  | { type: 'stage'; name: string }
  /** The renderer process is gone; the WebView is dead and must be remounted. */
  | { type: 'crashed'; message: string }

export type BootstrapHighlight = {
  id: string
  chapterIndex: number
  anchor: { startOffset: number; endOffset: number }
  /** CSS color string (with alpha). The host owns light/dark palette mapping. */
  color: string
  /** When true, the overlayer adds a small ✎ marker at the start of the range. */
  hasNote?: boolean
}

export type FoliateReaderHandle = {
  goTo: (index: number, fraction?: number) => void
  /**
   * Jump to a chapter and, after the iframe loads, scroll to the first
   * occurrence of `findText`. Used by in-book search to land on the match.
   */
  goToWithFind: (index: number, findText: string) => void
  /**
   * Preferred over `goToWithFind` when an anchor is known: `findText` lands on
   * the first textual occurrence, the wrong target when the phrase repeats.
   */
  goToAnchor: (index: number, anchor: { startOffset: number; endOffset: number }) => void
  /** Jump to a chapter and scroll to the element with this id (a cross-ref target). */
  goToElement: (index: number, elementId: string) => void
  /** Bulk-replace the current highlight set across all chapters. */
  setHighlights: (highlights: BootstrapHighlight[]) => void
  addHighlight: (highlight: BootstrapHighlight) => void
  removeHighlight: (id: string) => void
  clearSelection: () => void
  /** Write a string to the system clipboard via the WebView (iOS WKWebView's
   *  navigator.clipboard). Avoids a native dep for the rare copy-text path. */
  copyText: (text: string) => void
  /** Stream a chapter body into the WebView, resolving any pending
   *  requestChapter for the same index. Idempotent — sending the same body
   *  again is a no-op. */
  provideChapter: (index: number, html: string) => void
}

type Props = {
  /** Total number of chapters in the spine — drives the paginator's section
   *  count without forcing every body into memory at open time. */
  chapterCount: number
  /** Body HTML for the chapter to open first; the host streams the rest in
   *  response to requestChapter messages. */
  initialChapter: string
  initialIndex?: number
  /** Intra-chapter fraction (0..1) to open at. */
  initialFraction?: number
  /** Element id to open at instead of the fraction (a cross-ref target). */
  initialElement?: string
  config: FoliateConfig
  fontFaces: ReaderFontFace[]
  onMessage?: (msg: FoliateMessage) => void
}

export const FoliateReader = forwardRef<FoliateReaderHandle, Props>(function FoliateReader(
  {
    chapterCount,
    initialChapter,
    initialIndex = 0,
    initialFraction = 0,
    initialElement,
    config,
    fontFaces,
    onMessage,
  },
  ref,
) {
  const webViewRef = useRef<WebView<object>>(null)

  // iOS leaves the WebView's UIScrollView attached to the window hit-test
  // chain for a few frames after unmount in fullScreenModal dismissals — the
  // result is that the entire app stops receiving taps (scrolling still
  // works, since scroll is owned by a different gesture recognizer) until
  // the next full layout. Calling stopLoading on unmount forces WebKit to
  // release its event-handling state immediately.
  useEffect(() => {
    return () => {
      const node = webViewRef.current
      node?.stopLoading?.()
    }
  }, [])

  // Host HTML is built ONCE with the spine length + initial chapter + config
  // baked in. Additional chapter bodies stream in via provideChapter; we
  // never remount the WebView (which would blank the screen).
  //
  // biome-ignore lint/correctness/useExhaustiveDependencies: baked at first paint only
  const html = useMemo(
    () =>
      buildHostHtml({
        chapterCount,
        initialChapter,
        initialIndex,
        initialFraction,
        initialElement,
        config,
        fontFaces,
      }),
    [],
  )

  // The first faces are baked into the host HTML; a change of reading font
  // sends the new ones after it.
  const sentFaces = useRef(fontFaces)
  useEffect(() => {
    if (sentFaces.current === fontFaces) return
    sentFaces.current = fontFaces
    inject(webViewRef, `window.__foliate?.setFontFaces(${JSON.stringify(fontFaces)});true;`)
  }, [fontFaces])

  // Stringify-guard the config inject — identical configs (re-renders that
  // changed an unrelated prop) shouldn't trigger a full chapter re-blob.
  const configKey = useRef('')
  useEffect(() => {
    const key = JSON.stringify(config)
    if (configKey.current === '') {
      configKey.current = key
      return
    }
    if (configKey.current === key) return
    configKey.current = key
    inject(webViewRef, `window.__foliate?.setConfig(${key});true;`)
  }, [config])

  useImperativeHandle(
    ref,
    () => ({
      goTo: (index, fraction = 0) => {
        inject(webViewRef, `window.__foliate?.goTo({index: ${index}, fraction: ${fraction}});true;`)
      },
      goToWithFind: (index, findText) => {
        inject(
          webViewRef,
          `window.__foliate?.goToWithFind(${index}, ${JSON.stringify(findText)});true;`,
        )
      },
      goToAnchor: (index, anchor) => {
        inject(
          webViewRef,
          `window.__foliate?.goToAnchor(${index}, ${JSON.stringify(anchor)});true;`,
        )
      },
      goToElement: (index, elementId) => {
        inject(
          webViewRef,
          `window.__foliate?.goToElement(${index}, ${JSON.stringify(elementId)});true;`,
        )
      },
      setHighlights: (highlights) => {
        inject(webViewRef, `window.__foliate?.setHighlights(${JSON.stringify(highlights)});true;`)
      },
      addHighlight: (highlight) => {
        inject(webViewRef, `window.__foliate?.addHighlight(${JSON.stringify(highlight)});true;`)
      },
      removeHighlight: (id) => {
        inject(webViewRef, `window.__foliate?.removeHighlight(${JSON.stringify(id)});true;`)
      },
      clearSelection: () => {
        inject(webViewRef, `window.__foliate?.clearSelection();true;`)
      },
      copyText: (text) => {
        inject(webViewRef, `window.__foliate?.copyText(${JSON.stringify(text)});true;`)
      },
      provideChapter: (index, htmlBody) => {
        inject(
          webViewRef,
          `window.__foliate?.provideChapter(${index}, ${JSON.stringify(htmlBody)});true;`,
        )
      },
    }),
    [],
  )

  return (
    <WebView<object>
      ref={webViewRef}
      source={{ html, baseUrl: 'about:blank' }}
      style={{ flex: 1, backgroundColor: config.background }}
      originWhitelist={['*']}
      javaScriptEnabled
      domStorageEnabled
      onMessage={(e: { nativeEvent: { data: string } }) => {
        try {
          onMessage?.(JSON.parse(e.nativeEvent.data) as FoliateMessage)
        } catch (err) {
          console.warn('[FoliateReader] bad message from WebView:', err)
        }
      }}
      // A renderer that crashed or that the OS killed, and a page that failed to
      // load, post nothing from inside, so report them from here rather than
      // leave the title page up.
      onRenderProcessGone={(e: { nativeEvent: { didCrash: boolean } }) => {
        const crashed = e.nativeEvent.didCrash
        onMessage?.({ type: 'crashed', message: crashed ? 'renderer crashed' : 'renderer killed' })
      }}
      onContentProcessDidTerminate={() =>
        onMessage?.({ type: 'crashed', message: 'content process terminated' })
      }
      onError={(e: { nativeEvent: { description: string } }) => {
        const description = e.nativeEvent.description
        onMessage?.({ type: 'error', message: `WebView load error: ${description}` })
      }}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
      bounces={false}
      overScrollMode="never"
      // Suppress the iOS system selection menu items so our floating
      // ReaderSelectionToolbar doesn't end up stacked next to the system
      // menu. `menuItems={[]}` alone is insufficient on iOS 16+ (it only
      // affects the long-press path); `suppressMenuItems` blocks actions
      // via `canPerformAction:withSender:`, which is on the responder
      // chain WebKit walks when assembling its selection menu.
      // `share` (`_share:`) and `translate` (`_translate:`) are both in
      // the library's selector map (RNCWebViewImpl.m).
      // Known unresolved gap: iOS 18 Writing Tools (Apple Intelligence)
      // lives outside `canPerformAction:` and can only be suppressed via
      // `WKWebViewConfiguration.writingToolsBehavior = .none`, which
      // react-native-webview doesn't expose as a prop yet. It only renders
      // for users with Apple Intelligence enabled.
      suppressMenuItems={[
        'cut',
        'copy',
        'paste',
        'select',
        'selectAll',
        'lookup',
        'replace',
        'bold',
        'italic',
        'underline',
        'share',
        'translate',
      ]}
    />
  )
})

function inject(ref: { current: WebView<object> | null }, js: string) {
  ref.current?.injectJavaScript(js)
}

function buildHostHtml({
  chapterCount,
  initialChapter,
  initialIndex,
  initialFraction,
  initialElement,
  config,
  fontFaces,
}: {
  chapterCount: number
  initialChapter: string
  initialIndex: number
  initialFraction: number
  initialElement: string | undefined
  config: FoliateConfig
  fontFaces: ReaderFontFace[]
}): string {
  // First, so a script that fails to parse on an old WebView (the engine needs
  // Chromium 97+) is reported rather than leaving the reader on its title page.
  // The bootstrap installs its own handler once it runs.
  const errorReporter = `window.onerror = (m, _u, l) => {
  const json = JSON.stringify({ type: 'error', message: String(m) + ' @' + l });
  if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(json);
  else if (window.parent !== window) window.parent.postMessage(json, '*');
};`
  // Both scripts are .raw.js files bundled into TS modules by bundle.mjs and
  // run inside the WebView, not in this RN JS context.
  const initCall = `window.__foliateInit(${JSON.stringify(config)}, ${JSON.stringify(chapterCount)}, ${JSON.stringify(initialIndex)}, ${JSON.stringify(initialFraction)}, ${JSON.stringify(initialChapter)}, ${JSON.stringify(initialElement ?? null)}, ${JSON.stringify(fontFaces)});`
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />
<style>html, body { margin: 0; padding: 0; height: 100%; background: ${config.background}; }</style>
</head>
<body>
<script>${errorReporter}</script>
<script>${paginatorScript}</script>
<script>${bootstrapScript}</script>
<script>${initCall}</script>
</body>
</html>`
}
