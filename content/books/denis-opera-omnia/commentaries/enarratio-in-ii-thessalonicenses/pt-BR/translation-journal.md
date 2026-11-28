# Diário de tradução — Comentário a 2 Tessalonicenses (pt-BR)

Fonte: la/, *Doctoris Ecstatici D. Dionysii Cartusiani Opera Omnia*, tom. XIII (Monstrolii–Tornaci, 1896–1913), lido dos fac-símiles com OCR e revisto.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dionysius Cartusianus | Dionísio, o Cartuxo | |
| Apostolus | o Apóstolo | |
| Antichristus | o Anticristo | |
| homo peccati, filius perditionis | homem do pecado, filho da perdição | |
| discessio | separação | não “apostasia”: Dionísio dá três leituras (dos povos em relação ao Império Romano, das Igrejas em relação a Roma, dos cristãos em relação à fé) |
| clarificare / clarificatio | clarificar / clarificação | não “glorificar”: Dionísio glosa *clarificatur, id est clare habetur* |
| glorificari | ser glorificado | |
| mysterium iniquitatis | mistério da iniquidade | |
| spiritus oris sui | espírito da sua boca | não “sopro”: o comentário lê aí o Espírito Santo |
| virtus (Dei, Christi) | poder | “anjos do seu poder”, “glória do seu poder” |
| scientia formata / fides formata | ciência formada / fé formada | formada pela caridade |
| reprobi / electi | réprobos / eleitos | |
| patria | pátria | o céu |
| caritas / dilectio / amor | caridade / dileção / amor | |
| denuntiare | ordenar | “denunciar” tem outro sentido em português |
| praecipere | mandar | |
| inquietus / inordinate | inquieto / desordenadamente | |
| curiose agentes | ocupando-se de curiosidades | |
| Canonica (de João) | Canônica | epístola católica |
| Glossa | a Glosa | *Glossa ordinaria* |
| B. Hieronymus / Augustinus | São Jerônimo / Agostinho | “Agostinho” sem título, como na fonte |
| Psaltes / Psalmista / Psalmographus | Salmista / Salmista / Salmógrafo | |
| Tychicus / Onesimus / Silvanus / Timotheus | Tíquico / Onésimo / Silvano / Timóteo | |
| Nabuchodonosor / Holofernes / Enoch / Elias / Michael | Nabucodonosor / Holofernes / Henoc / Elias / Miguel | |
| Nero / Simon magus / Antiochus Illustris / Diocletianus | Nero / Simão Mago / Antíoco, o Ilustre / Diocleciano | |
| Eccli. / Sap. / Apoc. / Act. / Joann. | Eclesiástico / Sabedoria / Apocalipse / Atos / João | |

## Decisões

- O lema paulino (em itálico na fonte) segue a Vulgata palavra por palavra, na ordem latina sempre que as glosas intercaladas de Dionísio o exigem (ex.: “*porque a caridade da verdade,* isto é, … *não receberam*”). O itálico cobre exatamente as mesmas palavras que na fonte.
- Interpelação: vós aos tessalonicenses e aos discípulos; vós reverente a Deus (“clarificai o vosso Filho”, “os vossos mandamentos”).
- Os números de versículo soltos da fonte (“1, 2”, “3”) foram mantidos.
- A fonte, vinda dos fac-símiles, tem texto deslocado entre parágrafos por quebra de página. Isso foi mantido no mesmo lugar, sem reordenar: c002 ¶4 termina em “di-” e continua em c003 ¶4 (“gnos sejais…”). c003 ¶4 termina em “co-” e continua em c003 ¶8 (“*mo se enviada por nós*”). c003 ¶11 continua em ¶17. As palavras cortadas foram divididas em português nos mesmos pontos (“di-/gnos”, “co-/mo”).
- c003 ¶12–16 são referências bíblicas soltas da página. Foram traduzidas como parágrafos isolados, com os nomes portugueses dos livros.
- c003 ¶18: mantido o asterisco solto “São Jerônimo *: …*” da fonte, que abre um itálico até o fim do parágrafo.
- Leituras de OCR corrigidas nas notas: c002 [^2] “xxu” = 22. c002 [^4] “Job. II, 20” = Tiago 2:20 (“a fé sem obras é morta”). c002 [^5] “Re. x, 10” = Romanos 10:10. c003 [^1] “Eccl.” = Eclesiástico, como em [^2]. c003 [^21] tinha um “10” solto, provavelmente número de linha ou página, que foi removido.
- Notas mantidas como estão, mesmo com erro: c001 [^1] “Eclesiástico 3,” (incompleta). c003 [^26] Salmos 81:18 (o versículo citado é o Salmo 71:18 da Vulgata). c003 [^39] Romanos 7:3 (o texto é Romanos 8:3). As notas que não ficam junto da citação a que se referem também foram mantidas no lugar da fonte.
- *Notas do tradutor* (c003 [^44] Antíoco Epífanes e [^45] *Glossa ordinaria*): as definições foram acrescentadas ao bloco de notas do fim do capítulo, onde a fonte reúne as suas. Assim a contagem de parágrafos não muda.
- c003 ¶22: “dictio, Ut” → “a palavra *Ut*, ‘para que’”. O comentário trata da partícula latina.
- “in præstigiis” → “com artifícios ilusórios”, porque “prestígio” perdeu em português o sentido de ilusão.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of c001 to c004, the journal and book.json; one spelling fix (claríssimamente → clarissimamente); all audit flags checked and none is a defect.
- `pt-BR/c003.md` [6]: “profetizou claríssimamente o salmista” → “profetizou clarissimamente o salmista” — source: clarissime; adverbs in -mente drop the base word's written accent (compare 'gravissimamente' in c003 [10])
- Rejected: pt-BR/c002.md [5] — '*Pelo que,* isto é, por esse negócio' adds an 'isto é' where the source has '*In quo* negotio' with no 'id est' — This only marks Dionísio's inserted gloss. The sense and the lemma are unchanged.
- Rejected: pt-BR/c003.md [25] — [^26] Salmos 81:18 and [^39] Romanos 7:3 point to the wrong verses — The source has these references. The journal keeps them deliberately, and house rules forbid correcting the edition.
- Rejected: pt-BR/c003.md [25] — audit: extra parentheses, italics and two footnotes in the notes block, plus footnote markers in [17] and [18] — These are the translator's notes [^44] and [^45] and their markers. Both notes are factually correct: Illustris renders Epiphanes, and the description of the Glossa ordinaria is accurate.
- Rejected: pt-BR/c002.md [5], c003.md [4], [22], c004.md [4], [6] — audit: emphasis marker counts differ — The differences come from merging split italic spans of the source, italicizing the Latin particle *Ut*, and Portuguese word order inside the lemma. The italic coverage of the lemma is preserved.
- Rejected: pt-BR/c004.md [8] — 'Ipse autem Dominus pacis' rendered without 'porém' — Dropping a weak connective does not change the sense.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 3 minor. Leitura integral de c001–c004, notas, diário, book.json e auditoria: um defeito de sentido e três desvios menores da tabela de termos.
- `pt-BR/c002.md` [4]: “com amor espiritual e santo” → “com dileção espiritual e santa” — A fonte traz «spirituali et sancta dilectione»; o diário estabelece «dileção» para dilectio.
- `pt-BR/c003.md` [10]: “ordenou a Holofernes” → “mandou a Holofernes” — A fonte traz «Holoferni præcepit»; o diário estabelece «mandar» para praecipere.
- `pt-BR/c003.md` [24]: “pelo governo e pelo amor” → “pelo governo e pela dileção” — A fonte traz «gubernatione ac dilectione»; o diário estabelece «dileção» para dilectio.
- `pt-BR/c004.md` [9]: “*em toda* a minha *epístola assim escrevo*” → “*em cada* minha *epístola assim escrevo*” — «In omni epistola mea» significa em cada epístola de Paulo; «em toda a minha epístola» indica a extensão inteira de uma epístola. *(meaning)*
- Rejected: pt-BR/c003.md [21] — «Finalmente» como tradução de «finaliter» poderia sugerir uma sequência temporal. — A oposição a «formalmente» e a explicação imediatamente seguinte explicitam que se trata da finalidade dos milagres, preservando o sentido.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 1 minor. Leitura delta das quatro correções do round 2 e dos parágrafos vizinhos: três correções estão corretas; a de c004 [9] deixou «em cada minha epístola», corrigido para «em cada epístola minha».
- `pt-BR/c004.md` [9]: “*em cada* minha *epístola assim escrevo*” → “*em cada epístola* minha *assim escrevo*” — fonte: «in omni epistola mea ita scribo», com «mea» fora do lema; em português «cada» não admite possessivo anteposto ao substantivo («cada minha epístola»). O sentido distributivo fica e «minha» continua fora do itálico.
- Rejected: pt-BR/c003.md [10] — A correção «ordenou» → «mandou» cita uma linha do diário que não existe (a tabela de termos não traz praecipere). — «mandou a Holofernes exterminar» é fiel a «Holoferni præcepit … exterminari» e está correto em português. A justificativa estava errada, mas o texto não tem defeito.
- Rejected: pt-BR/c002.md [4], c003.md [24] — «dileção» substituído em «com dileção espiritual e santa» e «pelo governo e pela dileção». — Segue a tabela (dilectio → dileção). A concordância está correta («espiritual e santa», «pela dileção») e as frases vizinhas não foram afetadas.

### Round 4 (codex, delta read)
Verdict: 0 meaning-level, 0 minor. Leitura delta de c004 [8]–[10]: a correção em [9] preserva o sentido distributivo e os limites do lema; nenhum defeito encontrado nos trechos apresentados.
