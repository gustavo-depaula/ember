# Diário de tradução — O céu na terra (Segundo retiro) (pt-BR)

Fonte: en-US/, *The Praise of Glory*, trad. Beneditinas de Stanbrook, 1913/1914, apêndice (texto de OCR).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| St. Elisabeth / Sister Elizabeth of the Trinity | Santa Elisabete / Irmã Elisabete da Trindade | como em `book.json` |
| Elizabeth (prima de Maria) | Isabel | forma bíblica |
| Blessed Trinity / most Blessed Trinity | Santíssima Trindade | |
| Holy Ghost / Holy Spirit | Espírito Santo | |
| the Word | o Verbo | "Thy Word" (Lc 1:38) → "a vossa Palavra" |
| Master / divine Master | Mestre / divino Mestre | |
| abide / abode | permanecer / morada | |
| recollection | recolhimento | |
| abyss / bottomless abyss | abismo / abismo sem fundo | |
| praise of glory | louvor de glória | o nome espiritual da autora |
| praise of the glory | louvor da glória | distinção mantida da fonte |
| Laudem gloriæ | *Laudem gloriæ* | latim mantido; nota do tradutor |
| Our Lady / the Blessed Virgin | Nossa Senhora / a Santíssima Virgem | |
| the Samaritan woman | a samaritana | |
| the Magdalen / Magdalene | Madalena | |
| St. John of the Cross | São João da Cruz | |
| "Spiritual Cant." / "The Living Flame" | *Cântico espiritual* / *Chama viva de amor* | "Stan." → "estrofe" |
| Pere Lacordaire | padre Lacordaire | |
| charity (Douay) | caridade | 1 Jo 3:1; 4:16 |

## Decisões

- O OCR deforma os sinais de nota de rodapé de página (*, †, ‡, §, ‖, ¶) em letras e símbolos soltos (`t`, `f`, `J`, `X`, `\`, `I`, `H`, `^`, `||`). Foram restituídos aos sinais tipográficos, casando cada sinal do texto com a linha de notas correspondente. Os marcadores `[^N]` da fonte, embora ligados pelo conversor a notas de outras páginas, ficam no mesmo lugar, sem correção.
- As linhas de notas de página e as quebras de página no meio da frase (dias 3, 6, 7, 8, 10) são mantidas como parágrafos próprios; a tradução corta a frase no mesmo ponto.
- Retirado o cabeçalho corrido "SECOND RETREAT 303" (dia 10, ¶6), artefato de paginação.
- Referências em algarismos romanos convertidas para capítulo:versículo. Restituídas pelo contexto as referências ilegíveis no OCR: "St. Luke xvii. ftl" → Lucas 17:21; "LCu0r'-XV'n1'" → 1 Coríntios 15:31 (*Quotidie morior*); "St. John iv. i*" → João 4:14; "Ibid., i. 1 1" → 1:11.
- "See note, p. 128" (dia 4) mantido como "Ver nota, p. 128": remete à página da edição inglesa.
- Corrigidos erros evidentes de OCR: "justitia" → *justitiæ*, "Laudem Gloria" → *Laudem gloriæ*, "fi delis" → *fidelis*, acentos franceses perdidos na citação de Lacordaire, "ot"/"beins" (dia 6).
- Dia 6, ¶2: a fonte abre as aspas da citação de São Paulo e não as fecha; as aspas fecham depois de "fogo consumidor", e a glosa da autora fica fora delas.
- Pronomes que se referem a Deus em minúscula ("ele", "nele"), como nas Bíblias brasileiras modernas.
- Tratamento de Deus por "vós" (Jo 17:24, Is 45:15, Lc 1:38, Pai-Nosso); "Permanecei em mim" no plural, como dito aos discípulos.
- Primeira pessoa da autora no feminino ("renuncio a mim mesma", "ser transformada").
- Notas do tradutor: dia 3 [^2] (tradução da citação francesa de Lacordaire); dia 9 [^3] (*Speculum justitiæ* e *Virgo fidelis*, invocações da Ladainha Lauretana), posta depois do ¶4 para não cortar a frase partida entre os ¶2 e ¶3; dia 10 [^4] (*Laudem gloriæ*, Efésios 1:12 na Vulgata, nome espiritual da autora).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of all ten days, book.json and journal; no defects found; audit flags trace to OCR footnote signs, Roman-numeral references and the page-split Magnificat quotation.
- Rejected: audit: Scripture references differ (20 paragraphs) — pt-BR has references where the source shows none — The source writes references in Roman numerals, which the audit does not parse, and some are garbled by OCR. Each converted reference checks against its source line and context, as the journal's decisions describe.
- Rejected: audit: emphasis markers differ (10 paragraphs) — asterisk count differs from the source — The differences come from footnote signs (* restored or OCR-garbled, e.g. 'iv. i*' → 4:14) and from italics added to retained Latin/French (*Quotidie morior*, *Speculum justitiæ*, *fiat*, *Sanctus*, the Lacordaire quotation), as house style requires.
- Rejected: audit: unbalanced quotes, pt-BR/day-09.md [2]-[3] — 7 opening vs 6 closing quotes in [2], 1 vs 2 in [3] — The Magnificat quotation opens in [2] and closes in [3]. The sentence is split at the same page break as in the source.
- Rejected: pt-BR/day-10.md [3] — footnote sign ‡ after 'ternura' has no matching note line in day 10 — The source sign ('\') has no note line in this extract either. The translation keeps it as found; inventing a note would be wrong.
- Rejected: pt-BR/day-07.md [4] — 'spiritual gifts' rendered 'bens espirituais' — This is a defensible rendering in the vocabulary of St. John of the Cross. The sense is unchanged.
- Rejected: pt-BR/day-03.md [2] — 'the more it is centred in Him' rendered 'mais se concentra nele' — This is a defensible paraphrase. The sense of the soul being drawn into God's centre is kept.
- Rejected: pt-BR/day-03.md [^2], pt-BR/day-10.md [^4] — translator's notes on Lacordaire and Laudem gloriæ — The facts are correct: Lacordaire (1802-1861) was a French Dominican and wrote 'Sainte Marie-Madeleine'. Eph 1:12 in the Vulgate reads 'ut simus in laudem gloriae eius', and Elisabeth signed her late letters with the name.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos dez dias, das notas, de book.json e do diário, com conferência dos alertas mecânicos; nenhum defeito objetivo encontrado.
