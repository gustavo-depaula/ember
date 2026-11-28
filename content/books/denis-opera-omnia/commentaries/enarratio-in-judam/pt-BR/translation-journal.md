# Diário de tradução — Comentário a Judas (pt-BR)

Fonte: la/, Doctoris Ecstatici D. Dionysii Cartusiani Opera Omnia, tom. XIV (Montreuil–Tournai, 1896–1913).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dionysius Cartusianus | Dionísio, o Cartuxo | |
| Enarratio / Elucidatio | Comentário / Elucidação | |
| B. Judas | São Judas | “o bem-aventurado Judas” quando a fonte diz *B. Judas* em aposição |
| Apostolus | o Apóstolo | |
| Dominator et Dominus | Dominador e Senhor | mantém o par, que liga ao intróito *Ecce advenit dominator Dominus* |
| solus (Dominator, Deus) | único | |
| dominatio | dominação | |
| majestas | majestade | |
| Imperet tibi Dominus / Jubeat tibi Dominus | Que o Senhor te ordene / Que o Senhor te mande | |
| præscripti | descritos de antemão | Dionísio glosa por anunciados nas Escrituras e preconhecidos |
| supercertari | combater | |
| viatores / comprehensores / Beati | viadores / compreensores / bem-aventurados | |
| patria | pátria | o céu |
| caritas / dilectio / amor | caridade / dileção / amor | |
| reatus | reato | |
| reprobi / electi | réprobos / eleitos | |
| pietas (Christi, lex pietatis) | clemência | em citações bíblicas, “piedade” |
| quæstus | lucro | |
| illusores | escarnecedores | |
| animales | animais | Dionísio glosa *sensuales* |
| Vas electionis | Vaso de eleição | São Paulo |
| Glossa / Beda / Damascenus | a Glosa / Beda / o Damasceno | sem título, como na fonte |
| Hieronymus | Jerônimo | sem título, como na fonte |
| Sententiæ / Decretum | *Sentenças* / *Decreto* | Pedro Lombardo / Graciano |
| Michael / Moyses / Enoch | Miguel / Moisés / Henoc | |
| Balaam / Balac / Core / Cain | Balaão / Balac / Coré / Caim | |
| Adama, Seboim, Segor | Adama, Seboim, Segor | formas da Vulgata |
| Jesus filius Josedec | Jesus, filho de Josedec | forma da Vulgata (Zacarias 3) |
| Seth, Enos, Cainan, Malaleel, Jared | Set, Enós, Cainã, Malaleel, Jared | |
| Taddæus / Simon Zelotes | Tadeu / Simão Zelote | |
| Eccli. / Sap. / Thren. / Cant. / Paralip. | Eclesiástico / Sabedoria / Lamentações / Cântico dos Cânticos / Paralipômenos | |
| I–IV Reg. | 1–4 Reis | numeração da Vulgata (2 Reis = 2 Samuel) |
| Ps. | Salmos | numeração da Vulgata mantida |

## Decisões

- Notas do tradutor acrescentadas ao fim do parágrafo de definições de notas de cada capítulo, para não alterar a contagem de parágrafos: c001 [^43] (*Sentenças* de Pedro Lombardo, livro I, dist. 21), [^44] (intróito da Epifania), [^45] (*Decreto* de Graciano); c002 [^63] (Vaso de eleição = São Paulo).
- As chamadas de nota mantêm a posição da fonte, mesmo quando o OCR as deslocou (ex.: c001 [^4] Atos 1:13 após a citação de Provérbios; c001 [^28]/[^29] trocadas). Não foram reordenadas.
- Referências com erro de OCR corrigidas nas definições: “u” → 2, “xu” → 12 (II Petr. u, 4; Dan. xu, 1; Matth. xu, 36; Philipp. u, 21); capítulo omitido completado (1 Tim. , 6 → 1 Timóteo 6:6; Rom. , 12 → Romanos 6:12).
- c001 [12]–[13]: a frase cortada na quebra de página foi traduzida em dois parágrafos, mantendo o corte; a letra de coluna “A” no início de [13] foi omitida.
- c002 [6]–[7]: a referência marginal “Tob. IX, 12.” que abre [7] foi mantida, entre parênteses, antes da citação de Tobias.
- Os dois títulos repetidos “ENARRATIO IN EPISTOLAM BEATI JUDÆ” (c001 [2] e [3]) foram ambos traduzidos, como na fonte.
- “Vinculis æternis”: mantida a discussão de ablativo e dativo de Dionísio; “em cadeias” (ablativo) e “para os grilhões” (dativo) seguem o sentido que ele dá a cada caso.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Read c001 and c002 in full against the Latin, together with the footnotes, journal and book.json; one spelling fix (afetuosissimamente), and everything else is faithful and complete.
- `pt-BR/c002.md` [17]: “exorta afetuosíssimamente aos Filipenses” → “exorta afetuosissimamente aos Filipenses” — an adverb formed from a superlative loses the accent: afetuosissimamente
- Rejected: pt-BR/c001.md [8], [9], [16]; c002 [7] — emphasis-marker and parenthesis counts differ from the source — adjacent italic spans were merged, '(inquit)' was rendered with commas, and the Tobias reference was put in parentheses as the journal records; no content was lost
- Rejected: pt-BR/c001.md [5], [13], [22]; c002 [17], [25] — added italics and extra footnote markers — work titles (*Dos homens ilustres*, *Decreto*) are italicized, and the translator's notes [^43]–[^45] and [^63] are recorded in the journal; their facts are correct (Lombardo I d. 21 on 'solus'; Introit of the Epiphany; Gratian, 12th century; Acts 9:15)
- Rejected: pt-BR/c002.md [4] — 'é devido e ameaça aqueles' joins verbs with different regency on one complement — the zeugma is acceptable and the sense is clear; rewording would split the italicized lemma
- Reavaliado na rodada 2: pt-BR/c002.md [20] — as duas ocorrências de “arguí” devem ser “argui”; a sequência “gui” de “arguir” não segue a regra de acentuação de “possuí”.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 3 minor. Leitura integral dos dois artigos, notas, book.json, diário e alertas: um defeito de sentido, duas ocorrências de acentuação incorreta e uma justificativa incorreta no diário.
- `pt-BR/c002.md` [12]: “Henoc, o sétimo depois de Adão” → “Henoc, o sétimo a partir de Adão” — «Septimus ab Adam» inclui Adão na contagem, como esclarecem a glosa e a genealogia imediatamente seguintes. *(meaning)*
- `pt-BR/c002.md` [20]: “E a estes, já julgados, arguí” → “E a estes, já julgados, argui” — O imperativo da segunda pessoa do plural de «arguir» escreve-se «argui», sem acento. A sequência «gui» não segue a regra de «possuí» invocada na rodada anterior.
- `pt-BR/c002.md` [20]: “a estes, digo, arguí,” → “a estes, digo, argui,” — A mesma forma do imperativo plural escreve-se «argui», sem acento.
- `pt-BR/translation-journal.md`: “- Rejected: pt-BR/c002.md [20] — the accent on 'arguí' — the second-person plural imperative of 'arguir' has a stressed 'i' in hiatus and takes the accent, as in 'possuí'” → “- Reavaliado na rodada 2: pt-BR/c002.md [20] — as duas ocorrências de “arguí” devem ser “argui”; a sequência “gui” de “arguir” não segue a regra de acentuação de “possuí”.” — A justificativa ortográfica da rodada anterior está incorreta; a forma do imperativo plural é «argui».
- Rejected: pt-BR/c002.md [23] — «Atualmente» como tradução de «actualiter» poderia parecer um falso cognato. — No contexto escolástico, admite o sentido técnico de «em ato», coerente com a distinção seguinte entre exercício e poder.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c002 [11]–[13] and [19]–[21]: the round 2 fixes are correct ('o sétimo a partir de Adão', both 'argui', and the journal note), and the paragraphs shown have no defects.
- Rejected: pt-BR/c002.md [20] — 'argui' without the accent could seem to need one by the hiatus rule, as in 'possuí' — In 'arguir' the 'gu' is read as /gw/, so the 'i' does not form a hiatus with a vowel. The imperative 'argui' is an oxytone ending in 'i' and takes no accent, like 'distingui'. The round 2 fix and the journal note are correct.
- Rejected: pt-BR/c002.md [20] — 'instruí-o' could seem to carry a wrong accent — The vós imperative of 'instruir' is 'instruí', with the stressed 'i' in hiatus after 'u'. The accent stays before the enclitic, so the form is correct.
- Rejected: pt-BR/c002.md [19] — 'incessante conservação' and 'incessantemente' repeat the same root in one sentence — This is a style choice, not a defect. The Latin has two different words, 'indesinentem' and 'incessabiliter', and the sense is kept.
