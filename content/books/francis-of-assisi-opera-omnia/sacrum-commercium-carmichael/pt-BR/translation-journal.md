# Diário de tradução — A Senhora Pobreza (Sacrum commercium) (pt-BR)

Fonte: en-US/, The Lady Poverty: A XIII. Century Allegory, tradução e edição de Montgomery Carmichael (Londres: John Murray, 1901); e-texto 66025 do Project Gutenberg.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| the Blessed Francis | o bem-aventurado Francisco | Conforme os trabalhos irmãos. |
| the Lady Poverty / my Lady Poverty | a Senhora Pobreza / minha Senhora Pobreza | Personificação; “Pobreza” com maiúscula quando designa a figura ou a virtude personificada. |
| the Lady Persecution | a Senhora Perseguição | Irmã da Pobreza (cap. I, nota; cap. XI). |
| Avarice / Discretion / Foresight / Prudence | Avareza / Discrição / Previdência / Prudência | Maiúscula quando nome da personagem. |
| Sloth | Preguiça | Personagem; tradução corrente de *acedia* nos catálogos de vícios. |
| Queen / Mistress of the Virtues | Rainha / Senhora das Virtudes | |
| Lord of the Virtues | Senhor das Virtudes | *Dominus Virtutum*; ver a nota 1 do cap. VI. |
| King of Glory / King of Kings | Rei da Glória / Rei dos reis | |
| Lord of Hosts / Lord God of Sabaoth | Senhor dos Exércitos / Senhor Deus Sabaoth | |
| Brothers / Brethren | irmãos | |
| Religious / Holy Religion | religiosos / santa vida religiosa | Conforme “Religio” nos trabalhos irmãos. |
| Conversation (conversatio) | vida | Conforme os trabalhos irmãos. |
| Rule | Regra | |
| Evangelical Counsels | conselhos evangélicos | |
| Espousals / Union | esponsais / união | |
| Seal of the Most High King | selo do Rei Altíssimo | |
| Sons of Belial | filhos de Belial | |
| Shulamite | Sulamita | |
| Holy Ghost | Espírito Santo | |
| Holy Writ | Sagrada Escritura | |
| Cant. / Eccli. / Eccl. / Apoc. | Cântico dos Cânticos / Eclesiástico / Eclesiastes / Apocalipse | |
| Ps. | Salmos | Numeração da Vulgata conservada como na fonte. |
| Wisdom (livro) | Sabedoria | |
| 3 Kings | 1 Reis | Numeração moderna dos livros dos Reis; ver Decisões. |
| Kiss of Peace | ósculo da paz | |
| Earnest / Pledge (of the Spirit) | arras / penhor | Efésios 1:14; 2 Coríntios 5:5 (cap. XXV). |
| Sixth Hour | hora sexta | |

## Decisões

- Referências bíblicas: a fonte as traz entre parênteses no meio das frases, onde estavam na margem. Conservadas na mesma ordem e junto da frase a que se referem, ajustando a posição exata à sintaxe portuguesa; nomes portugueses dos livros, capítulo e versículo com dois-pontos, sem o ponto final da fonte. Versículos consecutivos com hífen (6:7-8); não consecutivos com vírgula (28:21, 23).
- Mantidas as referências da fonte mesmo quando discutíveis (por exemplo, Eclesiástico 17:6 no cap. XX; Salmos 33:8 no cap. I). “Matt, xx. 6” (cap. XVI) corrigido para Mateus 20:6.
- Maiúsculas: Carmichael capitaliza muitos substantivos à maneira inglesa antiga; adotada a capitalização portuguesa moderna, com maiúscula só para Deus, títulos divinos e as figuras personificadas (Pobreza, Perseguição, Avareza, Preguiça, Discrição, Previdência, Prudência).
- Tratamento: a Senhora Pobreza trata os irmãos por “vós” e é tratada por “tu”; os interlocutores tratam Francisco por “tu”; Deus é tratado por “vós”; Deus trata a Pobreza e Adão por “tu”. Nas sentenças de Cristo (cap. VII), “vós” ou “tu” conforme o plural ou o singular da fonte.
- Título do cap. III: “Where the Might Find” é erro tipográfico da fonte por “where he might find”; traduzido “onde poderia encontrar”.
- Cap. I: “cardinal excelling virtues” traduzido por “virtudes principais e mais excelentes”, pois a Pobreza não é uma das quatro virtudes cardeais.
- Cap. VI: “adore thy Footsteps” traduzido por “veneraria as tuas pegadas”, para evitar o sentido de adoração devida só a Deus.
- Cap. XIX: “Self-indulgence in Religion” traduzido por “vida cômoda na vida religiosa”.
- Notas do tradutor: cap. III, nota 1 (*pauperculum* de Isaías 66:2 e o apelido *il Poverello*); cap. VI, nota 2 (identificação da antífona *Sub tuum praesidium*); cap. X, nota 1 (a “paz” como alusão provável à paz constantiniana do século IV).
- Cap. XXI: “3 Kings x. 6” (numeração da Vulgata) dado como 1 Reis 10:6, com o nome moderno do livro; os Salmos mantêm a numeração da Vulgata, conforme decisão anterior.
- Referências litúrgicas da margem (cap. XXII, “Collect from the Litany of the Saints”; cap. XXV, “Antiphon at the Benedictus in the Feast of St Agnes”) traduzidas e conservadas entre parênteses no mesmo lugar: “Oração da Ladainha de Todos os Santos”; “Antífona do Benedictus na festa de Santa Inês”.
- Cap. XXV: o fecho em maiúsculas (“AMEN”, colofão) conservado em maiúsculas, como na fonte.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Read all 25 chapters, the notes, book.json and the journal: one minor fix (a missing comma in c07 [3]); the rest is clean.
- `pt-BR/c07.md` [3]: “pois fora criado pelo Altíssimo justo, bom e sábio” → “pois fora criado pelo Altíssimo, justo, bom e sábio” — source: 'created by the Most High, just, good, and wise'; the adjectives describe the man, and without the comma they read as describing the Most High
- Rejected: audit: Scripture references differ (all chapters) — pt-BR has references the audit does not see in the source — the source gives them in its own form, e.g. 'Ps. lxxiii. 12.'; the audit does not parse that form; checked against the source, the books, chapters and verses match
- Rejected: audit: emphasis markers c01 [2], c01 [3], c06 [6], c21 [3] — italics count differs — the source's _is_, _e.g._ and _shall_ are now *…*, and italics were added to retained Latin and Italian (Dominus Virtutum, Terribilis…, Madonna Povertà); this follows the house rule
- Rejected: pt-BR/c03.md [^1] (translator's note) — claim that the Vulgate has pauperculum in Isaiah 66:2 — the claim is correct: the Vulgate reads 'ad pauperculum et contritum spiritu'
- Rejected: pt-BR/c06.md [^2] (translator's note) — identification of the antiphon as Sub tuum praesidium — the quoted words ('despise not our petitions in our necessities… glorious and ever blessed') are the closing words of the Sub tuum praesidium
- Rejected: pt-BR/c19.md [2] — reference to Lucas 12:15 placed before 'Tende piedade de mim' — the source places it there; it is kept as the source has it
- Rejected: pt-BR/c05.md [2] — 'presented them with Blessings' rendered as 'os acolheu com bênçãos' — the rendering stays within the sense of Psalm 20:4 (praevenisti… in benedictionibus); it is a style choice, not a defect

### Round 2 (gemini, full read)
Verdict: 2 meaning-level, 1 minor. Read all 25 chapters, footnotes, book.json, and translation-journal.md clause by clause against en-US; found 1 meaning defect in the Chapter III title ('onde poderiam encontrar' -> 'onde poderia encontrar', plus matching fixes in book.json and the journal).
- `pt-BR/c03.md` [1]: “onde poderiam encontrar” → “onde poderia encontrar” — in Ch. III Francis is still alone (he chooses companions only in Ch. IV), so the source misprint 'Where the Might Find' is for 'Where he Might Find' (Latin: 'ubi posset… invenire'); in Portuguese, plural 'poderiam' wrongly takes 'dois anciãos' as its subject *(meaning)*
- `book.json`: “onde poderiam encontrar” → “onde poderia encontrar” — match corrected Ch. III title ('where he might find' -> 'onde poderia encontrar') *(meaning)*
- `pt-BR/translation-journal.md`: ““where they might find”; traduzido “onde poderiam encontrar”.” → ““where he might find”; traduzido “onde poderia encontrar”.” — update journal note to match the corrected Ch. III title
- Rejected: pt-BR/c07.md [6] — Latin phrases in footnote 1 ('Non sum rudis', 'Nemo autem…') kept in quotation marks without italics — follows the source's quotation-mark presentation in a metalinguistic gloss and is unambiguous
- Rejected: pt-BR/c07.md [7] — 'by this, his first acquisition of property,' rendered as 'por isso mesmo, a sua primeira aquisição de propriedade,' — taking 'a sua primeira aquisição de propriedade' as predicate nominative with apposition ('um pecado contra…') preserves the exact meaning of the note

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c03 [1]-[2], its footnote, book.json and the journal: the corrected Ch. III title is right and consistent across all three files; no defects.
- Rejected: pt-BR/c03.md [1] — singular 'onde poderia encontrar' could leave the subject unclear — Francis is alone until Ch. IV and the Latin has 'ubi posset… invenire', so the implied subject is Francisco; the singular reads naturally and matches the sense
- Rejected: pt-BR/c03.md [2] — audit: Scripture references differ (66:2, 6:7-8) — the source gives them as 'Isa. lxvi. 2.' and '1 Tim. vi. 7, 8.'; the audit does not parse that form, and the books, chapters and verses match
