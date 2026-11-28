# Diário de tradução — Solilóquio sobre o penhor da alma (pt-BR)

Fonte: la/, Migne, Patrologia Latina 176 (Paris 1854), TEI XML do Corpus Corporum (Universidade de Zurique), texto HuDeSVi.SoDeArA.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Hugo de Sancto Victore | Hugo de São Vítor | como em `book.json` |
| arrha | penhor | sempre; título fixado em `book.json`; ver nota do tradutor em c002 |
| pignus / signum | garantia / sinal | junto de *arrha* em c002 ¶9 |
| homo / anima (interlocutores) | HOMEM / ALMA | rótulos em maiúsculas, como na fonte |
| sponsus / sponsa | Esposo / esposa | maiúscula para o Esposo divino |
| amor / dilectio / charitas | amor / amor (dileção onde colide com *amor* na mesma série) / caridade | |
| diligere / amare | amar | |
| unice / singulariter / specialiter / communiter | de modo único / singularmente, de modo singular / de modo especial / em comum | tríade de dons de c002 ¶13 e ¶17 |
| unus (Deus) | o Único / um só | c002 ¶15; c004 ¶6 |
| thalamus | tálamo | |
| triclinium | triclínio | nota do tradutor em c003 |
| cubiculum regis | aposento do rei | |
| cultus (sponsarum) | cultivo | preparo e adorno das esposas |
| meretrix | meretriz | |
| Assuerus / Vasthi / Susan / Egeus / Esther | Assuero / Vasti / Susa / Egeu / Ester | |
| Christus / Christianus | Cristo / cristão | nota do tradutor em c003 |
| Ecclesia / Spiritus sanctus | Igreja / Espírito Santo | |
| lavacrum regenerationis | banho da regeneração | |
| fons baptismi | fonte do batismo | |
| coelestis Jerusalem | Jerusalém celeste | |

## Decisões

- Tratamento: o homem e a alma tratam-se por *tu*; Deus é tratado por *vós* (c002 ¶17, c003 ¶6, c004 ¶2); as manchas apostrofadas em c004 ¶3 por *vós* plural; no prólogo, *vós* aos irmãos e *tu* a G.
- A alma é feminina na concordância ("obrigada", "amada"); o falante da Confissão (c004 ¶2) é o homem ("perdido").
- Referências bíblicas da fonte só com capítulo: "(Ester 2)", "(Mateus 20)", "(Salmo 115)", "(Salmo 17)"; numeração dos Salmos mantida como na fonte (Vulgata).
- c004 ¶2 *cornu salutis meae* → "força da minha salvação": o chifre é símbolo de força, e "chifre" soaria estranho ao leitor brasileiro.
- c003 ¶13 *oleo myrtino* traduzido como está ("óleo de murta"), embora a Vulgata de Ester 2:12 traga *myrrhino*.
- Notas do tradutor: c001 [^1] Hamersleben; c002 [^1] *arrha*; c003 [^1] *O felix culpa* do *Exsultet*, [^2] *Christus*/*Christianus* e o óleo de alegria (Salmo 44:8 da Vulgata), [^3] etimologia de *triclinium*.
- Lapsos do OCR lidos pelo sentido: c001 *nisi* → *misi* ("enviei"), *Hameris levae* → Hamersleben; c002 ¶8 *amor esse, si desint* → *amor esse desinit, si*; ¶9 *In signis est arrha* → *Insignis est arrha* ("Insigne é o seu penhor"); ¶12 ponto indevido em *unicum. sed*; ¶15 *additionem* → *ad ditionem* ("ao domínio"); c003 ¶4 *praecoma* → *praeconia* ("louvores"); ¶13 *suppletu*, *chararitate*; ¶15 *ab mensam* → *ad mensam*, *vitutum*; c004 ¶2 *Quid non dereliquisti* → *quod*, *promo* → *pro me*; ¶3 *palam ipso* → "diante dele", *Et quo* → "e dele"; ¶4 *nunc diligere* lido como *tunc* ("então") pelo contraste com "agora"; ¶6 *utquam* → *ut quam*.
- c002 ¶4 *nihil adhuc amare non potui* (dupla negação) → "não pude até agora deixar de amar alguma".

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Full read of c001–c004 against the Latin. One OCR split rendered literally in c002 ¶9 (meaning), one purpose clause turned into a statement in c004 ¶6 (minor), and a journal entry added for the new OCR reading.
- `pt-BR/c002.md` [9]: “Nos seus sinais está o seu penhor, nobre dom seu;” → “Insigne é o seu penhor, nobre dom seu;” — The source *In signis est arrha ejus* is the OCR split of *Insignis est arrha ejus*, in apposition with *nobile donum ejus*. The PT renders the split literally ('in his signs'), which makes no sense in context. *(meaning)*
- `pt-BR/translation-journal.md`: “; ¶12 ponto indevido em *unicum. sed*” → “; ¶9 *In signis est arrha* → *Insignis est arrha* ("Insigne é o seu penhor"); ¶12 ponto indevido em *unicum. sed*” — Records the OCR reading adopted in c002 ¶9 alongside the other OCR readings.
- `pt-BR/c004.md` [6]: “Ao mesmo tempo, entretanto, consolas-te da sua ausência,” → “Ao mesmo tempo, também para que entretanto te consoles da sua ausência,” — The source *simul etiam interim de absentia ejus consoleris* is subjunctive and continues the purpose of the previous sentence ('so that you may be consoled'). The PT turns it into a statement.
- Rejected: pt-BR/c004.md [6] — Audit: parentheses differ, because the source's '(utquam dulcis sit agnoscas)' is unbracketed in the PT — The clause is translated in full as 'para que conheças quão doce é'. Only the punctuation changed.
- Rejected: pt-BR/c001.md [2] — Audit: emphasis markers differ — The italics mark the work's title *Sobre o penhor da alma*, which is correct formatting.

### Round 2 (codex, full read)
Verdict: 5 meaning-level, 1 minor. Leitura integral de c001–c004, das notas, de book.json e do diário: cinco defeitos de sentido e um defeito menor.
- `pt-BR/c002.md` [3]: “acendem os desejos a derramar-se nelas” → “acendem os desejos de delas fruir” — «Ad fluendum se» é lapso de OCR por «ad fruendum se»: as formas belas despertam desejos de fruí-las. *(meaning)*
- `pt-BR/c002.md` [4]: “que sempre me vejo obrigada a trocar, ou quando perece aquilo que eu escolhera para mim, ou quando sobrevém outra coisa que agrada mais” → “que sempre me vejo obrigada ou a perder, quando perece aquilo que eu escolhera para mim, ou a trocar, quando sobrevém outra coisa que agrada mais” — A fonte distingue perder o amor quando seu objeto perece («perdere») de trocá-lo quando surge outro mais agradável («commutare»). *(meaning)*
- `pt-BR/c002.md` [14]: “como tanto eu fui concedida a eles quanto eles a mim” → “como tanto o que é meu foi concedido a eles quanto o que é deles a mim” — «Mea» e «illorum», com «concessa sint», designam as coisas pertencentes a cada parte, não as próprias pessoas. *(meaning)*
- `pt-BR/c003.md` [11]: “Escolheu-te, pois, e escolheu-te de antemão” → “Escolheu-te, pois, e preferiu-te” — «Praeelegit» indica aqui preferência sobre os outros, conforme todo o argumento precedente, e não uma escolha antecipada no tempo. *(meaning)*
- `pt-BR/c003.md` [13]: “dão à luz como que para a liberdade das boas obras” → “dão à luz, por assim dizer, os frutos das boas obras para a liberdade” — «Bonorum operum» qualifica «partus», os frutos gerados; não qualifica «libertatem». A tradução perde aquilo que as almas dão à luz. *(meaning)*
- `pt-BR/c004.md` [6]: “para que conheças quão doce é. Ao mesmo tempo, também para que entretanto te consoles da sua ausência,” → “para que conheças quão doce é e, ao mesmo tempo, também te consoles entretanto da sua ausência,” — A segunda oração de finalidade ficou isolada, sem oração principal. A ligação preserva a leitura final adotada na rodada anterior.
- Rejected: pt-BR/c003.md [15] — A sequência «Este é fraco [...] Aquele é retido [...] este é fortalecido» parece trocar os referentes. — A alternância de «iste» e «ille» já consta da fonte; a tradução a conserva.

### Round 3 (codex, full read)
Verdict: 1 meaning-level, 2 minor. Leitura integral de c001–c004, notas, book.json, diário e auditoria: um defeito de sentido e dois desvios menores da tabela de termos.
- `pt-BR/c002.md` [8]: “se não difunde a força do seu afeto em outro” → “se não difunde a força do seu amor em outro” — «Vim dilectionis» corresponde a «força do amor», conforme a tabela de termos.
- `pt-BR/c002.md` [9]: “garantia de amor, sinal de afeição” → “garantia de amor, sinal de dileção” — A tabela determina «dileção» quando «dilectio» aparece junto de «amor» na mesma série: «pignus amoris, signum dilectionis».
- `pt-BR/c002.md` [15]: “que, assim como dizemos que na vida dos animais a suma felicidade não está em usar destas coisas, assim também na vida dos homens maus aprendamos que a suma felicidade não está em dominá-las” → “que, assim como dizemos, a respeito da vida dos animais, que a suma felicidade não está em utilizá-los, assim também, a respeito da vida dos homens maus, aprendamos que a suma felicidade não está em dominá-los” — «His» retoma os animais; «istis», os homens maus. A comparação trata de utilizar os animais e dominar os homens maus, não de utilizar e dominar coisas materiais. *(meaning)*
- Rejected: pt-BR/c003.md [5] — «Nem te censura o benefício» parece dizer que o benefício é criticado. — «Censurar» admite o sentido de lançar em rosto; a construção conserva uma leitura compatível com «nec improperat tibi beneficium».

### Round 4 (claude, delta read)
Verdict: 1 meaning-level, 0 minor. Delta read de c002 [7]–[10], [14]–[16]. As correções de [8] e [9] estão certas. A de [15] estava errada e é revertida, porque «his»/«istis» são as coisas temporais.
- `pt-BR/c002.md` [15]: “que a suma felicidade não está em utilizá-los, assim também, a respeito da vida dos homens maus, aprendamos que a suma felicidade não está em dominá-los” → “que a suma felicidade não está em usar destas coisas, assim também, a respeito da vida dos homens maus, aprendamos que a suma felicidade não está em dominá-las” — «his uti» e «istis dominari» retomam as coisas temporais: os animais usam delas, os maus as dominam. A frase seguinte («ista concedi debuerunt», em PT «deviam ser concedidas») e o fim do parágrafo («istis tecum non tantum uti, sed et dominari possunt») exigem esse referente. A correção da rodada 3 deixou «deviam ser concedidas» sem sujeito. *(meaning)*
- Rejected: pt-BR/c002.md [8] — «deixa de ser amor se não difunde a força do seu amor» repete «amor» — Segue a tabela de termos (dilectio → amor). A repetição não prejudica o sentido e é uma escolha defensável.
- Rejected: pt-BR/c002.md [9] — «sinal de dileção» — Correto pela tabela: «dilectio» aparece junto de «amor» na mesma série.

### Round 5 (codex, delta read)
Verdict: 0 meaning-level, 0 minor. Leitura integral de c002 [14]–[16], da nota e do diário pertinente; alteração validada, sem novos defeitos.
- Rejected: pt-BR/c002.md [15] — «his uti» e «istis dominari» poderiam referir-se aos animais e aos homens maus. — A leitura atual é coerente com o argumento sobre as coisas temporais, retomadas por «ista concedi» e por «istis tecum non tantum uti, sed et dominari possunt». A alteração não introduz defeito.
