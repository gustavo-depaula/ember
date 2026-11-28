# Diário de tradução — O Cenáculo: Drama da Paixão de Cristo (pt-BR)

Fonte: en-US/, The Upper Room: A Drama of Christ’s Passion (London: Hutchinson, 1914), OCR do Internet Archive (upperroomdramaof00bens).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Upper Room / Cenacle | Cenáculo | no Prólogo, “Cenacle” repetido vira “sala alta” |
| the Doctor | o Doutor | apresentador da peça; ver nota |
| Achaz / Samuel | Acaz / Samuel | rótulo de fala “Sam.” mantido |
| Joseph of Arimathaea | José de Arimateia | |
| Peter / John / Judas / Longinus / Veronica | Pedro / João / Judas / Longino / Verônica | rótulo “Longin.” mantido |
| Mary / Mary Magdalene / Mary Magd. / Magd. | Maria / Maria Madalena / Maria Madal. / Madal. | |
| Iscariot / of Kerioth | Iscariotes / o de Cariot | |
| Caiphas / Herod / Pilate / Caesar / Malchus | Caifás / Herodes / Pilatos / César / Malco | |
| Gethsemane / Kedron / Golgotha / Calvary / Magdala | Getsêmani / Cedron / Gólgota / Calvário / Magdala | |
| the Master (Christ) / master (Achaz) | o Mestre / amo | distintos |
| Sir / Sirs / Lady | Senhor / Senhores / Senhora (senhora) | |
| Cup / chalice | Cálice / cálice | |
| Nails / Spear / Instruments | Cravos / Lança / Instrumentos | da Paixão |
| Vernacle | a Verônica | ver nota |
| the Reproaches | os “Impropérios” | ver nota |
| Pange Lingua / Vexilla Regis / Stabat Mater | idem, entre aspas | títulos latinos mantidos |
| Chorale | Coral | |
| curtain | pano | |
| R. / L. | D. / E. | direita e esquerda do ator |
| bishopric (Ps.) | episcopado | Vulgata *episcopatum* |

## Decisões

- Tratamento: *tu* para todo “you” singular (inclusive Samuel a Acaz, Pedro e João a Maria); *vós* para o plural (Prólogo, Madalena aos homens, fala final de Maria) e para Cristo interpelado diretamente (Pedro: “Voltai”, “não Vos negarei”). As palavras de Cristo a Judas mantêm *tu*.
- Pronomes referentes a Cristo com maiúscula, como na fonte (Ele, O, Lhe, Seu, Mim, d’Ele).
- Verso branco traduzido em prosa ritmada, sem métrica nem rima, um parágrafo por parágrafo da fonte. As maiúsculas internas de início de verso que o OCR deixou dentro dos parágrafos não foram reproduzidas.
- As rubricas mantêm a convenção da fonte, abertas por “[” sem fechamento. Foram corrigidos os resíduos do OCR (“y” por vírgula, “u … 99” por aspas, “{” por parêntese, “\He”, “[j He”, “Stabat Mater T”, “Tudas”, “Pm”), traduzindo-se o sentido evidente.
- As legendas de ilustrações misturadas ao texto foram traduzidas na forma pretendida: “3amueL Six1 Scive Hxttl!” (Samuel: Senhor! Salva-O!), “Gnter CD eery slowly” (Entra Maria, muito lentamente), “CDy people tshat have I done to ’t’hee?” (Povo Meu, que te fiz Eu?), “Judas: ~Thvrtu pieces…” (Trinta moedas perdidas…), “CD.CDagd: Ah! PO ou r> t a-in…” (Maria Madal.: Ah! Montes, caí sobre nós!, segundo o ¶129), “1 have exalted thee…” (Impropérios), “Sntev Peter*.” (Entra Pedro.), “vf// « before.” (Tudo como antes.), “/7j yW:” (contempla-o).
- Foram omitidos os sinais de caderno e as letras soltas sem conteúdo: “ii” (Prólogo ¶11), “c” (Ato I ¶236) e “E” (Ato III ¶138). No Prólogo, o ¶16 (“B”) é parágrafo inteiro e foi mantido tal qual, para conservar a numeração.
- As trocas de ordem e as falas perdidas no OCR foram espelhadas sem reconstrução (Ato I ¶161-163, ¶178-184, ¶194-195; Ato II ¶28-29, ¶71-72; Ato III ¶72-73, ¶146-147). A única exceção é o “Passes hand over his” truncado (Ato III ¶76), completado com “os olhos”.
- Prefácio: “(i)” corrigido para “(1)” e “5” para ponto e vírgula. “Bethelehem” na Introdução corrigido para Belém.
- Medidas convertidas: “three feet” → “cerca de noventa centímetros”; “five feet” → “cerca de um metro e meio”.
- “Mystery Play” (Introdução) → “auto sacro”.
- “maid … Maid” (Ato III ¶113) → “serva … Serva”, para conservar o jogo de palavras com Lucas 1:38. No ¶71, “a maid laughed” fica “uma criada”.
- Citações bíblicas não referenciadas pela fonte (João 15; Lamentações 1:12; Lucas 23:30) seguem a redação do autor e ficam sem referência no texto.
- Notas do tradutor: arquitetura “magpie” (Prefácio [^1]); o Doutor e o hino de Faber (Prólogo [^1]); “era Noite”, eco de João 13:30 (Ato I [^1]); “episcopado”, Salmo 108:8 / Atos 1:20 (Ato II [^1]); os Impropérios (Ato II [^2]); jogo “maid/Maid” (Ato III [^1]); “Vernacle” (Ato III [^2]).
- book.json: na `description` pt-BR, já existente, corrigido o erro “Úlima” para “Última”.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 0 minor. Full read of the Introduction, the Preface, the Prologue and Acts I-III against en-US, plus book.json and the journal; one meaning fix, in the staging of the final tableau (Ato III [163]).
- `pt-BR/chapter-06.md` [163]: “João está do outro lado, em frente a Maria, como num grupo do Calvário.” → “João está do lado oposto ao de Maria, como num grupo do Calvário.” — source: “John is on other side from Mary, as in a Rood-group”, meaning the other side of the cross from Mary; “em frente a Maria” can be read as standing in front of her *(meaning)*
- Rejected: audit: parentheses differ (36) — parenthesis counts differ — the source has OCR “[” and “{” for “(” in speaker cues; the translation corrects them as the journal records
- Rejected: audit: unbalanced quotes (10) — quotes open in one paragraph and close in the next — the quotations span verse paragraphs as in the source; in chapter-05 [49]-[51] the quote is closed and reopened, and both halves are correct
- Rejected: audit: emphasis markers differ (4) — asterisk counts differ — the source asterisks are OCR slips (*tis, Peter*, Christ* s); *fortissimo* is a correct italic for a retained foreign term
- Rejected: audit: Key Terms “idem” — “idem” does not occur in pt-BR — the row means the Latin titles are kept unchanged in quotation marks; it states no rendering
- Rejected: pt-BR/chapter-05.md [65] — “uma amiga” commits the gender — the referent is Mary, as the following lines make clear
- Rejected: pt-BR/chapter-04.md [221]/[223] — “Prenderam-No” and “Prenderam-no” differ in capitalization — the source has “Him” and “him” in these places, and the translation mirrors it

### Round 2 (codex, full read)
Verdict: 5 meaning-level, 1 minor. Leitura integral dos seis capítulos, das notas, de book.json e do diário; encontrados cinco defeitos de sentido e um menor. As rejeições anteriores da auditoria permanecem válidas.
- `pt-BR/chapter-04.md` [139]: “Os dois se sobressaltam e ficam imóveis” → “Os dois se levantam de um salto e ficam imóveis” — “Start up” indica levantar-se bruscamente; a tradução conserva apenas o susto e omite o movimento. *(meaning)*
- `pt-BR/chapter-05.md` [158]: “Maria Madalena se sobressalta quando passa a primeira Cruz” → “Maria Madalena se levanta de um salto quando passa a primeira Cruz” — “Starts up” indica que Madalena se levanta; ela estava ajoelhada desde o parágrafo 139. *(meaning)*
- `pt-BR/chapter-06.md` [4]: “Sam. se sobressalta.” → “Sam. se levanta de um salto.” — “Starts up” indica que Samuel se levanta bruscamente da posição ajoelhada descrita no parágrafo anterior. *(meaning)*
- `pt-BR/chapter-06.md` [129]: “E tudo o que nela habita.” → “E todos os que nela habitam.” — “All that dwell in it” refere-se às pessoas que habitam a casa; cabe o pronome pessoal plural, não o neutro “tudo”.
- `pt-BR/chapter-06.md` [160]: “e vede que, pela boa penitência e pelo Seu Precioso Sangue, tudo será apagado” → “e cuidai para que, pela boa penitência e pelo Seu Precioso Sangue, todos sejam apagados” — “See that” introduz uma exortação a cuidar que os pecados sejam apagados, não uma afirmação de que isso acontecerá. *(meaning)*
- `pt-BR/chapter-06.md` [161]: “E seremos consolados, o meu Filho e eu.” → “E sejamos consolados, o meu Filho e eu.” — “And we be comforted” continua a oração subordinada à exortação “see that”; não constitui uma previsão independente. *(meaning)*

### Round 3 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos seis capítulos, das notas, de book.json e do diário; encontrado um defeito de sentido. Permanecem válidas as rejeições anteriores da auditoria.
- `pt-BR/chapter-05.md` [47]: “tem os cabelos desgrenhados, e o rosto também.” → “tem os cabelos desgrenhados e o rosto transtornado.” — “Wild” descreve os cabelos desordenados e a expressão transtornada do rosto; “desgrenhado” aplicado também ao rosto perde esse segundo sentido. *(meaning)*
- Rejected: pt-BR/chapter-04.md [93] — “Spoke at length” traduzido como “enfim falou”. — “At length” também significa “por fim”; essa leitura é compatível com a sequência narrada.

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of chapter-05 [46]-[48] and its notes: the round 3 fix to [47] is correct, and no defects were found.
- Rejected: pt-BR/chapter-05.md [47] — “o rosto transtornado” adds an adjective the source does not state — “his hair is wild, and his face” applies “wild” to the face too; for a face it means a distraught expression, which “transtornado” renders. The fix is correct and keeps the sentence's concord.
- Rejected: pt-BR/chapter-05.md [46] — “pieces” rendered as “moedas” — These are the thirty pieces of silver; “moedas” is the right sense, and the OCR slips (Thvrtu, roitVi) were read correctly.
- Rejected: pt-BR/chapter-05.md [^1], [^2] — claims of fact in the translator's notes — Both are correct. Ps 108:8 in the Vulgate is 109:8 in the Hebrew, it is applied to Judas in Acts 1:20, and the Vulgate reads *episcopatum*. The *Improperia* are sung at the adoration of the Cross on Good Friday and include “Popule meus, quid feci tibi?”.
- Rejected: chapter-05 audit flags — unbalanced quotes, parentheses and emphasis differences, and the Key Terms row “idem” — Round 1 already rejected all of these with reasons that still hold.
