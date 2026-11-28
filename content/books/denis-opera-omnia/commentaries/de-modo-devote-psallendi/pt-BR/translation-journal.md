# Diário de tradução — Sobre o modo de salmodiar com devoção (pt-BR)

Fonte: la/, *Doctoris Ecstatici D. Dionysii Cartusiani Opera Omnia*, tom. VI (Montreuil–Tournai, 1896–1913), lido dos scans com dots.mocr e revisado.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dionysius Cartusianus | Dionísio, o Cartuxo | como nos comentários irmãos |
| psallere / psallens | salmodiar / quem salmodia | “o que salmodia”; não “salmista”, reservado a Davi |
| psalmodia / Psalterium | salmodia / Saltério | |
| Tractatulus | Pequeno tratado | |
| affectus / affectio | afeto / afeição | |
| compunctio / compungi | compunção / compungir-se | |
| contritio | contrição | |
| devotio | devoção | glosada como prontidão do ânimo para as coisas divinas |
| latria | latria | virtude moral do culto |
| confessio (laudis, culpæ) | confissão (de louvor, da culpa) | mantém o duplo sentido de Eclesiástico 47 |
| verbum gloriæ / Verbum | palavra de glória / Verbo | ver Decisões |
| caritas / dilectio / amor | caridade / dileção / amor | |
| concupiscentia | concupiscência | |
| pusillanimitas / magnanimitas | pusilanimidade / magnanimidade | |
| præsumptio (bona) | (boa) presunção | |
| elicitive / imperialiter | elicitivamente / de modo imperativo | escolástica |
| viatores / patria | viadores / pátria | |
| Sponsa / Sponsus | a Esposa / o Esposo | |
| Psalmista / Psalmographus / Propheta | Salmista / Salmógrafo / o Profeta | |
| Apostolus / Vas electionis | o Apóstolo / o Vaso de eleição | São Paulo |
| Dominus virtutum / Deus Sabaoth | Senhor das virtudes / Deus Sabaoth | mantém “virtudes”, que Dionísio glosa por *virtutum cœlestium* |
| pietas (divina) | clemência | como nos irmãos |
| theologia mystica | teologia mística | |
| cœlum empyreum | céu empíreo | |
| Hugo de S. Victore | Hugo de São Vítor | |
| S. Gregorius / S. Bernardus | São Gregório / São Bernardo | |
| beatus Thomas apostolus | o bem-aventurado apóstolo Tomé | |
| Debora / Ruben / Sehon / Hesebon | Débora / Rúben / Seon / Hesebon | |
| Balaam / Jacob / Rachel / Abel / Cain / Juda | Balaão / Jacó / Raquel / Abel / Caim / Judas | |
| Eccli. / Eccle. | Eclesiástico / Eclesiastes | |
| I–IV Reg. / I–II Par. | 1–4 Reis / 1–2 Paralipômenos | numeração da Vulgata |
| Ps. | Salmos | numeração da Vulgata mantida |

## Decisões

- Deus é tratado por *vós* nos salmos e nas apóstrofes de Dionísio; o leitor (*O homo*) por *tu*; os ouvintes plurais por *vós*.
- Os incipits dos salmos são traduzidos do latim de Dionísio, sem aspas, em itálico só onde a fonte o tem.
- As referências marginais que o OCR deixou como parágrafos próprios ou no meio do texto ficam como parágrafos e no mesmo lugar, com o nome do livro em português. Palavras partidas entre parágrafos (*subjun-/gitur*, *condo-/lendo*, *super-/remur*) são partidas também em português no mesmo ponto.
- Referências evidentemente corrompidas pelo OCR são mantidas como na fonte (Salmos 128:120 em c002, “Salmos 26, 127”, “Salmos 33, 388”, “Salmos l. 3”, “Salmos , 3”, “Salmos” vazio). Corrigidos só algarismos ilegíveis inequívocos: “u, 17” → 2:17; “lli” → 52; “CH” → 102.
- “Eccl. xviii, 30” (c001) dado como Eclesiástico, conforme o conteúdo e a nota 9; “Eccle.” como Eclesiastes, conforme o conteúdo.
- c001 [10]: o itálico espúrio que o OCR abriu no meio do parágrafo (*et bonæ fiduciæ … actus*) foi retirado; o repetido *affectus spei* foi mantido; a palavra marginal *fidei* em [18] mantida em latim.
- c006 [3]: os dois itálicos contíguos do OCR foram unidos num só.
- c007 nota 7 (*D tentari de ea*) é aparato crítico: sigla e leitura latina mantidas.
- As colunas “A” e “B” no início de c008 [5] e [6] foram mantidas.
- As notas do tradutor entram no bloco de definições do fim de cada capítulo, onde a fonte põe as suas, para não acrescentar parágrafos.
- Nota do tradutor c001 [^10]: duplo sentido de *verbum* (palavra / Verbo).
- Nota do tradutor c002 [^7]: etimologia de *contritio* e *compunctio*.
- Nota do tradutor c003 [^4]: jogo *fragrat ac flagrat* do título.
- Nota do tradutor c003 [^5]: o cervo envenenado, tradição dos bestiários.
- Nota do tradutor c004 [^9]: o palácio celeste dos *Atos de Tomé*.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Leitura completa de c001-c008, do book.json e do diário. Encontrado um defeito menor: duplicação de *inquiens* em c007 [6].
- `pt-BR/c007.md` [6]: “com o seu exemplo, dizendo: *Busquei*, diz, *o Senhor*” → “com o seu exemplo: *Busquei*, diz, *o Senhor*” — A fonte tem só *inquiens* ("Exquisivi, inquiens, Dominum"). A tradução o verte duas vezes ("dizendo" e "diz").
- Rejected: pt-BR/c008.md [8] — Espaço antes da vírgula em "Salmos , 3" (aviso da auditoria) — É referência corrompida pelo OCR, mantida como na fonte conforme o diário.
- Rejected: pt-BR/c001.md [20], c002.md [6], c003.md [28], c004.md [18] — Contagem de notas e de ênfase difere da fonte (aviso da auditoria) — A diferença vem das notas do tradutor acrescentadas e do itálico em latim e em nomes de obras. As notas conferem: etimologia de contritio e compunctio, o jogo fragrat/flagrat, o cervo dos bestiários e o palácio de Gundaforo nos Atos de Tomé.
- Rejected: pt-BR/c001.md [10], c006.md [3] — Itálicos da fonte retirados ou unidos — São itálicos espúrios do OCR. A decisão está registrada no diário.
- Rejected: pt-BR/c004.md [5]-[6] — "meu" de *Patris mei* passa para [5] — A ordem do português exige. O sentido se mantém e a divisão entre os parágrafos continua.
- Rejected: pt-BR/c003.md [17] — "superdeliciosissimum" vertido por "mais que delicioso" — O superlativo enfraquece um pouco, mas o sentido se mantém. É escolha de estilo.

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 2 minor. Leitura integral dos 128 blocos de c001–c008, das notas, do book.json, do diário e dos avisos da auditoria: dois defeitos de sentido e dois menores.
- `pt-BR/c001.md` [10]: “Vós que sois (diz) de ânimo pequeno” → “Vós que sois de ânimo pequeno” — O único «inquit» já está traduzido em «diz Isaías»; o parêntese duplica o verbo de elocução.
- `pt-BR/c002.md` [4]: “como pregos cravados no alto” → “como pregos cravados em profundidade” — «In altum defixi» significa aqui cravados profundamente, como esclarece a própria glosa «id est profunde incussi», e não cravados em lugar elevado. *(meaning)*
- `pt-BR/c006.md` [12]: “que nos conceda graciosamente realizá-lo” → “que nos conceda graciosamente cumprir estas coisas” — «Peragere» retoma as ações virtuosas anteriormente enumeradas («hæc omnia»); «realizá-lo» remete ao salmo e altera o objeto da súplica. *(meaning)*
- `pt-BR/c007.md` [16]: “disputa concisíssimamente contra” → “disputa concisissimamente contra” — O advérbio terminado em -mente não conserva o acento gráfico do adjetivo «concisíssima».

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c001 [9-11], c002 [3-5], c006 [11-13], c007 [15-17]: the four changes from round 2 are correct, and no new defect was found.
- Rejected: pt-BR/c002.md [4] — "cravados em profundidade, isto é, profundamente fincados" repeats the idea — The source repeats it too: «in altum defixi, id est profunde incussi» is the author's own gloss on the Scripture wording.
- Rejected: pt-BR/c006.md [12] — "estas coisas" appears twice in consecutive clauses after the fix — The repetition is a matter of style, not an error. The object of «peragere» and of «ista non fecimus» is the same.
- Rejected: pt-BR/c007.md [16] — "enquanto fomos viciosos" for «in quantum vitiosi exstitimus» could read as temporal — "Enquanto" with the sense of "na medida em que" is valid Portuguese, and the context removes the ambiguity.
- Rejected: pt-BR/c001.md [10] — Parentheses audit: source 2, pt-BR 1 — This follows from the previous round's fix, which removed the repeated «inquit». The «(diz)» for «ait» in the Psalmographus quotation stays as in the source.
