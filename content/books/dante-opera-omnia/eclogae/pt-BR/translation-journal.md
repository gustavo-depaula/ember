# Diário de tradução — Éclogas (pt-BR)

Fonte: la/, Eclogae (Dantes) e Eclogae (Iohannes de Virgilio) na La Wikisource.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Carmen Iohannis de Virgilio ad Dantem | Carta em versos de Giovanni del Virgilio a Dante | como na descrição do book.json |
| Ecloga prima / secunda / responsiva | Primeira / Segunda Écloga / Écloga responsiva | |
| Iohannes de Virgilio | Giovanni del Virgilio | forma italiana usual |
| Tityrus / Mopsus / Melibeus / Alphesibeus / Iollas | Títiro / Mopso / Melibeu / Alfesibeu / Iolas | Dante / Giovanni / Dino Perini / Fiduccio de' Milotti / Guido Novello (identificações usuais) |
| Polyphemus / Galathea / Acis / Achemenides | Polifemo / Galateia / Ácis / Aquemênides | |
| Nisa / Alexis / Corydon / Testilis / Phillis | Nisa / Aléxis / Córidon / Téstilis / Fílis | |
| Pyerides / Aonides / Castalie sorores | Piérides / Aônides / irmãs castálias | as Musas |
| Peneis | filha do Peneu | Dafne, o louro |
| Maro / Flaccus / Plato | Marão / Flaco / Platão | |
| Orcus / Lethe / Tartareus | Orco / Letes / Tártaro | |
| Sarnus | Arno | nome latino de Dante para o Arno |
| Sarpina / Rhenus | Sávena / Reno | rios de Bolonha |
| Aries fluvialis | Carneiro fluvial | o rio Montone; nota |
| Padus / Rubicon / Adria / Eridanus | Pó / Rubicão / Ádria / Erídano | |
| Ethna / Pelorus / Pachynus / Trinacris | Etna / Peloro / Paquino / trinácrio | |
| Menalus / Liceus / Archades / Parrhasii | Mênalo / Liceu / árcades / parrásios | |
| Benacia fistula | flauta benácia | a de Virgílio; nota |
| Samius vates | vate de Samos | Pitágoras |
| Musone | Musone | rio paduano |
| Bromius / Pactolus | Brômio / Pactolo | |
| Pyreneus | Pireneu | o rei que atacou as Musas |
| vascula | vasilhas | |
| mulctra / mulctrale | balde da ordenha | |

## Decisões

- Verso traduzido linha a linha em verso livre, conservando as quebras de linha da fonte e uma linha de saída por linha latina, salvo pequenos deslocamentos de palavras entre linhas vizinhas exigidos pela sintaxe.
- As aspas « » da fonte passam a “ ”.
- O verso citado na Segunda Écloga ("Forte sub inriguos colles, ubi Sarpina Rheno") recebe a mesma tradução do primeiro verso da Écloga responsiva. Fica sem aspas nem itálico, como na fonte.
- Gralhas evidentes da transcrição foram traduzidas pela leitura óbvia e não espelhadas: *ignora* (= *ignota*), *timean* (= *timeam*), *memoris* (= *nemoris*), *Mymphe*, *vitim*, *hue*, *el*, *despecta ?*, *responsivan*.
- Na Segunda Écloga, o verso longo "cui iam frondator in alta virgine" foi traduzido distribuído por duas linhas, conforme o sentido.
- O parágrafo [3] de ecloga-2 ("de:Hirtengesänge / it:Egloghe/Egloghe") é resíduo de links interlínguas da Wikisource. Foi mantido literalmente para conservar a contagem de parágrafos. É candidato a remoção na fonte.
- As notas editoriais de remissão (*videas…*) foram traduzidas como "*(veja-se …)*".
- Notas do tradutor, uma por poema:
  - carmen-iohannis [^1]: os temas históricos propostos por Giovanni (Henrique VII, Montecatini, Cangrande, Gênova, Roberto de Nápoles).
  - ecloga-1 [^1]: identificação dos nomes pastoris e as dez vasilhas como cantos do *Paraíso*.
  - ecloga-2 [^1]: o verso citado de Giovanni, a geografia alegórica (Peloro = Ravena, Etna = Bolonha), Alfesibeu, Iolas e Polifemo.
  - ecloga-responsiva [^1]: Sávena, Montone ("Carneiro"), flauta benácia, vate de Samos, Musone frígio.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral dos quatro poemas, das notas e do diário. Tradução fiel e completa. Uma correção menor numa nota do tradutor (geografia de Mântua e do Benaco).
- `pt-BR/ecloga-responsiva.md`: “A flauta benácia é a de Virgílio, nascido junto a Mântua, na região do lago Benaco (o lago de Garda);” → “A flauta benácia é a de Virgílio, nascido junto a Mântua, cujo rio, o Míncio, sai do lago Benaco (o lago de Garda);” — Mântua não fica na região do lago Benaco. O vínculo é o Míncio, que nasce no lago e banha Mântua. A nota fica reduzida ao que é certo.
- Rejected: pt-BR/ecloga-2.md [2] — “as tigres da Hircânia” com feminino — O feminino reflete *Hyrcane tigres* e tem uso literário clássico em português.
- Rejected: pt-BR/ecloga-2.md footnote [^1] — “a Sicília figura a Romanha” com Bolonha incluída — No uso medieval, *Romandiola* abrangia Bolonha, e o próprio poema chama de emília a terra de Ravena. A afirmação é defensável.
- Rejected: pt-BR/ecloga-1.md [2] — *quot annis* traduzido por “há tantos anos” — A leitura é defensável no contexto (“há tantos anos se entregou”). Não é erro objetivo.
- Rejected: pt-BR/ecloga-2.md [3] — resíduo de links interlínguas mantido — A decisão está registrada no diário para preservar a contagem de parágrafos e é candidata a remoção na fonte.

### Round 2 (codex, full read)
Verdict: 4 meaning-level, 0 minor. Leitura integral dos quatro poemas, das notas, do diário e do book.json: quatro defeitos de sentido.
- `pt-BR/carmen-iohannis.md` [2]: “e com que te admire o Istro, que reflui sobre o seu curso,” → “e com que te admire, ao reler-te, o Istro, que reflui sobre o seu curso,” — O particípio relegens, omitido na tradução, atribui ao Istro a ação de reler o poeta. *(meaning)*
- `pt-BR/carmen-iohannis.md` [2]: “Que agita no mar
Tirreno Nereu?” → “Por que Nereu agita o mar
Tirreno?” — Quid pergunta pela causa; equor Tirrenum é o objeto de concitat: Nereu agita o mar Tirreno. *(meaning)*
- `pt-BR/ecloga-responsiva.md` [2]: “estendidos ao céu e ao gênio do lugar” → “erguidos pela influência do céu e do gênio do lugar” — Porrecte refere-se aos pinheiros, cujo crescimento se atribui ao céu e ao gênio local; estes não são dois destinos para os quais se estendem. *(meaning)*
- `pt-BR/ecloga-responsiva.md` [2]: “áridos de murtais e de ervas que florescem rente ao chão” → “nutridos de murtais e de ervas que florescem rente ao chão” — Alida significa nutridos, de alo, e qualifica pascua; não significa áridos. *(meaning)*

### Round 3 (codex, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral dos quatro poemas, das notas, do diário e do book.json: dois defeitos de sentido.
- `pt-BR/ecloga-2.md` [2]: “encantaria com cem cantos os camponeses silenciosos” → “encantaria com cem versos os camponeses silenciosos” — Carminibus designa aqui os versos: a écloga de Giovanni tem 97 versos e chegaria a cem com os três sopros adicionais. *(meaning)*
- `pt-BR/ecloga-responsiva.md` [2]: “caso algum
Melibeu, desprevenido, tenha colhido nas hortas” → “caso Melibeu,
desprevenido, tenha colhido alguns nas hortas” — Quos retoma os cogumelos colhidos por Melibeu; a tradução liga indevidamente o quantificador ao nome do pastor. *(meaning)*

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ecloga-2 [1–3] and ecloga-responsiva [1–3] with their notes: both previous fixes are correct and nothing is broken; no new defects.
- Rejected: pt-BR/ecloga-2.md [2] — “cem versos” for *centum carminibus* replacing “cem cantos” — The change is correct. Giovanni's eclogue has 97 lines, and the three extra breaths would bring it to a hundred, so *carmina* means lines of verse here.
- Rejected: pt-BR/ecloga-responsiva.md [2] — “caso Melibeu, desprevenido, tenha colhido alguns nas hortas” — The change is correct. *Quos* refers back to the mushrooms (*fungos*). The pronoun in “os amansem” still agrees with “cogumelos”, and the line break makes nothing awkward.
- Rejected: pt-BR/ecloga-2.md [2] — *recludat* rendered “encerrar”, *cernere* rendered “colher” — These are Dante's usage in this passage, and both renderings follow the usual interpretation of it.
- Rejected: pt-BR/ecloga-responsiva.md [2] — “levados pelas causas” for *causis adigentibus* — It is a literal rendering that can be defended. In a Bolognese setting the sense of business or lawsuits fits.
