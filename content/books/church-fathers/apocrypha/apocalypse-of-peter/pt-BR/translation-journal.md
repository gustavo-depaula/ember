# Diário de tradução — Apocalipse de Pedro (c. 130) (pt-BR)

Fonte: en-US/ (tradução de Andrew Rutherfurd, Ante-Nicene Fathers, vol. 9, ed. Allan Menzies, 1896; revisão de Kevin Knight para New Advent).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Apocalypse of Peter (c. 130) | Apocalipse de Pedro (c. 130) | |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| Lord / Lord God / God | Senhor / Senhor Deus / Deus | Conforme os livros irmãos. |
| the twelve disciples / brethren | os doze discípulos / irmãos | |
| righteous / righteousness / way of righteousness | justos / justiça / caminho da justiça | Conforme os livros irmãos. |
| sons of perdition / sons of lawlessness | filhos da perdição / filhos da iniquidade | |
| false prophets / false witnesses | falsos profetas / falsas testemunhas | |
| æon | éon | Conforme Apocalipse de Sedrac (“éons”). |
| high-priests | sumos sacerdotes | Conforme Narrativa de José de Arimateia. |
| punishment / punishing angels / tormenting angels | castigo / anjos que castigavam / anjos atormentadores | |
| evil spirits / worms | espíritos malignos / vermes | |
| mire / pitch / gore | lodo / pez / sangue | |
| spikenard | nardo | |
| usurers / interest on interest | usurários / juros sobre juros | |
| carven images | imagens esculpidas | |
| commandment | mandamento | Conforme os livros irmãos. |

## Decisões

- Os números de versículo da edição, inclusive os que abrem parágrafo, vão em negrito inerte (`**4.**`), para não virarem marcadores de lista; os que a fonte segue de vírgula (“7,”) ficam `**7**,`. O versículo 2, ausente na fonte, continua ausente.
- Mantidas as reticências iniciais e finais (“...”, “. ..”) da fonte, que marcam o caráter fragmentário do texto.
- Tratamento: “your brethren”, “ye desired” e “your high-priests”, dirigidos aos discípulos, em *vós* plural; “O God, your judgment is just” em *vós* reverente.
- Mantido em itálico o *E* que a edição supre no v. 23.
- Nota do tradutor [^1], após as reticências iniciais do v. 1, sobre o fragmento de Akhmim: explica por que o texto começa e termina no meio de uma frase.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of ch001 (20 paragraphs), footnote, book.json and journal: the text is faithful and complete; one translator's note was cut back to remove an unsupported claim about the missing v. 2.
- `pt-BR/ch001.md` [2]: “Daí as reticências no início e no fim, e a falta do versículo 2.” → “Daí as reticências no início e no fim.” — The note says the missing v. 2 is explained by the fragment starting and ending mid-sentence. That does not account for a gap inside the text, and the cause of the gap in the edition's numbering cannot be confirmed. Cut back to what is certain.
- Rejected: pt-BR/ch001.md [2]–[20] — Mechanical audit: emphasis markers differ. — The journal's documented decision sets verse numbers in inert bold (`**4.**`, `**7**,`). The italic *E* in v. 23 is kept from the source.
- Rejected: pt-BR/ch001.md [11] — 'smitten by those beasts' rendered 'mordidos por aquelas feras'. — The beasts are the snakes just named, so 'mordidos' is a defensible rendering of 'smitten'. The sense is unchanged.
- Rejected: pt-BR/ch001.md [17] — 'imersos' added in 'imersos até os joelhos'. — 'Imersos' makes explicit what 'up to their knees' in a lake of pitch already says. Nothing is added to the meaning.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Lidos os 20 parágrafos, a nota, book.json, o diário e os alertas mecânicos; encontrada apenas uma indicação incorreta de localização no diário.
- `pt-BR/translation-journal.md`: “Nota do tradutor [^1], após o v. 3,” → “Nota do tradutor [^1], após as reticências iniciais do v. 1,” — O diário indica uma localização incorreta: o marcador está após as reticências iniciais do versículo 1.
- Rejected: pt-BR/ch001.md [20] — A oração final fica sintaticamente incompleta. — A fonte também termina com uma oração incompleta; a tradução preserva o caráter fragmentário do texto.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of the one journal fix (location of note [^1]): consistent with the earlier rounds; no defects found.
- Rejected: pt-BR/translation-journal.md — Location of translator's note [^1] changed to after the opening ellipsis of v. 1. — Round 1 places the note in ch001 [2], which opens the text with an ellipsis. Nothing shown contradicts the new location.
- Rejected: pt-BR/ch001.md [2]–[20] — Mechanical audit: emphasis markers differ. — Already rejected in round 1. The extra markers are the bold verse numbers set by the journal's decision; no new argument.
