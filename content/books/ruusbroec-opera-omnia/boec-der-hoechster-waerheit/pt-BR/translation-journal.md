# Diário de tradução — O Livro da Suprema Verdade (pt-BR)

Fonte: en-US/, tradução de C. A. Wynschenk Dom, com introdução e notas de Evelyn Underhill (London: J. M. Dent, 1916), OCR do archive.org.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Ruysbroeck / Ruusbroec | Ruusbroec | nas notas de Underhill também, como no `author` do book.json |
| through means / union through means | por meios / união por meios | |
| without means / unmediated union | sem meios / união imediata | |
| without difference or distinction | sem diferença nem distinção | |
| vacancy / false vacancy / idle vacancy | vacuidade / falsa vacuidade / vacuidade ociosa | neerl. *ledicheit*; ver Decisões |
| onefold / onefold simplicity | uno / simplicidade una | |
| simplification / simplified | simplificação / simplificado | |
| fruition / fruitive | fruição / fruitivo | |
| essence / Essence / superessence / superessential | essência / Essência / superessência / superessencial | maiúscula da fonte |
| wayless | sem modo | neerl. *wiseloos*; nota em c012 |
| introversion / turn inward | introversão / voltar-se para dentro | |
| stirring | moção | |
| weal / health (heavenly) | ventura / saúde (celeste) | uma só palavra no original, *ghesonde*; nota em c006 |
| woe (hellish) | pena (infernal) | |
| contentment (behaghen) | comprazimento | |
| active love / essential love | amor ativo / amor essencial | |
| bare / naked | nu | |
| imageless / Absence of Image | sem imagens / Ausência de Imagem | |
| powers (of the soul) | potências | |
| ghostly | espiritual | |
| heart-felt love | amor cordial | |
| abysmal / fathomless | abissal / insondável | |
| otherness | alteridade | |
| Dark Quiet | Quietude Escura | |
| God-seeing (life, men) | que vê a Deus / que veem a Deus | |
| Godhead | Divindade | como nos irmãos |
| Persons / Unity / Trinity | Pessoas / Unidade / Trindade | |
| Holy Ghost | Espírito Santo | |
| Holy Church | santa Igreja | |
| the chosen / beloved | os eleitos / os amados | |
| St Bernard / St Macarius / Richard of St Victor / Plotinus / Surius | São Bernardo / São Macário / Ricardo de São Vítor / Plotino / Surius | |
| The Adornment of the Spiritual Marriage / The Sparkling Stone | O Ornamento das Bodas Espirituais / A Pedra Cintilante | |
| Gentile woman of Canaan | mulher pagã de Canaã | |

## Decisões

- Tratamento: Ruusbroec dirige-se aos amigos no plural; usa-se *vós*. Cristo ao Pai (c003) em *vós*, conforme a regra de tratamento reverente a Deus; a razão ao homem (c006, “onde está o teu Deus”) em *tu*.
- As citações bíblicas em maiúsculas (versaletes da fonte) mantêm as maiúsculas. Nenhuma referência foi acrescentada: o autor não cita capítulo e versículo.
- O OCR quebra parágrafos no meio de frases (c003 [2]-[5], c008 [2]-[4], c010 [3]-[4], c011 [2]-[4], prologhe [2]-[3]). Mantém-se a mesma divisão, com a frase portuguesa cortada no ponto equivalente. Em c008 [3], o fragmento “Dwelleth in Love…” veio marcado como `##`; a marcação foi mantida, como na fonte.
- Lixo de OCR omitido: “Q” (assinatura tipográfica) no fim de c010 [3]; “(4<S)” em c011 [4] (provável chamada de nota de Underhill); “^” antes de “After” em c006; o cabeçalho “Notes 259” no fim de c013 [13]; o carimbo “St. Michael's College ibrarv • A” no fim de c013 [14]. Erros evidentes do OCR corrigidos sem registro na tradução (“dod”, “Hut”, “(iod”, “f native” = *fruitive*, “tire”/“lire” = *fire*).
- Os espaços antes de “;” e “:” da tipografia inglesa não foram mantidos.
- As notas 1 e 2 de c013 (P. 244 e P. 248) estão juntas no mesmo ponto, como na fonte, embora a nota 1 cite a frase de c011 [4] (“onde as potências da alma estão simplificadas…”). A posição foi espelhada.
- Nas notas de Underhill, as citações em neerlandês médio e os títulos latinos ficam no original, em itálico. “Para a qual não temos expressão exata em inglês” (c013, nota 2) foi mantido por fidelidade.
- Títulos dos capítulos 9 e 10: o en-US do toc está vazio; o pt-BR traduz os subtítulos que o próprio texto inglês dá nesses capítulos.
- Versos de c013 [5]-[10]: traduzidos com rima parcial, linha por linha, sem acrescentar imagens.
- Notas do tradutor: c004 [^1] (*ledicheit*, “vacuidade”, e o Livre Espírito); c006 [^1] (*ghesonde*, “ventura”/“saúde”); c012 [^1] (*wiseloos*, “sem modo”).

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of the prologue and chapters 1-14 with notes, journal and book.json: a misrendered 'make it a part of' in c004 (meaning) and a wrong crase in c011 (minor); everything else is faithful.
- `pt-BR/c004.md` [2]: “pois fazem parte da mais alta santidade que o homem ceda” → “pois consideram parte da mais alta santidade que o homem ceda” — source: 'they make it a part of the highest holiness that a man should yield'; 'fazem parte da' says the heretics themselves are part of the highest holiness *(meaning)*
- `pt-BR/c011.md` [4]: “pelo nosso amor que regressa à casa” → “pelo nosso amor que regressa a casa” — 'casa' meaning one's own home takes no article, so no crase
- Rejected: pt-BR/c010.md [3] — 'procedência das diferentes Pessoas' instead of 'processão' — 'procedência' also means the act of proceeding and is attested in theological usage; a defensible choice
- Rejected: pt-BR/c008.md [4], c011.md [4] — audit: parentheses differ — the source parentheses are OCR noise ('(iod' = God; '(4<S)'), rightly dropped as the journal records
- Rejected: pt-BR/c008.md [5], c013.md [12]-[14] — audit: emphasis markers differ — italics added to the Latin titles and Middle Dutch quotations, as the journal states
- Rejected: pt-BR/c009.md [3] — 'a liberdade de imagens' for 'freedom from images' — in context, a list of graces of union, it reads as freedom from images; acceptable

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral do prólogo e dos capítulos 1–14, com notas, auditoria, diário e book.json; encontrados dois defeitos de sentido.
- `pt-BR/c010.md` [3]: “todas as criaturas estão nela, além de si mesmas, um só Ser e uma só Vida com Deus” → “todas as criaturas são, nela e além de si mesmas, um só Ser e uma só Vida com Deus” — O predicado de 'are' é 'one Being and one Life'; 'estão' deixa sem ligação gramatical a afirmação de unidade com Deus. *(meaning)*
- `pt-BR/c012.md` [2]: “Ele em nós e nós nele e o seu Pai celeste” → “Ele em nós e nós nele e no seu Pai celeste” — Em 'we in Him and His heavenly Father', a preposição 'in' rege ambos os complementos; a tradução transforma o Pai em outro sujeito. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c010 [2]-[4] and c012 [1]-[2] with the c012 note: both previous fixes are correct and nothing new was found.
- Rejected: pt-BR/c010.md [3] — Change check: 'todas as criaturas são, nela e além de si mesmas, um só Ser e uma só Vida com Deus' — It matches 'all creatures are therein, beyond themselves, one Being and one Life with God'. 'Nela' refers back to 'Unidade', and the sentence reads cleanly.
- Rejected: pt-BR/c012.md [2] — Change check: 'Ele em nós e nós nele e no seu Pai celeste fôssemos um' — It follows the source's construction, with 'in' governing both 'Him' and 'His heavenly Father'. Concord with 'fôssemos' is intact.
- Rejected: pt-BR/c010.md [3] — 'possuído por Ele essencial e fruitivamente na unidade, com amor essencial': the comma splits 'in unity with essential love' — Defensible reading. The sense of possession in unity, through essential love, is kept.
