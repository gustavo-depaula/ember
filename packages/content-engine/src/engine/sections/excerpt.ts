import type { ContentLanguage, LocalizedContent, ProseExcerpt } from '../../types'

type ExcerptSpec = ProseExcerpt | Partial<Record<ContentLanguage, ProseExcerpt>>

const isExcerpt = (spec: ExcerptSpec): spec is ProseExcerpt => 'from' in spec

/**
 * The passage of each language's chapter that `spec` names. A language the
 * spec gives no passage for is left out; a passage that isn't there (the
 * chapter has fewer paragraphs, `until` never occurs) is `undefined` for that
 * language, so the caller can say so rather than show the wrong text.
 */
export function excerptChapter(
  chapter: LocalizedContent,
  spec: ExcerptSpec,
): Record<string, string | undefined> {
  const out: Record<string, string | undefined> = {}
  for (const [lang, text] of Object.entries(chapter)) {
    if (!text) continue
    const passage = isExcerpt(spec) ? spec : spec[lang as ContentLanguage]
    if (!passage) continue
    out[lang] = excerptText(text, passage)
  }
  return out
}

export function excerptText(text: string, { from, to, until }: ProseExcerpt): string | undefined {
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim())
  const last = to ?? from
  if (from < 1 || last < from || last > paragraphs.length) return undefined
  const passage = paragraphs.slice(from - 1, last).join('\n\n')
  if (until === undefined) return passage
  const at = passage.indexOf(until)
  return at < 0 ? undefined : passage.slice(0, at + until.length)
}
