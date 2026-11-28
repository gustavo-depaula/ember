# Diário de tradução — Reflexões santas para todos os dias do mês (pt-BR)

Fonte: fr-FR/, *Œuvres complètes de Fénelon*, Paris, Leroux et Jouby, 1850, t. 6 (éd. Gosselin, Saint-Sulpice), via fr.wikisource.
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| Réflexions saintes | Reflexões santas | título |
| Premier jour … Trente et unième jour | Primeiro dia … Trigésimo primeiro dia | ordinais por extenso nos títulos |
| dévotion / dévouement | devoção / devotamento | jogo etimológico do 3.º dia mantido |
| piété | piedade | |
| esprit (bel, grand, bon) | espírito (belo, grande, bom) | ver nota do 5.º dia |
| douceur (vertu) / doux | mansidão / manso | Mateus 11:29; no 23.º dia, “douceur du joug” → “suavidade do jugo” |
| humilité / humble | humildade / humilde | |
| croix | cruz, cruzes | também no sentido de provações |
| peines | penas | |
| le siècle | o século | sentido de “mundo”; “prudência do século”, “filhos do século” |
| homme animal | homem animal | 1 Coríntios 2:14 na tradição católica |
| amour-propre | amor-próprio | |
| faire son salut | operar a própria salvação | |
| affaire (unique) | negócio (único) | como “o negócio da salvação” |
| la Providence / providence | a Providência / providência | maiúscula da fonte |
| bon plaisir (du Père) | beneplácito | |
| Maître (Cristo) / maître (de criados) | Mestre / senhor | “souverain Maître” no 3.º dia → “soberano Senhor”, por estar na imagem do criado |
| l’Apôtre | o Apóstolo | São Paulo |
| saint Augustin / saint Cyprien / saint Jacques / saint Paul | Santo Agostinho / São Cipriano / São Tiago / São Paulo | |
| Jésus-Christ / le Sauveur / le Verbe | Jesus Cristo / o Salvador / o Verbo | |
| tiédeur | tibieza | |
| oraison / prière | oração | |
| Heureux / Bienheureux (bem-aventuranças) | Felizes / Bem-aventurados | segue a palavra da fonte em cada lugar |
| on voudroit (26.º dia) | quereríamos | o *on* impessoal passa à 1.ª pessoa do plural, como o *nous* que a fonte alterna com ele; o título mantém “se quereria” |
| piége | laço | 28.º dia, linguagem dos Salmos |
| languir | languir | 30.º e 31.º dias |

## Decisões

- Tratamento: o leitor, a quem Fénelon fala com *vous* singular (“vous ne serez payé”, “Soyez persuadée, ame timide”), recebe *tu*; Deus e Cristo recebem *vós*; as palavras de Cristo a muitos (“Demandez”, “Soyez prêts”, “Malheur à vous qui riez”) e o apóstrofe “Ô insensés” ficam em *vós*. Concordância feminina mantida no 22.º dia (“persuadida”, “humilhada”).
- Os marcadores “I.” e “II.” de cada dia ficam como texto. Nos dias 9 e 16 a fonte traz “1.” por “I.”; normalizado para “I.”, porque “1. ” viraria lista em Markdown.
- Itálicos partidos pela quebra de linha da transcrição (`*Mon père, j’ai* *péché…*`, dias 6, 8, 13, 14, 15, 18, 19, 21, 22) foram unidos num só itálico. Itálicos que a fonte deixa parciais de propósito (“*Si quelqu’un d’entre vous*, dit saint Jacques, *… qu’il prie pour* se consoler”; “*Pourquoi me trompez-vous* si grossièrement”) ficam como estão.
- O texto francês não traz os versículos que abrem cada dia na tradução inglesa; nenhuma referência foi acrescentada ao texto. Nota do tradutor no 1.º dia (o “ele” é o Filho do Homem de Lucas 18:8) e no 25.º dia (o “era o que dizia São Paulo” remete à pergunta de Damasco), onde a falta do versículo torna a frase obscura.
- O 4.º dia repete na fonte o título e o texto do 3.º; traduzido igual, com nota do tradutor. O título pt-BR do 4.º dia no book.json acompanha o francês.
- Nota do tradutor no 5.º dia sobre o duplo sentido de *esprit*.
- Nota do tradutor no 16.º dia: “pão substancial” ecoa o *panem supersubstantialem* da Vulgata.
- 20.º dia, ¶3: a fonte fecha com “?” a primeira frase exclamativa (“Aveugles donc tous ceux… ?”); o ponto de interrogação foi mantido.
- 21.º dia: “la signature d’un homme public” → “a assinatura de um tabelião”, pois “homem público” em português sugere político; o *homme public* é o oficial que dá fé aos atos.
- 21.º dia: “Quelle honte pour lui !” → “Que afronta para ele!”, pois a vergonha é a desonra feita a Deus.
- Citações da Escritura seguem as palavras de Fénelon, não uma Bíblia portuguesa (“Os que semeiam nas lágrimas colherão na alegria”; “As nossas penas, tão breves e tão leves…”).
- 27.º dia, ¶3: “réglez vos jours… Quittez… Vous trouverez” dirige-se ao leitor singular → *tu* (“Regula”, “Deixa”, “Encontrarás”).
- 28.º dia: nota do tradutor, pois “Eis, Senhor, o que dizíeis ao fiel Abraão” remete a Gênesis 17:1, que o texto francês não traz. O itálico partido de ¶3 (“*mes yeux levés* *vers les montagnes…*”) foi unido.
- 29.º dia, ¶2: a fonte traz vírgula antes de “Sa main” maiúsculo (“dans le temps, Sa main”); normalizado para ponto. Nota do tradutor em ¶3: o anátema ecoa 1 Coríntios 16:22.
- 31.º dia: o texto francês difere inteiramente do inglês de 1818 (que traz outra meditação e uma oração final); seguiu-se só o francês, sem nota.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of 31 days, source beside translation, plus the journal and book.json: no defects found; the audit's emphasis flags come from split italics joined into one.
- Rejected: jour-06, 08, 13, 14, 15, 18, 19, 21, 22, 28 [3] — Emphasis markers differ from the source (mechanical audit) — The source italics are split by the transcription's line breaks; the translation joins each into one span, as the journal records. No italic is lost.
- Rejected: pt-BR/jour-24.md [3] — “Elles se trahissent” → “Traem-se umas às outras” (reciprocal) — The French reflexive allows the reciprocal reading; it is a defensible choice, not an error.
- Rejected: pt-BR/jour-31.md [3] — “l’une et l’autre” → “um e outra” — It agrees with the Portuguese nouns (consentimento m., aquiescência f.) and keeps the sense.
- Rejected: pt-BR/jour-16.md [^1], jour-25.md [^1], jour-28.md [^1], jour-29.md [^1] — Factual claims in translator's notes — Each claim is correct: the Vulgate gives Mt 6:11 as panem supersubstantialem; the Vulgate gives Acts 9:6 as “quid me vis facere”; the Abraham quotation is Gn 17:1; the anathema is 1 Cor 16:22.

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 1 minor. Leitura integral dos 31 dias, notas, book.json e diário: dois defeitos de sentido e um de pontuação.
- `pt-BR/jour-19.md` [2]: “Que novo gênero de lágrimas!, diz” → “Que novo gênero de lágrimas! diz” — A vírgula imediatamente após o ponto de exclamação é indevida.
- `pt-BR/jour-23.md` [2]: “Derrama as suas castas delícias sobre as virtudes e desgosta dos falsos prazeres.” → “Derrama as suas castas delícias sobre as virtudes e faz perder o gosto pelos falsos prazeres.” — «Dégoûte des faux plaisirs» significa que Cristo faz o homem perder o gosto por eles; «desgosta dos» atribui o desgosto ao próprio Cristo. *(meaning)*
- `pt-BR/jour-30.md` [2]: “o que não se importa de ver aquilo que ama!” → “o que não se interessa por ver aquilo que ama!” — «Ne se soucie pas de voir» indica falta de interesse em ver o amado. «Não se importa de ver» exprime ausência de objeção a vê-lo. *(meaning)*
- Rejected: Auditoria: jour-06, 08, 13, 14, 15, 18, 19, 21, 22 e 28 [3] — Diferenças na quantidade de marcadores de ênfase. — Os segmentos de itálico partidos na fonte foram unidos sem perda de ênfase, conforme o diário.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of jour-19, jour-23 and jour-30 (paragraphs 1–3 of each). All three changes are correct against the source, and no new defects were found.
- Rejected: pt-BR/jour-19.md [3] — The mechanical audit flags a different number of emphasis markers (source 12, pt-BR 6). — The source splits each italic span at line breaks. The translation joins them into one span per quotation, and no italic is lost. Rounds 1 and 2 already rejected this.
- Rejected: pt-BR/jour-19.md [3] — "que nos desgostam das coisas passageiras" looks like the same construction corrected in jour-23 [2]. — Here the verb has a direct object ("nos"), so "desgostar alguém de algo" correctly means "to make someone lose the taste for something". There is no ambiguity.
- Rejected: pt-BR/jour-30.md [2] — Whether "não se interessa por ver" is a correct rendering of "ne se soucie pas de voir". — It is idiomatic and expresses the lack of interest in seeing the beloved. It fixes the earlier inversion and fits its sentence.
