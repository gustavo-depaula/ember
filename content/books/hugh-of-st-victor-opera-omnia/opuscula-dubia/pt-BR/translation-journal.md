# Diário de tradução — Opúsculos duvidosos (pt-BR)

Fonte: la/, Migne, Patrologia Latina 40 (Paris 1841) e 176 (Paris 1854), TEI XML do Corpus Corporum (textos AuInAuH.DeViViE, AuInAuH.DeSuDi, AuInHuD.DeMoDiE).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Hugo de Sancto Victore | Hugo de São Vítor | |
| vitia principalia | vícios capitais | |
| superbia / invidia / ira / acedia / avaritia / gula / luxuria | soberba / inveja / ira / acídia / avareza / gula / luxúria | nota do tradutor sobre *acedia* em c001 |
| consensus / culpa / poena | consentimento / culpa / pena | |
| amor / dilectio | amor | *dilectio* também como "amor"; ver Decisões |
| caritas (charitas) | caridade | |
| cupiditas | cupidez | par agostiniano caridade/cupidez |
| ordinate charitatem | ordenai a caridade | refrão; eco de Cântico dos Cânticos 2:4 |
| delectatio | deleite | |
| desiderium / gaudium | desejo / gozo | "correndo pelo desejo, repousando pelo gozo" |
| de / cum / in (Deum) | a partir de / com / para | c009 |
| beatitudo | bem-aventurança | |
| navis / arca | barca / arca | c011 |
| opus conditionis / opus restaurationis | obra da fundação / obra da restauração | |
| ingenium / memoria | engenho / memória | |
| lectio / meditatio / speculatio / contemplatio | leitura / meditação / especulação / contemplação | |
| cogitatio | pensamento | |
| littera / sensus / sententia | letra / sentido / sentença | nota em c022 |
| docere / delectare / flectere | ensinar / deleitar / comover | c024 |
| Vignierius | Vignier | Jérôme Vignier; nota em c002 |
| Badius | Badius | o impressor Josse Bade |
| Marcus Tullius | Marco Túlio | Cícero |
| Castigationes et variae lectiones | Correções e variantes de leitura | |
| Caput / Sectio / Admonitio | Capítulo / Seção / Advertência | |

## Decisões

- Nas correções (c002, c004), as lições latinas em itálico ficam como estão; traduzem-se só as palavras do editor. "Ibid." e as letras e folhas de referência ficam como na fonte, inclusive as marcações de itálico que atravessam parênteses.
- *Dilectio* traduzido como "amor", seguindo o título já dado na descrição ("a substância do amor"); no texto os dois termos funcionam como sinônimos.
- c005: *sermonem serimus* lido como a expressão latina "travar conversa"; *frontem fractam habemus* como "perder o pejo".
- c009: *de / cum / in* traduzidos de modo constante como "a partir de / com / para"; nota do tradutor explicando o jogo de preposições.
- c011: *opus conditionis* como "obra da fundação", para não repetir "criação" com *creatio*; nota do tradutor sobre o *De sacramentis* e a arca de Noé.
- c012: *Otberti* mantido como "Otberto", espelhando a fonte; *Prulliacensi* como "de Preuilly"; *S. Audoeni Rothomagensis* como "Saint-Ouen, em Rouen".
- c013: *vel saltem legem* lido como *vel saltem legere* (assim no *Didascálicon* III, 13), erro do OCR: "não desdenhes ao menos ler qualquer escritura". "I Thess. V" fica sem versículo, como na fonte: "1 Tessalonicenses 5". As aspas « » passam a “ ”.
- c016: a frase final, truncada na fonte, fica truncada; nota do tradutor indica a lacuna.
- c024: a referência "(S. AUGUST. lib. IV De doct. Christ., cap. 14)" foi traduzida sem alterar a numeração.
- Notas do tradutor: c001 (acídia; texto truncado), c002 (Badius e Vignier), c003 (texto truncado), c006 (eco de Cântico dos Cânticos 2:4), c009 (preposições), c011 (obras de fundação e restauração), c013 (fonte no *Didascálicon*), c016 (lacuna), c020 (homilias sobre o Eclesiastes), c022 (*sententia*), c024 (Cícero, *Orator*).
- Lapsos do OCR (*vitis*, *rogaraturus*, *spirius*, *davit*) não aparecem na tradução, exceto dentro das lições latinas das correções, que ficam como estão.

## Review log

### Round 1 (claude, full read)
Verdict: 3 meaning-level, 3 minor. Full read of 24 files: five fixes in the text (three meaning, two minor) and one in the journal; the audit flags are not defects.
- `pt-BR/c013.md` [2]: “Não desprezes nenhuma Escritura, se tens tempo, ou ao menos lê-a.” → “Se tens tempo, não desdenhes ao menos ler qualquer escritura.” — The OCR's *legem* is *legere*, as in the parallel passage of the Didascálicon (III, 13): 'nullam, si vacat, scripturam vel saltem legere contemnas', meaning 'do not scorn at least reading any writing'. *Scriptura* here is any writing, as earlier in the same section ('nenhuma escritura'). *(meaning)*
- `pt-BR/translation-journal.md`: “c013: *vel saltem legem* lido como *vel saltem lege* ("ou ao menos lê-a"), erro do OCR.” → “c013: *vel saltem legem* lido como *vel saltem legere* (assim no *Didascálicon* III, 13), erro do OCR: "não desdenhes ao menos ler qualquer escritura".” — Brings the journal into line with the corrected reading.
- `pt-BR/c019.md` [2]: “se tire o restante” → “se tire alguma coisa” — The source has *aliqua deriventur*: 'some things' are drawn out of memory, not 'the rest'. *(meaning)*
- `pt-BR/c024.md` [2]: “o próprio autor da eloquência romana” → “o mesmo autor da eloquência romana” — The source has *idem ipse*: the same author as the 'eloquent man' quoted at the start of the paragraph. Without 'mesmo' the reader cannot tell that both quotations are Cicero's. *(meaning)*
- `pt-BR/c009.md` [2]: “se volta mais ardentemente para ele, dentro de si” → “se volta mais ardentemente para Deus, dentro de si” — *ad ipsum* refers to God. In the Portuguese, 'ele' could also be read as 'o mundo', the subject of the sentence.
- `pt-BR/c001.md` [3]: “*Já não há, pois, nenhuma condenação” → “*Já não há nenhuma condenação” — The source quotes *Jam nihil damnationis est*, with no *ergo*. The 'pois' comes from the familiar Vulgate wording.
- Rejected: pt-BR/c002.md [2] — Emphasis markers differ (4 vs 6) — The italics were added for the work title *Alegorias sobre Mateus*, which is correct.
- Rejected: pt-BR/c002.md [19] — Space before punctuation — This is the editor's lacuna dots inside a Latin reading, kept as in the source.
- Rejected: pt-BR/c005.md [2] — *ne forte* rendered 'para que porventura' rather than 'lest' — In medieval Latin *ne forte* can mean 'in case perhaps'. Here the reading 'lest' gives no coherent sense, so the rendering is defensible.
- Rejected: pt-BR/c016.md [2] — *lego librum ab illo* rendered 'leio o livro com ele' — In Brazilian Portuguese 'com' marks learning from a teacher ('aprendi com ele'), so the rendering is defensible.
- Rejected: pt-BR/c002.md footnote [^1] — Claim that these opuscula are in PL 40 — In the context of c002 the note refers to this group's treatises, which are in PL 40. The claim is correct.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 2 minor. Leitura integral dos 24 arquivos, notas, book.json, diário e auditoria: um defeito de sentido e dois lapsos de pontuação; mantidas as rejeições anteriores.
- `pt-BR/c005.md` [2]: “para que não fique de algum modo oculto e desconhecido; e por isso nem seja evitado quando é mau, nem desejado e encontrado quando é bom” → “para evitar que fique de algum modo oculto e desconhecido e, por isso, não seja evitado quando é mau nem desejado ou encontrado quando é bom” — O latim apresenta consequências que se pretende evitar: desconhecer o amor e, por isso, não evitá-lo quando mau nem desejá-lo ou encontrá-lo quando bom. A tradução separa a segunda consequência e a apresenta como finalidade. *(meaning)*
- `pt-BR/c004.md` [7]: “com menos acerto.” → “Com menos acerto.” — Após o ponto, a observação editorial inicia uma nova frase e exige maiúscula.
- `pt-BR/c002.md` [43]: “*hoc jam,* etc” → “*hoc jam,* etc.” — Falta o ponto da abreviatura «etc.».

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c002 [42-43], c004 [6-8] and c005 [1-2]: all three round-2 fixes are correct, no new defects.
- Rejected: pt-BR/c005.md [2] — 'para evitar que … não seja evitado' repeats 'evitar' and stacks a negation — The logic matches *ne … nec caveatur* (avoid the outcome where it is not avoided). The repetition is a matter of style and the sense is clear.
- Rejected: pt-BR/c005.md [2] — *amorem indictatum sonare* rendered 'pronunciar abertamente o amor' — *indictatum* is obscure in the source. 'abertamente' fits the context of speaking without shame, so the reading is defensible.
