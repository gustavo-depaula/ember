# Diário de tradução — Sermão sobre a Regra dos Frades Menores (pt-BR)

Fonte: la/, *S. Bonaventurae Opera omnia*, tom. VIII (Quaracchi, 1898), pp. 438-448, via OCR do Archive.org.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Bonaventura | São Boaventura | |
| Regula (bullata) | Regra | maiúscula quando é a Regra franciscana; “regra” minúscula nas citações bíblicas e no jogo de palavras |
| regula aurea | regra de ouro | ¶15; nota do tradutor sobre Josué 7 |
| regulare / regulatus | regular / regulado | “in regulato” → “naquele que vive sob a regra” |
| Frater / Fratres | Frade / Frades | maiúscula da fonte; “frater” minúsculo e vocativos → “irmão(s)” |
| Fratres Minores | Frades Menores | |
| Religio / Ordo | Religião / Ordem | “Religião” no sentido de instituto religioso |
| Religiosus | Religioso | |
| Minister generalis / provincialis | Ministro geral / provincial | |
| Custos / Guardianus | Custódio / Guardião | |
| Capitulum generale | Capítulo geral | |
| praelatus / subditus | prelado / súdito | |
| beatus Franciscus / sanctus Franciscus | o bem-aventurado Francisco / São Francisco | como a fonte |
| Pater noster (¶29) | o nosso Pai | São Francisco; nota do tradutor |
| Pater noster (oração) | Pai-nosso | |
| Papa Honorius / Innocentius | Papa Honório / Inocêncio | |
| Gregorius (¶16) | Gregório | Gregório IX; nota do tradutor |
| Augustinus / Gregorius / Bernardus | Agostinho / Gregório / Bernardo | sem “Santo/São”, como o autor |
| Philosophus / Averroes | o Filósofo / Averróis | |
| Glossa | a Glosa | |
| Apostolus / Sapiens | o Apóstolo / o Sábio | |
| Achor | Acor | nota do tradutor |
| Rechabitae | recabitas | |
| sapere | ter gosto | nota do tradutor no ¶2 |
| contemplatio | contemplação | |
| devotio determinata / indeterminata | devoção determinada / indeterminada | |
| zelus animarum | zelo das almas | |
| passio | sofrimento | |
| mitis / mansuetus | manso / mansueto | |
| modestia / modus | modéstia / modo, medida | |
| poenitudo | arrependimento | |
| compassio veniae / providentiae | compaixão do perdão / da providência | |
| subauctoritas | autoridade delegada | |
| lex fomitis | lei da concupiscência | |
| quatuor dotes corporis | quatro dotes do corpo | nota do tradutor |
| opere quadro ad regulam | em obra quadrada, segundo a regra | 3 Reis 6 |
| conversatio | convívio; morada (Filipenses 3:20) | |
| capitulo decimo etc. | no capítulo décimo | ordinais por extenso, como a fonte |
| Ecclesiastes / Ecclesiasticus / Threni / Regum | Eclesiastes / Eclesiástico / Lamentações / Reis | |

## Decisões

- Números de parágrafo do autor em negrito inerte (`**1.**`); corrigidas as leituras do OCR “k.” (4), “b.” (5), “H.” (11), “1 6.” (16) e o segundo “33.” (35).
- Citações bíblicas em itálico: a edição impressa as compõe em itálico, perdido no OCR. As citações da Regra e dos autores ficam entre aspas “ ”, com ‘ ’ para a Escritura dentro delas.
- Referências bíblicas mantidas como o autor as dá (livro e capítulo por extenso); nenhuma referência acrescentada.
- Intrusões do layout no meio do texto foram omitidas, por não pertencerem ao sermão: o cabeço “OPUSCULUM XVII. SERMO” e um fragmento de nota de Êxodo 18:22 no ¶34 (restituído “in pace factus est locus eius”); as notas marginais “confirmatur.” e “Distinctio.” no ¶29; o fragmento de nota de Lucas 10 no ¶28 (restituído “homo nascitur ad laborem”); o fragmento “les non solum honore sublimi debent digni iudicari, sed et” no fim do ¶43.
- Os parágrafos 20 e 41 da fonte são restos de notas dos editores (Hebreus 13:14; 1 Coríntios 15:9); foram traduzidos como estão, com o nome português do livro.
- No ¶29 o OCR perdeu o fim do §27, o §28 (obediência ao bispo, ao cardeal e ao Papa) e o início do §29 (obediência do súdito); as lacunas ficam marcadas com […] e os fragmentos restantes traduzidos.
- Pequenas lacunas do OCR completadas pelo sentido: ¶2 “hortatur ad contemplationis” → “exorta à contemplação”; ¶6 “quoad munritia» prolem” → “em relação ao mundo, a avareza, e a sua prole”; ¶10 “dus est” → “Iracundo é”.
- Notas do tradutor: ¶2 (*sapere*, saber e saborear); ¶3 (Inocêncio III e Honório III, bula *Solet annuere*); ¶8 (*Decreto* de Graciano); ¶16 (Acor e a *regula aurea* de Josué 7); ¶17 (Gregório IX, *Quo elongati*); ¶29 (“o nosso Pai” = Francisco); ¶35 (os quatro dotes do corpo glorioso).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 4 minor. Full read of 43 paragraphs, 7 translator's notes, book.json and the journal; 4 minor fixes (quote balance, dropped «suae», Vulgate tense drift, dropped «ergo»)
- `pt-BR/text.md` [29]: “[…] na diocese de algum bispo” etc.” → ““[…] na diocese de algum bispo” etc.” — the quotation of the Rule ch. 9, cut by the OCR gap, has a closing mark with no opening one (audit: 14 “ vs 15 ”); the opening mark goes before the lacuna marker
- `pt-BR/text.md` [29]: ““E não é contrário à alma e à nossa Regra”” → ““E não é contrário à sua alma e à nossa Regra”” — source: «contraria animae suae et Regulae nostrae»; “suae” dropped (cf. ¶37 “contra a sua alma”)
- `pt-BR/text.md` [29]: “*o homem obediente falará de vitórias*” → “*o homem obediente fala de vitórias*” — source has «loquitur» (present); the future follows the Vulgate's «loquetur» instead of the author's wording
- `pt-BR/text.md` [43]: “*Todos os que seguirem esta regra, paz sobre eles*” → “*Todos, pois, os que seguirem esta regra, paz sobre eles*” — source: «Quicumque ergo hanc regulam»; the concluding “ergo” was dropped
- Rejected: pt-BR/text.md [20] — “Hebreus” added to a fragment that gives only “Cap. 13, 14” — the journal documents adding the Portuguese book name to the editors' note fragments; the identification is correct
- Rejected: pt-BR/text.md [7] — Eclesiastes 10:11 comparison seems reversed (serpent vs detractor) — the Latin states that the two are equal; the Portuguese keeps that equivalence
- Rejected: pt-BR/text.md [23] — “Seríeis” for «Eratis» (Vulgate «eritis») — the source reading is itself an OCR doubt; the hypothetical rendering keeps the sense of 1 Coríntios 14:9
- Rejected: audit: emphasis markers differ (41) — italics present in pt-BR but not in source — the journal documents restoring the edition's italics for Scripture, which the OCR lost
- Rejected: audit: parentheses differ, text.md [8] — source has one parenthesis, pt-BR none — the parenthesis is OCR garbage in «qno.(l» (= quoad), correctly dropped

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Lidos integralmente os 43 blocos, as sete notas do tradutor, book.json, o diário e os apontamentos da auditoria; encontrado um defeito de sentido.
- `pt-BR/text.md` [42]: “Temos esperança, crescendo a vossa fé” → “Tenhamos esperança, crescendo a vossa fé” — O latim traz «habeamus», subjuntivo exortativo; «Temos» transforma a exortação em afirmação. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of text.md [41]-[43] and the seven translator's notes: the round-2 change («Temos» → «Tenhamos») is correct and nothing else is wrong.
- Rejected: pt-BR/text.md [42] — “Tenhamos esperança” differs from the Vulgate of 2 Coríntios 10:15 («spem autem habentes») — the author's own wording is «habeamus»; the translation follows the source, as required
- Rejected: pt-BR/text.md [43] — trailing source text «les non solum honore sublimi debent digni iudicari, sed et» not translated — it is an OCR spill of a truncated editors' footnote fragment, not part of the sermon; no complete sentence or marker to render
