# Diário de tradução — Misticismo (pt-BR)

Fonte: en-US/, *Mysticism* (London: Catholic Truth Society, 1907), OCR do Internet Archive (Mysticism1907).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Mysticism / Mystic(s) | Misticismo / Místico(s) | maiúscula mantida como no original |
| Immanence-Mystics / Transcendence-Mystics | Místicos da Imanência / Místicos da Transcendência | |
| immanence / transcendence | imanência / transcendência | maiúscula só onde o autor a usa |
| dogmatic theologian / schoolman | teólogo dogmático / escolástico | |
| the devout / man of prayer | os devotos / homem de oração | |
| Art of Divine Intuition / Divine Union | Arte da Intuição Divina / da União Divina | |
| purgation, illumination, union | purgação, iluminação, união | |
| Materialism / Pantheism / Gnosticism | Materialismo / Panteísmo / Gnosticismo | maiúscula do autor |
| undenominationalists | partidários de uma religião sem credo | |
| Christian Science / Christian scientists | Ciência Cristã / cientistas cristãos | ver nota |
| New Theology / new theologians | Nova Teologia / novos teólogos | ver nota |
| prayer of quiet | oração de quietude | |
| Sacrament of the Altar / Sacred Host / Blessed Sacrament | Sacramento do Altar / Sagrada Hóstia / Santíssimo Sacramento | |
| the Word was made flesh | o Verbo se fez carne | |
| God is a Spirit | Deus é um Espírito | redação do autor |
| House of Bread | Casa do Pão | Belém; ver nota |
| the divine (clergyman) | o eclesiástico | |
| Eleusinian mysteries | mistérios de Elêusis | |
| St Teresa / St John of the Cross / St Francis of Sales | Santa Teresa / São João da Cruz / São Francisco de Sales | |
| Mother Julian of Norwich | Madre Juliana de Norwich | |
| Von Eckhartshausen | Von Eckartshausen | grafia corrigida; ver nota |
| Molinos / Madame Guyon / Quietists | Molinos / Madame Guyon / quietistas | |
| St Thomas Aquinas | Santo Tomás de Aquino | |
| Ascent of Mount Carmel / The Spiritual Guide / A Method of Prayer | *Subida do Monte Carmelo* / *O Guia Espiritual* / *Método de oração* | |
| Summa Theologica / contra Gentes | *Suma Teológica* / *Suma contra os Gentios* | |
| Rosicrucians | rosa-cruzes | |
| Sir Oliver Lodge | Sir Oliver Lodge | |
| Nicholas of Basle | Nicolau de Basileia | |

## Decisões

- A fonte é OCR não limpo: carimbos “Digitized by”, “Google” e a assinatura “B” formam parágrafos próprios. Mantidos sem tradução, como na fonte, para preservar o alinhamento dos parágrafos; devem sair junto com a limpeza da fonte. Cabeços (“PREFACE”, “MYSTICISM”) e carimbos colados a parágrafos de texto foram omitidos.
- As glosas marginais da edição (p. ex. “Purgation, Illumination and Union”, “The Field”, “St Teresa”) aparecem embaralhadas no meio das frases pelo OCR; foram omitidas. A única que forma parágrafo sozinha ([39] “Christianity”) foi traduzida (“Cristianismo”).
- Frases cortadas por quebra de página continuam cortadas no mesmo ponto, um fragmento por parágrafo da fonte.
- Em [73]–[80] o OCR intercala o corpo do texto e a nota 1 através das páginas. A tradução segue a ordem da fonte, fragmento por fragmento; reordenar quando a fonte for limpa.
- Notas do autor: a fonte não usa `[^N]`, só algarismos soltos; vertidos como sobrescritos (¹, ²) no mesmo lugar, para não confundir “1 John xiv. 9” com a Primeira Epístola de João.
- Notas do tradutor numeradas a partir de [^3]: daimónion de Sócrates ([46]); eco da *Imitação de Cristo* I, 1 ([58]); verso de Browning, *Andrea del Sarto* ([76], citado de novo em [83]); Ciência Cristã ([83]); Karl von Eckartshausen ([99]); verso da *Noite escura* ([111]); Nova Teologia de R. J. Campbell ([126]); Belém = “casa do pão” ([142]).
- “a man’s reach always exceeds his grasp” → “sempre estende a mão mais longe do que consegue agarrar”, igual nas duas ocorrências.
- Referência tomista “III. i. i” expandida para “III, q. 1, a. 1” (questão sobre a conveniência da Encarnação, o ponto citado).
- Fecho irônico “As it was in the beginning…” vertido pela doxologia usual: “Como era no princípio, agora e sempre.”
- Plateia da conferência: “Or consider” → “Ou considerem”.
- Bibliografia final ([161]–[171]): os títulos ficam em inglês, em itálico, por serem edições inglesas concretas; traduzidos só os nomes de santos e lugares e as conexões (“ed. por”, “Série”). Corrigidos os erros de OCR evidentes (“bobks”, “Bsychplogy”, “fohn”, “CarmeL”, “fuliana”), unificado “Henry Joly” em “Henri Joly” e grafado “Von Eckartshausen” como no resto do livro. Os títulos partidos entre parágrafos continuam partidos, com o itálico aberto num fragmento e fechado no seguinte.
- “at anyrate” → “ao menos ela” em [151] e “de todo modo” em [153], conforme o sentido de cada passagem.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Full read of chapter-01 (171 paragraphs, 8 translator notes, journal, book.json): faithful and complete; two minor capitalization fixes.
- `pt-BR/chapter-01.md` [93]: “parecem ter sido os místicos de Elêusis” → “parecem ter sido os Místicos de Elêusis” — source capitalizes 'Eleusinian Mystics'; the Key Terms table keeps the author's capital for Místico(s)
- `pt-BR/chapter-01.md` [153]: “aproximando-se do Cristianismo pelo lado” → “aproximando-se do cristianismo pelo lado” — 'cristianismo' is lowercase everywhere else in the running text of the file ([36], [40], [53], [63], [88], [129]); internal consistency
- Rejected: pt-BR/chapter-01.md [82] — length outlier, 61% of source — the source paragraph is padded with OCR marginal glosses ('A wrong view of transcendence leads to forms of Gnosticism'), which the journal omits by rule; the body text is complete
- Rejected: pt-BR/chapter-01.md [139] — Scripture references differ — '1 John xiv. 9' and 'Coloss. i. 15-17' are rendered as João 14:9 and Colossenses 1:15-17 with superscript markers, as the journal decides
- Rejected: pt-BR/chapter-01.md [123]-[124] — unbalanced quotes — the quotation 'Ciência Cristã' is split across two paragraphs by the source's page break; the quotes balance across the pair
- Rejected: pt-BR/chapter-01.md [171] — English left in pt-BR — the bibliography keeps the titles of the English editions in italics, as the journal decides
- Rejected: pt-BR/chapter-01.md [143] — antecedent of 'in whose image and likeness' — the coordinated relative 'e a cuja' attaches to 'o pequenino', which is the source's sense
- Rejected: pt-BR/chapter-01.md [109] — 'statues' rendered 'imagens' — 'imagens' is the usual pt-BR term for devotional statues

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos 171 parágrafos, das oito notas do tradutor, do diário e de book.json; encontrado um defeito de sentido.
- `pt-BR/chapter-01.md` [149]: “não parece haver nenhuma prova para as “revelações” individuais.” → “não parece haver nenhum critério para pôr à prova as “revelações” individuais.” — “Test” significa aqui um critério de verificação das revelações, não uma prova que as sustente. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of chapter-01 [148]-[150] and its translator's notes: the round-2 fix to [149] is correct; no new defects.
- Rejected: pt-BR/chapter-01.md [149] — round-2 change 'nenhum critério para pôr à prova as “revelações” individuais' — matches the source's 'any test of individual revelations'; grammar and quotes are balanced; neighbours unaffected
- Rejected: pt-BR/chapter-01.md [^3]–[^10] — translator's notes checked as claims of fact — Socrates' daimonion, Imitation I.1, Browning's Andrea del Sarto, Eddy's Christian Science, Eckartshausen (1752–1803) and The Cloud upon the Sanctuary, the Noche oscura verse, R. J. Campbell's The New Theology (1907), and Bethlehem as 'house of bread' are all accurate
