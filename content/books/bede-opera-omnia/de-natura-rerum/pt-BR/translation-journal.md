# Diário de tradução — Sobre a Natureza das Coisas (pt-BR)

Fonte: la/, De natura rerum de Beda na Wikisource latina, a partir do TEI do Corpus Corporum da Patrologia Latina de Migne (PL 90).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | "Beda, servo de Deus" no prefácio |
| Caput / Praefatio | Capítulo / Prefácio | |
| mundus | mundo | ver nota em c03 |
| elementa | elementos | |
| firmamentum | firmamento | |
| virtutes angelicae | virtudes angélicas | |
| potestates aereae | potestades aéreas | |
| signifer / zodiacus | zodíaco; "signífero" só em c16, onde aparecem juntos | |
| signa | signos | Áries, Touro, Gêmeos, Câncer, Leão, Virgem, Libra, Escorpião, Sagitário, Capricórnio, Aquário, Peixes |
| partes (do zodíaco) | partes | graus; mantido o termo da fonte |
| errantes / planetae | errantes / planetas | |
| apsides | ápsides | |
| solstitium / bruma | solstício (de verão) / solstício de inverno | adjetivos: solsticial / hibernal |
| aequinoctium | equinócio | |
| Septentrio, Aquilo, Auster, Boreas | Setentrião, Aquilão, Austro, Bóreas | |
| septentriones (estrelas) | as estrelas do Setentrião | |
| Calendae, Idus | calendas, idos | como em *Sobre os Tempos* |
| luna duodecima, luna quarta | lua décima segunda, lua quarta | como "lua décima quarta" em *Sobre os Tempos* |
| argumentum | regra | como em *Sobre os Tempos* |
| dodrans, bes, uncia, semuncia | três quartos, *bes*, onça, meia onça | ver nota em c20 |
| gnomon / umbilicus | gnômon / ponteiro | |
| aestus Oceani | maré do Oceano | |
| laedon / malinas | *laedon* / *malinas* | itálico, forma da fonte; ver nota em c39 |
| Circius, Thrascias, Subsolanus, Apeliotes, Vulturnus, Caecias, Eurus, Notus, Euroauster, Euronotus, Zephyrus, Favonius, Africus, Libs, Corus, Argestes, Scyron | Círcio, Trácias, Subsolano, Apeliotes, Vulturno, Cécias, Euro, Noto, Euroaustro, Euronoto, Zéfiro, Favônio, Áfrico, Libs, Coro, Argestes, Círon | |
| aura / altanus | aura / altano | |
| Plinius Secundus | Plínio Segundo | Plínio, o Velho; ver nota em c14 |
| Thule | Tule | como em *Sobre os Tempos* |
| Britannia / Hispania | Bretanha / Hispânia | |
| Gades | Gades | |
| Vienna (Galliae) | Vienne | não Viena da Áustria |
| Mare Tuscum | mar Tirreno | |
| Tanais, Maeotis | Tanais, lago Meótis | |
| gehenna | geena | |

## Decisões

- Referências bíblicas implícitas (2 Timóteo 1:9; Eclesiástico 18:1; João 5:17; Lucas 12:24.27; Atos 17:28; Jó 9:9; Salmo 148; 2 Pedro 3:6; Salmo 103:5-6) ficam sem citação, como na fonte; traduzidas segundo a redação de Beda ("recantos do Austro", "antes dos tempos dos séculos").
- Números romanos da fonte mantidos como estão (XXX anos, CCCLXV dias, XV antes das calendas).
- Erros tipográficos evidentes da edição traduzidos pelo sentido: *impul a* (impulsa, c11), *vascentes* (nascentes, c24), *ner* (aer, c30), *habes* (habet, c47).
- c19: *alioqui ... apparet* traduzido como irreal ("de outro modo, apareceria maior"), que é o sentido do argumento.
- c33: *imbres* e *pluviae* ambos "chuvas"; *nimbi* "aguaceiros".
- c38: o travessão solto da fonte mantido como "—".
- c50: acrescentado o ponto final que falta na fonte.
- c51: *XV passuum* lido como "XV mil passos" (genitivo de *milia*); em c42, *CXV passibus* mantido como "CXV passos".
- Notas do tradutor: c03 (*mundus* e κόσμος), c11 (Suculas e Híades), c14 (Plínio Segundo), c20 (frações romanas da hora), c23 (os cônsules de 59 d.C.), c39 (*laedon* e *malinas*), prefácio (alusão às duas obras de Beda).
- Prefácio em versos livres, sem metro, conservando as quatro linhas e as quebras da fonte.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of the preface and c01–c51 against the Latin, plus the journal and book.json; one dropped word (c50 *ignium*), otherwise clean.
- `pt-BR/c50.md` [3]: “à semelhança da geena, dura” → “à semelhança dos fogos da geena, dura” — source says *ad exemplum gehennae ignium*; *ignium* was dropped
- Rejected: length outliers (c03, c05, c09, c19, c22, c23, c32, c40, c41 [3]) — pt-BR word count 160–178% of the Latin — clause-by-clause check found no added content; the ratio comes from Latin concision (ablative absolutes, omitted copulas)
- Rejected: pt-BR/c21.md [3], pt-BR/c39.md [3] — emphasis markers differ from source — italics on *bes*, *laedon* and *malinas* follow the Key Terms table
- Rejected: journal Key Terms — audit row 'latim/português' — this is the table header, not a term
- Rejected: pt-BR/c18.md [3] — *cingit* rendered 'atravessa' — two great circles intersecting; 'atravessa' is a defensible rendering
- Rejected: pt-BR/c24.md [3] — *in occasura parte coeli* rendered 'na parte ocidental do céu' — standard reading of Pliny's phrase (the part of the sky where stars set)
- Rejected: pt-BR/c23.md footnote — identification of the consuls and the eclipse — correct: C. Vipstanus Apronianus and C. Fonteius Capito, 59 AD; eclipse of 30 April 59 (Pliny, NH 2.180)
- Rejected: pt-BR/c20.md footnote — fraction arithmetic — 3/4 + 1/24 hour = 19/24 hour = 47.5 minutes; correct

### Round 2 (codex, full read)
Verdict: 3 meaning-level, 4 minor. Leitura integral do prefácio e dos capítulos I–LI, notas, book.json, diário e auditoria: três defeitos de sentido e quatro de formatação.
- `pt-BR/c03.md` [3]: “chamado κόσμος, de ornamento.” → “chamado *κόσμος*, de ornamento.” — O grego conservado deve receber itálico, conforme a regra editorial.
- `pt-BR/c03.md`: “o grego κόσμος,” → “o grego *κόσμος*,” — O grego conservado deve receber itálico.
- `pt-BR/c05.md` [3]: “prova disso são os astros reluzentes” → “apoiavam-se na prova fornecida pelos astros” — Em argumento siderum nitentes, nitentes significa que os sábios se apoiavam na evidência dos astros; não qualifica os astros como reluzentes. *(meaning)*
- `pt-BR/c11.md`: “do grego ὗς,” → “do grego *ὗς*,” — O grego conservado deve receber itálico.
- `pt-BR/c11.md`: “de ὕειν,” → “de *ὕειν*,” — O grego conservado deve receber itálico.
- `pt-BR/c31.md` [3]: “repelida a sua ponta” → “repelido” — Acies designa aqui o feixe luminoso repelido, não uma ponta do raio. *(meaning)*
- `pt-BR/c40.md` [3]: “pelos ventos ou pelo vapor do sol” → “pelos ventos ou pelo calor do sol” — Vapore solis significa o calor solar que retira a água, não vapor proveniente do sol. *(meaning)*
- Rejected: pt-BR/c46.md [3] — Referentes pouco explícitos em “estes não são vistos por aqueles”. — A elipse acompanha o latim e permite recuperar os astros setentrionais e os habitantes da região meridional; explicitá-los seria uma melhoria de clareza.

### Round 3 (codex, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral do prefácio e dos capítulos I–LI, notas, book.json, diário e auditoria: dois defeitos de sentido.
- `pt-BR/c30.md` [3]: “os vapores quentes raramente se condensam em nuvens tênues” → “os vapores quentes e tênues raramente se condensam em nuvens” — Tenues qualifica os vapores que se condensam, não as nuvens resultantes. *(meaning)*
- `pt-BR/praefatio.md` [3]: “tu que lês os astros, peço-te, contempla com mente firme  
o dia perene que está no alto.” → “tu que lês, peço-te, contempla com mente firme  
o dia perene acima dos astros.” — Qui legis interpela o leitor; astra super significa acima dos astros e determina a localização do dia perene. A tradução liga indevidamente astra a legis. *(meaning)*

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c30 [2–3] and praefatio [2–3] with the footnote: both round-3 fixes are faithful and grammatical; no defects.
- Rejected: pt-BR/c30.md [3] — Whether *raro* should be read as an adjective (‘vapores raros e tênues’) rather than an adverb — *densantur* needs a plural subject, and *raro … -que* is awkward with either reading. The adverbial ‘raramente’ fits the argument (no clouds, so no lightning). Making *tenues* qualify the vapours is correct.
- Rejected: pt-BR/praefatio.md [3] — The alternative reading *qui legis astra* (‘tu que lês sobre os astros’) with *super* as an adverb — In poetry the postposed *astra super* (‘acima dos astros’) is a natural anastrophe, and the round-3 rendering is a defensible reading of an ambiguous line. Reverting it would be a style dispute, not a defect fix. The rest of the verse and the footnote are accurate.
- Rejected: journal Key Terms — Audit flag ‘latim’ ×2 / ‘português’ ×0 — This is the table header row, not a term. Round 1 already rejected it.
