# Diário de tradução — Oito questões do Antigo Testamento [duvidoso] (pt-BR)

Fonte: la/, texto maurino (Beneditinos de Saint-Maur, 1679-1700) conforme impresso em Migne, Patrologia Latina, em augustinus.it.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| De octo quaestionibus ex Veteri Testamento | Oito questões do Antigo Testamento | Título dos metadados; mantida a indicação [duvidoso]. |
| Aurelius Augustinus Hipponensis / Augustinus | Agostinho de Hipona / Agostinho | Conforme as obras irmãs. |
| Deus / Dominus / Christus / Verbum | Deus / Senhor / Cristo / Verbo | Conforme as obras irmãs. |
| Spiritus Sanctus / Pater | Espírito Santo / Pai | Conforme as obras irmãs. |
| sapientia Dei / ars Dei | sabedoria de Deus / arte de Deus | Imagem do pintor no § 2. |
| susceptio hominis | assunção do homem | Conforme “susceptio” = assunção nas obras irmãs. |
| iustitia generalis / placitum societatis humanae | justiça geral / pacto da sociedade humana | Prefácio. |
| modus in concessis | medida nas coisas permitidas | Prefácio. |
| profectus / proficere / perfectus | progresso / progredir / perfeito | Jogo lexical do § 3. |
| Ecclesia / Apostolus / Evangelium / Evangelista | Igreja / Apóstolo / Evangelho / Evangelista | “Apóstolo” absoluto designa Paulo. |
| caritas / tristitia | caridade / tristeza | §§ 4 e 6. |
| Ecclesiasticus / Proverbia / Canticum canticorum / Deuteronomium | Eclesiástico / Provérbios / Cântico dos Cânticos / Deuteronômio | Livros bíblicos citados pelo nome. |
| Paulus / Apollo / Cephas / Ioannes | Paulo / Apolo / Cefas / João | Nomes bíblicos. |
| Israelitae / Iudaei | israelitas / judeus | § 8.1. |
| caliga / domus excalciati | sandália / casa do descalçado | Rito do levirato (§ 7). |
| octavo Kalendas Apriles / Ianuarias | a oito das calendas de abril / de janeiro | Datação romana conservada; nota 2. |
| agnus / aries | cordeiro / carneiro | Contraste final do § 8.2. |

## Decisões

- O texto não traz citações bíblicas referenciadas; nenhuma referência foi acrescentada no texto.
- “Praefatio”, que a fonte funde ao início do parágrafo 2, foi mantido no mesmo parágrafo como “Prefácio.”.
- Números de seção (1. a 8.2.) em negrito inerte.
- A frase inicial do § 3 (“Item quomodo volo velle mori…”), de sintaxe abrupta, foi traduzida literalmente, sem reconstrução conjectural.
- Asteriscos desencontrados da fonte (§§ 4, 6, 7, 8.1) foram normalizados em itálicos coerentes, sem alterar o texto citado.
- Falas dentro de citações e no § 3 seguem a fonte, introduzidas por dois-pontos, sem aspas acrescentadas.
- Nota do tradutor 1 (§ 4): o Eclesiástico (Sirácida) é atribuído a Salomão segundo o uso antigo.
- Nota do tradutor 2 (§ 8.1): equivalência das datas romanas (25 de março, 25 de dezembro) e tradição da coincidência entre concepção e paixão.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 3 minor. Full read of ch001 (11 paragraphs), the journal and book.json. Two footnote markers were missing and one date phrase had a wrong article; the translation is otherwise faithful.
- `pt-BR/ch001.md` [6]: “*Eclesiástico* de Salomão:” → “*Eclesiástico* de Salomão[^1]:” — Footnote [^1] is defined, and the journal places it at § 4, but no marker occurs in the text, so the note is never shown.
- `pt-BR/ch001.md` [10]: “o seu nascimento, contam-se” → “o seu nascimento[^2], contam-se” — Footnote [^2] is defined, and the journal places it at § 8.1, but no marker occurs in the text, so the note is never shown.
- `pt-BR/ch001.md` [10]: “até as oito das calendas de janeiro” → “até a oito das calendas de janeiro” — Source 'ad octavum Kalendas Ianuarias'. The plural article 'as' fits no noun and reads like a clock time. Use the form of the date idiom given in the Key Terms table, as in 'a oito das calendas de abril'.
- Rejected: pt-BR/ch001.md [7]-[11] — Emphasis-marker and parenthesis counts differ from the source. — The source scatters asterisks inside quotations, which the journal normalises. The dashes in § 8.2 became parentheses without changing the sense.
- Rejected: pt-BR/ch001.md [6] — 'Perverso enim corde resistit tristitiae' is rendered with 'ele' as subject, resisting with a perverse heart. — The Latin is open, and this reading is defensible in context.
- Rejected: pt-BR/ch001.md [5] — 'perveneram' is rendered as 'tivesse chegado'. — The journal states that this abrupt sentence is rendered literally. The conditional sense is defensible.
- Rejected: pt-BR/ch001.md footnote [^2] — Attribution to *A Trindade*, livro IV. — Correct: De Trinitate IV.5.9 places the conception and the passion on 25 March.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos 11 parágrafos, das notas, do diário e de book.json; encontrado um defeito de sentido.
- `pt-BR/ch001.md` [5]: “aquilo que recusam a fim de se tornarem perfeitos, queiram-no” → “para se tornarem perfeitos, queiram aquilo que recusam” — Em 'quod nolunt ut perfecti sint, velint', tornar-se perfeito é a finalidade de querer aquilo que recusam, não de recusá-lo. A tradução liga a finalidade ao verbo errado. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [4]-[6] and footnote [^1]: the round-2 change in [5] is a defensible reading of an ambiguous Latin clause and fits its neighbours; no defects found.
- Rejected: pt-BR/ch001.md [5] — The round-2 fix attaches 'ut perfecti sint' to 'velint'. The source's own parallel 'ideo se nolle mori ut proficiant' argues for attaching it to 'nolunt': what they refuse in order to be perfect, let them will it, and they are perfect. — The Latin word order allows both readings, and the new wording is sound in context. Choosing between two defensible readings is not an objective defect. The previous wording was equally defensible, so the change should not be reverted either.
- Rejected: pt-BR/ch001.md [5] — 'Non enim hoc est videre ... quod est etiam amare' is rendered as 'ver ... não é o mesmo que também amá-lo', which might seem to break the argument. — This is a literal rendering of the source. 'Quod in cuius animo effectum fuerit' then refers to the loving and desiring, so the passage reads coherently.
