# Diário de tradução — A adivinhação dos demônios (pt-BR)

Fonte: la/, texto dos Maurinos conforme Migne, Patrologia Latina, em augustinus.it.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| De divinatione daemonum | A adivinhação dos demônios | Título estabelecido nos metadados. |
| Aurelius Augustinus Hipponensis / Augustinus | Agostinho de Hipona / Agostinho | Conforme os metadados e as obras irmãs. |
| divinatio / divinare / divinus (adj. subst.) | adivinhação / adivinhar / adivinho | *Divinus* como substantivo (5.9) designa o adivinho; como adjetivo, “divino”. |
| daemon / daemones | demônio / demônios | Conforme as obras irmãs. |
| Pagani / gentes / Gentes | pagãos / nações; gentios | “Gentios” para os povos pagãos enquanto adoradores de ídolos; “nações” nas citações bíblicas. |
| Deus omnipotens / iustus | Deus onipotente / justo; o Onipotente / o Justo | O adjetivo substantivado leva maiúscula, como designação de Deus. |
| permittere / sinere | permitir / consentir; permitir | Eixo do argumento sobre a permissão divina. |
| placere / displicere | agradar / desagradar | Conservada a oposição lexical. |
| templum / simulacrum / sacra | templo / estátua / ritos sagrados; ritos | *Simulacrum* traduzido por “estátua”, evitando o sentido moderno de “simulacro”. |
| evertere / eversio | derrubar / destruição | “Destruição do templo”; “derrubar templos e estátuas”. |
| cultores / colere / cultus | adoradores / cultuar / culto | |
| corpus aerium / potestates aeriae | corpo aéreo / potências aéreas | Doutrina da natureza dos demônios. |
| sensus / acrimonia sensus / celeritas motus | sentido; sensibilidade / agudeza dos sentidos / rapidez do movimento | |
| praenoscere / praenuntiare / praedicere | conhecer de antemão / predizer; anunciar de antemão / predizer | |
| dispositio | disposição | Tanto a disposição de Deus quanto os planos dos demônios e dos homens. |
| Angeli / Prophetae / Apostolus | Anjos / Profetas / Apóstolo | Maiúsculas conservadas como na fonte; “Apóstolo” absoluto designa Paulo. |
| vates / fanatici | vates / fanáticos | *Fanaticus*: servidor de templo tomado de êxtase; conservado o termo. |
| libri pontificales | livros pontificais | Nota 3. |
| Serapis / Alexandria | Serápis / Alexandria | Nota 2. |
| Sophonias / Israel | Sofonias / Israel | |
| Iuno / Iuppiter / Turnus / Virgilius | Juno / Júpiter / Turno / Virgílio | |

## Decisões

- Os números de seção da fonte (1.1., 2.4. etc.) são mantidos como estão, sem negrito, porque são numeração editorial dos Maurinos reproduzida em texto simples.
- As citações bíblicas (Sofonias, Salmos 21, 2 e 9, 1 Coríntios 1, Isaías 51, Mateus 8) não levam referência no texto, porque a fonte não as dá; traduzidas segundo a redação latina de Agostinho.
- No Salmo 9 (seção 10.14), dirigido a Deus, usa-se *vós* reverente; no Salmo 2, o Pai dirige-se ao Filho com *tu*; em Isaías 51, *vós* plural.
- Discurso dos interlocutores mantido em estilo indireto, como na fonte; em 2.5, o *inquit* é traduzido por “disse ele”, sem aspas acrescentadas.
- Ao fim do parágrafo 14 (7.11), a fonte anuncia uma citação de Virgílio que o texto importado não reproduz; o parágrafo termina em dois-pontos, como na fonte, e a nota 4 identifica os versos (*Eneida*, livro 10).
- Notas do tradutor: 1 (dias santos das oitavas, provavelmente a oitava pascal); 2 (Serápis e o Serapeu de Alexandria, destruído por volta de 391); 3 (livros pontificais do culto romano); 4 (citação de Virgílio ausente da fonte).
- Itálicos partidos na fonte (“*et super vestem meam* *miserunt sortem*”; “*detractione* *eorum… spernunt*, *magni duxeritis…*”) unidos num só trecho em itálico na tradução, por serem artefato de importação.
- *Mechanici* (4.8) traduzido por “construtores de máquinas”, para não sugerir o mecânico moderno.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral de ch001 (18 parágrafos), das notas, do diário e do book.json: tradução fiel e completa; só a nota 3 foi reduzida ao que é certo.
- `pt-BR/ch001.md` [18]: “neles se prescreviam os ritos oficiais e se excluíam as práticas mágicas e noturnas.” → “neles se prescreviam os ritos oficiais.” — Nota do tradutor: a exclusão das práticas mágicas e noturnas pelos livros pontificais é alegação do interlocutor no texto (2.5), não um fato confirmável. A nota fica reduzida ao que é certo.
- Rejected: pt-BR/ch001.md [17], [18] — Auditoria mecânica: menos marcadores de ênfase que na fonte — Itálicos partidos na fonte foram unidos num só trecho (um par a menos em [17], dois em [18]), como registra o diário; nenhum trecho perdeu o itálico.
- Rejected: pt-BR/ch001.md [7] — 'ver se acaso essas coisas não se deviam ter por boas' poderia inverter o sentido de 'ne forte … bona putanda sint' — O 'não' é expletivo nessa construção dubitativa, e o sentido fica claro pelo 'não certamente porque … mas porque' que segue.
- Rejected: pt-BR/ch001.md [17] — 'Traspassaram' parecia erro de grafia — 'Traspassar' é variante registrada no VOLP.
- Rejected: pt-BR/ch001.md [14], nota 4 — Identificação da citação de Virgílio — Eneida 10.630-631, palavras de Juno depois da revelação de Júpiter sobre Turno; verso e tradução corretos.

### Round 2 (gemini, full read)
Verdict: 1 meaning-level, 1 minor. Leitura integral de ch001 (18 parágrafos e 4 notas), book.json e diário de tradução: 1 correção de sentido em [12] (referente pronominal de 'decepti fuerint vel mentiti') e 1 ajuste menor de regência em [14].
- `pt-BR/ch001.md` [12]: “quando estes foram enganados ou mentiram.” → “quando eles próprios foram enganados ou mentiram.” — Em 'ut interpretibus suis signorumque suorum coniectoribus culpa tribuatur, quando vel decepti fuerint vel mentiti', o sujeito de 'decepti fuerint vel mentiti' são os demônios (retomando 'daemones plerumque et falluntur et fallunt'), que transferem a culpa aos intérpretes humanos quando eles próprios se enganam ou mentem; 'estes' em português remetia ao antecedente mais próximo (os intérpretes). *(meaning)*
- `pt-BR/ch001.md` [14]: “não acreditando de todo o que Júpiter dissera” → “não acreditando de todo no que Júpiter dissera” — Em 'non omni modo credentem, quae de Turni morte Iuppiter dixerat', 'de todo' traduz 'omni modo' e o objeto de 'acreditando' pede a preposição 'em' ('no que'), evitando a leitura truncada 'de todo o que'.
- Rejected: pt-BR/ch001.md [16] — 'quamquam ex rebus impletis conficta putanda sint... Tamen nec ista ipsa... movere nos debent' traduzido como oração principal seguida de período iniciado por 'Contudo' — A própria pontuação da edição maurina separa os períodos com ponto final antes de 'Tamen'; a coordenação com 'Contudo' preserva integralmente a concessão e o sentido do argumento.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [11]-[15] and notes 1-4. Both round 2 changes (pronoun referent in [12], regency in [14]) are correct and found no new defects.
- Rejected: pt-BR/ch001.md [12] — Check of the round 2 change: 'eles próprios foram enganados ou mentiram' — In the Latin, 'decepti fuerint vel mentiti' takes up 'falluntur et fallunt', so its subject is the demons. 'Eles próprios' points back to the subject of 'fazem', that is, the demons. The fix is right and leaves the sentence intact.
- Rejected: pt-BR/ch001.md [14] — Check of the round 2 change: 'não acreditando de todo no que Júpiter dissera' — The regency 'acreditar em' is correct, and 'de todo' still renders 'omni modo'. Nothing else in the sentence was affected.
- Rejected: pt-BR/ch001.md [14] — The period 'Visto, pois, que … aquilo que diz o profeta Sofonias' has no main clause — The Latin has the same anacoluthon ('Cum igitur … illud quod Sophonias propheta dicit'), so the Portuguese faithfully reproduces the broken construction of the source.
- Rejected: pt-BR/ch001.md, nota 2 — Date of the destruction of the Serapeum — The destruction of the Serapeum around 391, under Theodosius, is the accepted dating, and 'por volta de' allows for 391/392.
