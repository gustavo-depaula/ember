# Diário de tradução — Evangelho de Nicodemos (pt-BR)

Fonte: en-US/, tradução de Alexander Walker em Ante-Nicene Fathers, vol. 8 (Buffalo, NY: Christian Literature Publishing Co., 1886), revista e editada para New Advent por Kevin Knight.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Gospel of Nicodemus | Evangelho de Nicodemos | Título do livro e do capítulo. |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| Acts of Pilate | Atos de Pilatos | Título tradicional da Parte I. |
| Christ's Descent Into Hell | Descida de Cristo aos Infernos | Título tradicional em português da Parte II. |
| Part I / Part II | Parte I / Parte II | |
| First / Second Greek Form | Primeira / Segunda Forma Grega | |
| Latin Form / First / Second Latin Form | Forma Latina / Primeira / Segunda Forma Latina | |
| Nicodemus / Joseph of Arimathæa | Nicodemos / José de Arimateia | Conforme Narrativa de José de Arimateia. “Joseph of Arimathæa” não ocorre no trecho atual; fica para o caso de o texto do corpo ser acrescentado. |
| Pilate / Annas / Caiaphas | Pilatos / Anás / Caifás | Conforme Narrativa de José de Arimateia. Só “Pilate” ocorre no trecho atual (em “Atos de Pilatos”); “Annas” e “Caiaphas” ficam para o caso de o texto do corpo ser acrescentado. |
| Hades / devil | Hades / diabo | Conforme os livros irmãos, se o texto do corpo for acrescentado. |

## Decisões

- “Hell” no título da Parte II foi vertido por “Infernos”, forma tradicional em português para o título do apócrifo e para o artigo do Credo (“desceu aos infernos”), que designa a mansão dos mortos, não o lugar da condenação.
- O parágrafo 3, uma lista de seis linhas em negrito, foi mantido como um único parágrafo com as mesmas quebras de linha da fonte.
- Nenhuma nota do tradutor: o trecho contém apenas título, subtítulo e sumário.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Read all 3 paragraphs, book.json and the journal. The translation is faithful and complete; the only fixes correct two journal rows that list names not in the text.
- `pt-BR/translation-journal.md`: “| Nicodemus / Joseph of Arimathæa | Nicodemos / José de Arimateia | Conforme Narrativa de José de Arimateia. |” → “| Nicodemus / Joseph of Arimathæa | Nicodemos / José de Arimateia | Conforme Narrativa de José de Arimateia. “Joseph of Arimathæa” não ocorre no trecho atual; fica para o caso de o texto do corpo ser acrescentado. |” — the table lists Joseph of Arimathæa, but that name does not occur in the text
- `pt-BR/translation-journal.md`: “| Pilate / Annas / Caiaphas | Pilatos / Anás / Caifás | Conforme Narrativa de José de Arimateia. |” → “| Pilate / Annas / Caiaphas | Pilatos / Anás / Caifás | Conforme Narrativa de José de Arimateia. Só “Pilate” ocorre no trecho atual (em “Atos de Pilatos”); “Annas” e “Caiaphas” ficam para o caso de o texto do corpo ser acrescentado. |” — Annas and Caiaphas do not occur in the text; only Pilate occurs, in paragraph 2
- Rejected: pt-BR/ch001.md [2] — “Infernos” for “Hell” — This is the traditional Portuguese title of the apocryphon and matches the Creed. The journal states and justifies the choice.
- Rejected: pt-BR/ch001.md [2] — Curly quotation marks where the source has straight ones — The house rules say not to normalize quotation-mark style, and the file is internally consistent.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos 3 parágrafos, do book.json e do diário de tradução; nenhum defeito encontrado.
