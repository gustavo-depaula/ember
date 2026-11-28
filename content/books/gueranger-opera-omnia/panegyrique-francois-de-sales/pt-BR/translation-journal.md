# Diário de tradução — Panegírico de São Francisco de Sales (pt-BR)

Fonte: fr-FR/, *Panégyrique de saint François de Sales*, 1832 (transcrição HTML de domgueranger.net).
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| François de Sales | Francisco de Sales | |
| panégyrique | panegírico | |
| la Visitation / Ordre de la Visitation | a Visitação / Ordem da Visitação | |
| mes très chères sœurs | minhas caríssimas irmãs | tratamento por *vós* |
| patriarche | patriarca | |
| 1er point / 2ème point | 1º ponto / 2º ponto | |
| chandelier | candelabro | |
| piété / dévots | piedade / devotos | |
| Vie dévote | *Vida devota* | título abreviado como na fonte |
| réprouvé | réprobo | |
| ministres (protestants) | ministros | |
| réformés | reformados | |
| sacre | sagração | |
| Genève / Thonon / Chablais / Allinges / Gex | Genebra / Thonon / Chablais / Allinges / Gex | |
| Savoie / duc de Savoie | Saboia / duque de Saboia | |
| Théodore de Bèze | Teodoro de Beza | |
| Bellarmin / Baronius | Belarmino / Barônio | |
| Pie V / Clément VIII / Paul V / Alexandre VII / Grégoire VII | Pio V / Clemente VIII / Paulo V / Alexandre VII / Gregório VII | |
| Henri IV / Jacques 1er / Charles Emmanuel 1er | Henrique IV / Jaime I / Carlos Emanuel I | |
| Fidèle de Sigmaringen / Gorkum | Fidélis de Sigmaringa / Gorcum | |
| Dunstan / Becket | Dunstano / Becket | |
| Grégoire le thaumaturge | Gregório Taumaturgo | |
| Notre Dame des Grès | Notre-Dame des Grès | nome do santuário mantido |
| Sacré Cœur | Sagrado Coração | |
| Si / Ct / Lam / Ac / He | Eclesiástico / Cântico dos Cânticos / Lamentações / Atos / Hebreus | nomes por extenso, `capítulo:versículo` |

## Decisões

- O sermão é um esboço em notas: frases nominais e elípticas mantidas como tais, sem completar o pensamento do pregador (ex.: ¶58 “que as estrelas e as areias”).
- Endereçamento: *vós* para Maria, para Pio V, para as irmãs e para o santo; *tu* nas citações bíblicas e na palavra de Clemente VIII (“Bebe, meu filho”).
- Latim mantido em itálico. A transcrição deixa o marcador de nota dentro do itálico com espaço antes do asterisco de fechamento (`[^1] *`); o itálico foi fechado antes do marcador para a marcação funcionar. Corrigidas junções da transcrição: *Siconsistant* → *Si consistant*, *Fuitmaximus* → *Fuit maximus*, *adperfectionem* → *ad perfectionem*; em ¶4 e ¶10 os itálicos que cobriam várias expressões foram separados por expressão.
- ¶65: as aspas da fonte abrem em “Rien” e fecham no fim; em pt-BR o inciso “disse ele” ficou fora das aspas.
- ¶31: “72 200” → “72.200” (separador de milhar brasileiro).
- Referências erradas das notas espelhadas, não corrigidas: nota 3 (Lucas 24:19 não traz *potestatem habens*), nota 6 (Eclesiástico 31:11), nota 15 (Lucas 12:49 para o candelabro), nota 17 (Salmo 26:5), nota 27 (Hebreus 4:5, de fato 4:15).
- Notas do tradutor: 49 (São Dunstano, ausente da nota 24 da fonte); 50 (anedota de São Gregório Taumaturgo, chave da comparação com os 100 protestantes); 51 (Notre-Dame des Grès e a crise de desespero em Paris); 52 (São João e a ave, anedota da *Introdução à Vida Devota*, onde é uma perdiz); 53 (Santa Joana Francisca de Chantal, a “alma” de ¶55). Cada uma vem logo após o parágrafo que serve.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Full read of the 67 paragraphs, the footnotes, the journal and book.json; fixed 'abade' for 'abbé' in book.json, an unsupported detail in translator's note 50, and a gender slip in the journal.
- `book.json`: “Sermão pregado pelo abade Guéranger” → “Sermão pregado pelo padre Guéranger” — fr 'l'abbé Guéranger' is the title of a secular priest; in 1832, before the restoration of Solesmes, he was not an abbot, so 'abade' is a false friend *(meaning)*
- `pt-BR/panegyrique.md` [35]: “Guéranger aplica a comparação aos 100 protestantes que Francisco teria deixado no Chablais.” → “Guéranger aplica a comparação aos 100 protestantes que Francisco teria deixado.” — translator's note: the sermon puts the 100 protestants in his diocese (¶35), not in the Chablais; cut back to what the text supports
- `pt-BR/translation-journal.md`: “em pt-BR a inciso “disse ele”” → “em pt-BR o inciso “disse ele”” — 'inciso' is masculine
- Rejected: pt-BR/translation-journal.md (Termos) — audit: header row 'Francês | Português' not found in the text — these are the table's column headers, not a term
- Rejected: pt-BR/panegyrique.md [4] [10] [24] [54] [62] — emphasis marker count differs from source — italics were split per Latin phrase and closed before the note marker, as recorded in the journal; all Latin is still italic
- Rejected: pt-BR/panegyrique.md [48] — 'a pomba' vs the partridge in the translator's note — the source says 'colombe'; the note correctly says that in the Introduction the bird is a partridge (from Cassian)
- Rejected: pt-BR/panegyrique.md [59] — 'apprend' rendered as 'ensina' — here 'apprendre à' means 'to teach'; the rendering is correct

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 4 minor. Leitura integral dos 115 parágrafos, cinco notas do tradutor, journal e book.json; quatro falhas menores de itálico, sem defeitos de sentido.
- `pt-BR/panegyrique.md` [74]: “Breviarium Romanum, Bolonha” → “*Breviarium Romanum*, Bolonha” — Título latino mantido sem o itálico exigido para o latim.
- `pt-BR/panegyrique.md` [93]: “Sobre a controvérsia De Auxiliis.” → “Sobre a controvérsia *De Auxiliis*.” — Expressão latina mantida sem o itálico exigido.
- `pt-BR/panegyrique.md` [99]: “Breviarium Romanum, Bolonha” → “*Breviarium Romanum*, Bolonha” — Título latino mantido sem o itálico exigido para o latim.
- `pt-BR/panegyrique.md` [112]: ““Iustitiam et veritatem non abscondi in corde meo, veritatem tuam et salutare tuum dixi”” → ““*Iustitiam et veritatem non abscondi in corde meo, veritatem tuam et salutare tuum dixi*”” — Citação latina mantida sem o itálico exigido.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of the four italic fixes in notes 7, 26, 32 and 45, their neighbouring notes and translator's notes 49–53: all fixes correct, no new defects.
- Rejected: pt-BR/panegyrique.md [94] — Hebreus 4:5 cites the wrong verse (the quoted text is Heb 4:15) — The source itself reads 'He 4,5' and the translation follows it. The source is not corrected for the edition's own errors.
- Rejected: pt-BR/translation-journal.md (Termos) — audit: 'francês' ×3 in source, 'português' ×0 in pt-BR — These are the table's column headers, not a term. Round 1 already rejected this flag.
- Rejected: pt-BR/panegyrique.md [74] [93] [99] [112] — emphasis marker count differs from source — This is the result of the intended fixes: Latin titles and quotations set in italics, as the house rules require.
