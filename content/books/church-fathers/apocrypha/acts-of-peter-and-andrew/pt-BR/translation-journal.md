# Diário de tradução — Atos de Pedro e André (pt-BR)

Fonte: en-US/, tradução de Alexander Walker, Ante-Nicene Fathers, vol. 8 (1886), revista para o New Advent por Kevin Knight.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Acts of Peter and Andrew | Atos de Pedro e André | Título do livro e do capítulo. |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| Peter / Andrew / Matthew / Matthias | Pedro / André / Mateus / Matias | A fonte alterna Mateus e Matias; mantida a alternância. |
| Alexander / Rufus / Philip | Alexandre / Rufo / Filipe | |
| Onesiphorus | Onesíforo | |
| Pontius Pilate | Pôncio Pilatos | Conforme Morte de Pilatos. |
| Lord Jesus Christ / Saviour | Senhor Jesus Cristo / Salvador | |
| man-eaters | antropófagos | Ver nota do tradutor 1. |
| city of the barbarians | cidade dos bárbaros | |
| bishop of the whole of my Church | bispo de toda a minha Igreja | |
| co-heirs | coerdeiros | |
| sorcerer | feiticeiro | |
| polluted woman | mulher impura | |
| seal in Christ | selo em Cristo | Batismo. |
| powers | poderes | Força de operar milagres. |
| Bodleian manuscript | manuscrito bodleiano | |

## Decisões

- O parágrafo 2 (`k27--`) é um marcador da fonte, sem texto a traduzir; mantido tal como está para conservar a contagem de parágrafos.
- Tratamento: *tu* entre os apóstolos e com Onesíforo e o velho no singular; *vós* no plural e na oração de Pedro a Deus.
- Citações bíblicas sem referência na fonte (o “camelo pelo buraco da agulha”, *Mas tende ânimo; eu vos darei descanso*) ficam sem referência, traduzidas da redação da fonte.
- “we shall took after” no parágrafo 6 é erro tipográfico da fonte por “look after”; traduzido como “cuidaremos”.
- No parágrafo 9 a fonte diz “camel coming… her” e depois “camel”; mantido “uma camela” na primeira menção e “camelo” no restante, como na fonte.
- O fim truncado “In the n . . . The manuscript abruptly ends here” é traduzido como “Em n . . .” seguido da observação editorial em português.
- Nota do tradutor 1 (parágrafo 4): a cidade dos antropófagos remete aos Atos de André e Matias.
- Nota do tradutor 2 (parágrafo 6): a fala da mulher começa sem introdução; assinalada a provável lacuna no texto transmitido. “Livrada” no feminino por ser fala da mulher.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Full read of ch001 (9 paragraphs), the footnotes, the journal and book.json; the only fix is the missing quotation marks around the woman's speech in [6].
- `pt-BR/ch001.md` [6]: “brota e vem à luz.” Saiam, pois,” → “brota e vem à luz.” “Saiam, pois,” — After André's words, the source continues with direct speech that the translator's note 2 attributes to the woman. Left unquoted, it reads as narration, unlike every other speech in the file.
- `pt-BR/ch001.md` [6]: “livrada desta angústia.[^2]” → “livrada desta angústia.”[^2]” — Closes the quotation opened at the start of the woman's speech.
- Rejected: pt-BR/ch001.md [9] — Audit flag: space before punctuation in “Em n . . .” — The spaced ellipsis reproduces the source's truncation marker; it is not a typo.
- Rejected: pt-BR/ch001.md [9] — “Tragam a agulha e o camelo” uses the third person while the disciples are addressed as vós — It renders the impersonal “Let … be brought”; defensible.
- Rejected: pt-BR/ch001.md [9] — “não temais” for “tremble not” — Close enough in sense; a style choice.
- Rejected: pt-BR/ch001.md [6], [9] — Lowercase “ele”/“nele” for the source's reverential “He”/“Him” — Capitalization is not normalized, and the file is internally consistent in lowercase.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Lidos os nove parágrafos integralmente, as duas notas, o diário, a auditoria e book.json; encontrado um defeito de sentido.
- `pt-BR/ch001.md` [9]: “Tenho terras de trigo, vinhas e campos” → “Tenho terras de cultivo de cereais, vinhas e campos” — A fonte diz “grain lands”, sem especificar trigo; a tradução restringe indevidamente o cultivo. *(meaning)*
- Rejected: pt-BR/ch001.md [9] — Alternância entre “camela” e “camelo” para o mesmo animal. — “Camela” corresponde ao pronome “her”; o uso posterior de “camelo” como nome genérico do animal não afirma que seja macho.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [8]-[9]: the round-2 change is correct and both paragraphs are clean; no fixes.
- Rejected: pt-BR/ch001.md [9] — Previous round's change “terras de cultivo de cereais” for “grain lands” — Faithful to the source and grammatical in its sentence; nothing nearby was broken.
- Rejected: pt-BR/ch001.md [9] — Audit flag: space before punctuation in “Em n . . .” — Already rejected in round 1: the spaced ellipsis reproduces the source's marker for the manuscript breaking off.
