# Diário de tradução — Carta sobre as sandálias dos Apóstolos (pt-BR)

Fonte: la/ — S. Bonaventurae Opera omnia, tom. VIII (Quaracchi, 1898), pp. 386-390, OCR do archive.org.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| calceamenta / calceatus / discalceatus | calçados / calçado / descalço | |
| sandalia | sandálias | |
| caligae | cáligas | distintas de *sandalia*: o ¶6 argumenta com a diferença entre o latim e o grego; *caligae*/*caligulae* ficam em itálico na etimologia |
| soleae | solas | |
| perones | *perones* | latim em itálico; nota do tradutor no ¶6 |
| nudis pedibus / nudis vestigiis | de pés descalços | |
| sacculus / pera / virga / zona | bolsa / alforje / bastão / cinto | |
| aes / pecunia | dinheiro | |
| Glossa / Interlineare | Glosa / Interlinear | *Glossa ordinaria*; nota do tradutor no ¶4 |
| Magister in Historia | o Mestre na *História* | Pedro Comestor; nota do tradutor no ¶6 |
| auctoritas | autoridade | texto autorizado de um Padre |
| ad litteram / spiritualiter | à letra / espiritualmente | |
| veritas evangelica | verdade evangélica | |
| regula apostolica | regra apostólica | |
| Sancti / Evangelistae | Santos / Evangelistas | maiúscula da fonte |
| peritia / prudentia tua | tua perícia / tua prudência | tratamento do destinatário, *tu* |
| Chrysostomus / Hieronymus / Augustinus / Gregorius | Crisóstomo / Jerônimo / Agostinho / Gregório | sem “São”, como na fonte |
| Martialis / Fronto | Marçal / Frontão | |
| Ageruchia / Eustochium / Rusticus / Iovinianus / Faustus | Ageruquia / Eustóquio / Rústico / Joviniano / Fausto | |
| Iesus Nave | Josué, filho de Nun | |
| Franciscus | Francisco | |

## Decisões

- Referências bíblicas por extenso, como na fonte ("no capítulo décimo de Mateus"), sem versículos acrescentados.
- Citações bíblicas em itálico: a impressão de Quaracchi as distingue tipograficamente e o OCR perdeu a marcação. Citações dos Padres e da Glosa entre aspas “ ”, que substituem as « » da fonte.
- Números de parágrafo do editor em negrito (`**1.**`). O OCR traz "18." no penúltimo parágrafo, entre 14 e 16: corrigido para **15.**
- Erros de OCR (*Cliristus*, *loannes*, *vendi* por *vivendi*, *saeculo* por *sacculo*, *Evansehi* etc.) traduzidos pelo sentido evidente.
- ¶11: o trecho "et iuxta hunc inlellectum per se ad providentiam signis praecedentibus confirtantum ab Apostolis intellecta fuerunt et servata, ergo illud quod ibidem inseritur" está corrompido no OCR. Foi traduzido pelo sentido que o argumento exige: se o preceito dos calçados não fosse literal, também não o seriam "De graça recebestes", "Curar os enfermos" e "Não queirais possuir ouro".
- ¶16: *singulariter … locutus* → "dirigido a ti no singular": o autor justifica o tratamento familiar pelo afeto e pelo costume dos doutores e Santos.
- Notas do tradutor: [^1] fórmula *Talis lector tali lectori* e o ofício de *lector*; [^2] Marçal e Frontão e as lendas de Marta e Madalena; [^3] a *Glossa ordinaria*, a Interlinear e Papias, o lexicógrafo (não o bispo de Hierápolis); [^4] Pedro Comestor e os *perones*.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 5 minor. Leitura completa dos 18 parágrafos e das 4 notas, sem defeitos de sentido no texto. Corrigi a numeração de parágrafos no diário e a descrição em pt-BR do book.json.
- `pt-BR/translation-journal.md`: “o ¶8 argumenta” → “o ¶6 argumenta” — O argumento sobre latim e grego está no parágrafo **6.** do editor. O diário usa a numeração do editor em ¶11 e ¶16, e aqui usava a do arquivo.
- `pt-BR/translation-journal.md`: “latim em itálico; nota do tradutor no ¶8” → “latim em itálico; nota do tradutor no ¶6” — A nota [^4] está no parágrafo **6.** do editor.
- `pt-BR/translation-journal.md`: “*Glossa ordinaria*; nota do tradutor no ¶6” → “*Glossa ordinaria*; nota do tradutor no ¶4” — A nota [^3] está no parágrafo **4.** do editor.
- `pt-BR/translation-journal.md`: “Pedro Comestor; nota do tradutor no ¶8” → “Pedro Comestor; nota do tradutor no ¶6” — A nota [^4] está no parágrafo **6.** do editor.
- `book.json`: “"pt-BR": "Carta sobre as sandálias dos Apóstolos."” → “"pt-BR": "Carta sobre as sandálias dos Apóstolos e o calçado dos frades (obra de autoria duvidosa atribuída a Boaventura). O latim é o da edição de Quaracchi (Opera omnia VIII, 1898), a partir de uma digitalização com OCR, sem as notas críticas dos editores."” — A descrição em pt-BR só repetia o título. As descrições em la e en-US informam o assunto, a autoria duvidosa e a edição.
- Rejected: pt-BR/text.md [2]–[18] — O texto em pt-BR tem marcadores de ênfase e a fonte não tem nenhum. — O diário registra a decisão de pôr as citações bíblicas e os títulos em itálico, porque o OCR perdeu a tipografia de Quaracchi.
- Rejected: pt-BR/text.md [8] — Há um parêntese acrescentado: (*calce ligantur*). — O parêntese repete o latim da fonte para mostrar a etimologia de *caligae*. Nenhum conteúdo foi acrescentado.
- Rejected: translation-journal.md, Key Terms — A auditoria não acha "o mestre na história" no texto. — A forma "o Mestre na *História*" ocorre nos parágrafos [8] e [12]. A auditoria só diverge na caixa e no itálico.
- Rejected: pt-BR/text.md [13] — O trecho corrompido no OCR foi reconstruído. — O diário documenta a reconstrução, e ela segue a lógica do argumento que vem depois (os Atos 3, 8 e 9).
- Rejected: pt-BR/text.md, notas [^1]–[^4] — As afirmações de fato das notas do tradutor precisavam ser conferidas. — Estão corretas: Marçal (Limoges) e Frontão (Périgueux); Papias, autor do *Elementarium* no século XI; Pedro Comestor e a *Historia scholastica*; os *perones* como botas de couro cru.

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 1 minor. Leitura completa dos 18 blocos, das quatro notas, do book.json e do diário; encontrados dois desvios de sentido no encerramento e corrigida a decisão correspondente no diário. Os alertas mecânicos não indicam novos defeitos.
- `pt-BR/text.md` [18]: “por eu ter falado contigo a sós nesta carta” → “por eu me ter dirigido a ti no singular nesta carta” — Singulariter refere-se ao tratamento no singular, cuja familiaridade o autor justifica pelo afeto e pelo costume dos doutores e Santos; não afirma que a carta seja uma conversa a sós. *(meaning)*
- `pt-BR/text.md` [18]: “a imitar o gracejo vulgar das multidões” → “a imitar a cortesia corrente entre o povo” — Neste contexto de justificação do tratamento no singular, facetiam designa cortesia ou polidez social, não um gracejo. *(meaning)*
- `pt-BR/translation-journal.md`: “¶16: *singulariter … locutus* → "falado contigo a sós", isto é, a correção em particular, não em público.” → “¶16: *singulariter … locutus* → "dirigido a ti no singular": o autor justifica o tratamento familiar pelo afeto e pelo costume dos doutores e Santos.” — Atualiza a decisão para refletir o sentido da passagem e a correção no texto.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of [17]–[18], the notes and the ¶16 journal entry; the two changes in [18] and the journal update are correct, with no new defects.
- Rejected: pt-BR/text.md [18] — “me ter dirigido a ti no singular” could be a forced reading of *singulariter … locutus*. — The context justifies the familiar address by the custom of the doctors and Saints, as against common courtesy. That is the medieval distinction between *tu* and the reverential *vos*. The translation keeps *tu* throughout the paragraph, which agrees with this reading.
- Rejected: pt-BR/text.md [18] — “cortesia corrente entre o povo” for *vulgarem facetiam populorum* may weaken the pejorative *vulgarem*. — *Facetia* also means urbanity or polish of manners. Here it names the social courtesy of the plural address. “Corrente entre o povo” renders *vulgarem* in the sense of common or usual, which is defensible.
- Rejected: pt-BR/text.md [17]–[18] — The mechanical audit flags differing emphasis markers. — Round 1 already rejected this. The journal records the decision to italicize biblical quotations and titles.
