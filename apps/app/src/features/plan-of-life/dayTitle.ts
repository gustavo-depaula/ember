// A program's days as its pages name them, in a module free of React Native: the website sets
// its novena pages from the same words.

export function roman(n: number): string {
  const numerals = [
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ] as const
  let out = ''
  let rest = n
  for (const [value, glyph] of numerals) {
    while (rest >= value) {
      out += glyph
      rest -= value
    }
  }
  return out
}

// "Dia 4: Minha luz — uma lâmpada para a mente" → name "Minha luz", sub "uma
// lâmpada para a mente". The numeral is the page's own, so the title's goes:
// "Dia 1 — Toda a humanidade", "Dia 1 · Perguntas 1–6", "1. O Credo" name
// only what follows it.
export function splitDayTitle(title: string): { name: string; sub?: string } {
  const bare = title.replace(/^[^:]*\d[^:]*:\s*/, '').replace(/^\d+\.\s+/, '')
  const [head, ...rest] = bare.split(/ — | · /)
  const sub = rest.join(' — ') || undefined
  if (sub && /^\D*\d+\s*$/.test(head)) return { name: sub }
  return { name: head, sub }
}
