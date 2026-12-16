import { describe, expect, it } from 'vitest'
import { excerptChapter, excerptText } from '../excerpt'

const chapter =
  '# Homily 4\n\nFirst paragraph.\n\n2. Second, which ends here. And goes on.\n\nThird.'

describe('excerpts of a book chapter', () => {
  it('takes paragraphs by their 1-based place, the heading counting as one', () => {
    expect(excerptText(chapter, { from: 2 })).toBe('First paragraph.')
    expect(excerptText(chapter, { from: 2, to: 3 })).toBe(
      'First paragraph.\n\n2. Second, which ends here. And goes on.',
    )
  })

  it('stops partway through a paragraph after the `until` text', () => {
    expect(excerptText(chapter, { from: 3, until: 'ends here.' })).toBe(
      '2. Second, which ends here.',
    )
  })

  it('has no passage where the chapter is shorter or `until` never occurs', () => {
    expect(excerptText(chapter, { from: 4, to: 6 })).toBeUndefined()
    expect(excerptText(chapter, { from: 3, until: 'nowhere' })).toBeUndefined()
  })

  it('gives each language its own passage, and leaves out a language it names none for', () => {
    const passages = excerptChapter(
      { 'en-US': chapter, 'pt-BR': '# Homilia 4\n\nPrimeiro.\n\nSegundo.', la: 'Primum.' },
      { 'en-US': { from: 2 }, 'pt-BR': { from: 3 } },
    )
    expect(passages).toEqual({ 'en-US': 'First paragraph.', 'pt-BR': 'Segundo.' })
  })
})
