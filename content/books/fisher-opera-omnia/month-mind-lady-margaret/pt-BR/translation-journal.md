# Diário de tradução — Sermão no Mês de Memória de Lady Margaret Beaufort (pt-BR)

Fonte: en-US/ (A mornynge remembraunce ... of the Countesse of Rychemonde, EEBO-TCP A00766, grafia original de 1509).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| month's mind (moneth mynde) | mês de memória | como no `book.json`; ver nota 1 |
| mornynge remembraunce | recordação fúnebre | título |
| noble prynces / countesse | nobre princesa / condessa | |
| Margarete (a condessa; sua mãe) | Margarida | forma portuguesa usual para a realeza; o nome do livro em `book.json` mantém "Lady Margaret Beaufort" |
| our sauyour Ihesu / cryst Ihū | nosso Salvador Jesus / Cristo Jesus | |
| Martha / Lazarus / bethany | Marta / Lázaro / Betânia | |
| kynge Edwarde the.iij. / Henry ye.vi. / Henry ye.viii. | rei Eduardo III / Henrique VI / Henrique VIII | |
| Johan duke of Somerset / duke of suth folke | João, duque de Somerset / duque de Suffolk | |
| Edmonde erle of Rychemonde | Edmundo, conde de Richmond | |
| prynce Arthur | príncipe Artur | |
| saynt Nycholas / saint Anthony / mary Maudeleyn / saynt Katheryn | São Nicolau / Santo Antônio / Maria Madalena / Santa Catarina | |
| Boecius / Bonauēture / saynt Austyn / saynt Gregory / saynt Poule | Boécio / Boaventura / Santo Agostinho / São Gregório / São Paulo | Boaventura sem "São", como na fonte |
| doctours / theologyens / phylosophers | doutores / teólogos / filósofos | |
| holy faders | santos padres | |
| my lorde of London | meu senhor de Londres | o bispo de Londres; nota 2 |
| matynes of our lady / euensonges | matinas de Nossa Senhora / vésperas | |
| dyryges & cōmendacyons | *Dirige* e encomendações | nota 3 |
| crowne of our lady / aues | coroa de Nossa Senhora / ave-marias | nota 4 |
| stacyons | estações | |
| closet | oratório | |
| housylde | comungava | |
| aneled | recebeu a unção | |
| chapelayne / preestes / clerkes | capelão / sacerdotes / clérigos | |
| suters | pleiteantes | |
| shertes & gyrdyls of heere | camisas e cintos de crina | |
| Pater noster | *Pater noster* | mantido em latim, como na fonte |

## Decisões

- O título (`#` e toc) vem cortado na fonte ("countesse o"); completado como "condessa de Richmond e Derby", segundo a descrição do `book.json`.
- O latim das citações é reproduzido tal como na transcrição TCP, com abreviaturas (ꝭ, ꝓ, ꝙ, ī, ū) e erros, em itálico. Quando o pregador dá a tradução, ela é traduzida; quando não dá, a tradução e a referência vão em nota do tradutor.
- Nenhuma referência bíblica no texto: a fonte não as dá. Identificadas em notas (6, 7, 8, 9, 10, 12). Salmos na numeração da Vulgata.
- Tratamento: vós para o auditório e para Cristo e Deus (inclusive nas falas de Marta e dos profetas); tu na fala de Jesus a Marta ("teu irmão ressuscitará", "Crês nisto?").
- "Syr" dito pelos ouvintes ao pregador → "Senhor".
- ¶13 "I saw yt lyfe shall neuer haue ende": "saw" é erro por "said"; traduzido "disse".
- ¶13 "con[…]ort": a lacuna da transcrição cobre uma letra; traduzido "console", sem marcador.
- ¶13 "Seīatur corpus aīale…" e afins: espaços estranhos do latim mantidos como na fonte.
- Notas do tradutor (12): 1 mês de memória; 2 bispo de Londres; 3 *Dirige* e encomendações; 4 coroa de Nossa Senhora; 5 Salmo 118:136; 6 Lucas 10:41 (latim truncado); 7 Mateus 25:40; 8 citações de ¶10; 9 citações de ¶11 e a oração *Deus cui proprium est misereri*; 10 1 Coríntios 15:42-44 e os dotes do corpo glorioso; 11 cátedras e colégios de Cambridge e Oxford; 12 João 11:24-27, Provérbios 13:12 e a frase de São Gregório. Densidade acima do usual porque grande parte do latim não vem traduzida pelo pregador.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of the one chapter (13 paragraphs, 12 translator's notes), book.json and the journal; completeness, fidelity, references and notes check out, and there are no fixes.
- Rejected: pt-BR/chapter-01.md [5] — Audit flags the repeated word “Martha martha”. — It is the source's Latin quotation of Lucas 10:41, reproduced as the journal decided.
- Rejected: pt-BR/chapter-01.md [4]–[13] — Audit flags emphasis markers that differ from the source. — The added italics mark retained Latin and the *Dirige*, which is the house rule.
- Rejected: pt-BR/translation-journal.md (Key Terms, aneled) — Audit reports “recebeu a unção” ×0 in pt-BR. — ¶13 has “receber a unção”, the same term in another verb form; the row states the rendering, not an exact string.
- Rejected: pt-BR/chapter-01.md [4] — “jantar” is set at ten o'clock in the morning. — In older Portuguese “jantar” is the main midday meal, set against “ceia” for supper; the hours are given in the text, so the reader is not misled.
- Rejected: pt-BR/chapter-01.md [12] — “in Englysshe” is rendered “em português”. — It is the usual adaptation of a gloss formula in translation, and the sense (the vernacular rendering of the Latin) is kept.
- Rejected: pt-BR/chapter-01.md [13] — “vós sois o Cristo … que veio” mixes persons. — “que veio” agrees with its antecedent “o Filho de Deus”, which is grammatical.
- Rejected: pt-BR/chapter-01.md footnotes 2, 4, 6–12 — Checked the factual claims: Scripture references (Vulgate), the Brigittine crown of 63 aves, Fisher as bishop of Rochester in 1509, the Lady Margaret professorships and preachership, Christ's and St John's Colleges, and the death date of 29 June 1509. — All are correct.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos 13 parágrafos, das 12 notas, do book.json e do diário; encontrada uma construção que obscurece a filiação.
- `pt-BR/chapter-01.md` [2]: “de quem se tornou mãe do rei” → “com quem se tornou mãe do rei” — A fonte diz que Edmundo foi o pai do filho dela, o rei falecido. A construção com «de quem» fica truncada e obscurece essa relação. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of chapter-01 [1]–[3] and the footnotes: the round-2 fix is correct and nothing else is wrong.
- Rejected: pt-BR/chapter-01.md [2] — Check of the round-2 change “com quem se tornou mãe do rei”. — The source reads “By whom she was made moder of ye kinge yt deed is”. “Com quem” correctly makes Edmundo the father, and the sentence and its neighbours stay grammatical.
- Rejected: pt-BR/chapter-01.md [2] — “within ye.iiii. degre of maryage” is rendered only “dentro do quarto grau”. — The degree is the canonical degree of kinship, so the Portuguese loses nothing the reader needs. It is a defensible condensation.
- Rejected: pt-BR/chapter-01.md [2] — “esta recebeu algum acréscimo” looks like it lacks an antecedent. — “esta” refers back to “linhagem”, which matches “it toke some encreasement” in the source.
