# Diário de tradução — Cartas (trechos, Stanbrook) (pt-BR)

Fonte: en-US/, The Praise of Glory, tradução das Beneditinas de Stanbrook, 1913/1914, apêndice “Letters” (texto OCR, archive.org).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| St. Elisabeth / Elizabeth (a autora) | Santa Elisabete / Elisabete | como em `book.json` e nas obras irmãs |
| St. Elizabeth (of Hungary) | Santa Isabel | forma consagrada; nota do tradutor em g3 |
| the good God | o bom Deus | galicismo devocional corrente nas traduções da autora |
| Divine Master / Master | divino Mestre / Mestre | |
| Bridegroom / Divine Spouse | Esposo / divino Esposo | |
| brides | esposas | |
| abide / dwell | permanecer / habitar | como nas obras irmãs |
| exceeding love / exceeding charity | excessivo amor / excessiva caridade | Efésios 2:4 na redação da fonte |
| Praise of His glory | Louvor da sua glória | distinção da obra irmã mantida |
| Trysting-place | ponto de encontro | |
| good pleasure | beneplácito | |
| self-surrender / submission | abandono / submissão | |
| recollection | recolhimento | |
| Reverend Mother / our holy Mother St. Teresa | Reverenda Madre / nossa santa Madre Teresa | |
| our Father St. John of the Cross | nosso Pai São João da Cruz | |
| St. Elias | Santo Elias | |
| Canon A. | cônego A. | |
| Madame *** / dear Madame | Senhora *** / cara Senhora | |
| Maundy Thursday / Matins / recreation | Quinta-feira Santa / Matinas / recreio | |
| Forty Hours | Quarenta Horas | |
| grille | grade | |
| Thebaid | Tebaida | nota do tradutor |
| “Spiritual Canticle” | *Cântico espiritual* | “stanza” → “estrofe” |
| St. Catharine of Siena / St. Francis Xavier | Santa Catarina de Sena / São Francisco Xavier | |

## Decisões

- Tratamento: *tu* para a amiga (g1) e para a aspirante ao Carmelo (g4); *o senhor* para o cônego A. e *a senhora* para a Senhora *** e os fragmentos (g5), por ser o uso natural em português de uma jovem religiosa para um sacerdote e uma senhora; *vós* a Deus nas citações (“Aquele que amais”, “Eu vos glorifiquei”).
- Limpeza do OCR sem perda de texto: suprimidos ruídos (“♦”, barras, “I”/“J” soltos, colchetes partidos em g3 [21] e [23], “T”, “^” e “0” antes das datas, o cabeçalho de página “LETTERS 281” em g3 [42], aspas sobrantes no fim de g3 [36]). Em g3 [23] o trecho entre colchetes com aspas de fechamento foi dado como citação.
- Chamadas de nota avulsas do OCR (*, f, J, §, |, #, £, t) que não são marcadores `[^N]` foram suprimidas no texto; as referências correspondentes já constam nas definições de nota, que as reúnem.
- As definições de nota seguem a fonte mesmo onde o OCR as deslocou: em g2, `[^4]` contém a data “Fevereiro de 1905” (que é a data da carta 5) e `[^5]` a referência de Efésios 1:7-8; em g3, `[^6]` reúne as referências da carta 6 de g2 (1 Coríntios 2:11; 1 João 2:20; 1 Coríntios 2:10), e `[^11]` (Lucas 7:47) pertence à citação sobre Madalena. Corrigir primeiro o texto em inglês; o g3 [22] é um rodapé de página que o OCR inseriu no corpo e foi mantido como parágrafo.
- g1 [12]-[13] (“Carta 3.” / “Abril de 1902.”) mantidos como texto simples, como na fonte, embora a seguir haja outro “## Carta 3”.
- Notas do tradutor: [^20] “Guite” (g2, carta 3); [^21] Tebaida (g3, carta 1); [^22] Santa Isabel da Hungria e a identidade do nome com o da autora (g3, carta 5); [^23] Moisés no monte, Êxodo 17 (g5).
- Em g5 [10], “those two” traduzido por “aqueles dois”, entre aspas como na fonte; destinatária mantida no singular.

## Review log

### Round 1 (claude, full read)
Verdict: 2 meaning-level, 1 minor. Full read of g1-g5, book.json and the journal: fixed an ambiguous subject in g3 [7], a Key Terms drift in g3 [20], and a dropped sentence in the book.json description.
- `pt-BR/g3.md` [7]: “Parece-me estar numa pequena Tebaida.[^21]” → “Parece-me que a senhora está numa pequena Tebaida.[^21]” — source: 'You seem to me in a little Thebaid'; 'Parece-me estar' reads as if the writer were the one in the Thebaid *(meaning)*
- `pt-BR/g3.md` [20]: “e do abandono à sua vontade” → “e da submissão à sua vontade” — source 'submission to His will'; Key Terms gives submission → submissão, and abandono is reserved for self-surrender
- `book.json`: “a quem desejava ser carmelita e fragmentos. Uma seleção.” → “a quem desejava ser carmelita e fragmentos. Uma seleção; os grupos diferem em parte do apêndice francês.” — en-US description says 'the groups differ in places from the French appendix'; the pt-BR description drops that sentence *(meaning)*
- Rejected: pt-BR/g2.md [25] — The OCR note calls (*, f, J) were dropped, so the three quotations show no reference in g2 — the journal records that these references stand in the definition of g3 [^6], following the source's OCR displacement; nothing is lost
- Rejected: pt-BR/g3.md [41]-[42] — unbalanced quotation marks — the St. Francis Xavier quotation runs across the paragraph break, as it does in the source
- Rejected: pt-BR/g3.md [^22] — translator's note on St. Elizabeth of Hungary — she is the patroness of the Franciscan Third Order, and the remark that her name is the same as the author's in French is accurate
- Rejected: pt-BR/g5.md [^23] — Exodus reference in the translator's note — Exodus 17:8-13 is the passage of Moses praying on the hill during the battle with Amalek; the note is correct

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 2 minor. Leitura integral de g1–g5, notas, book.json, diário e auditoria: um defeito de sentido e dois de concordância.
- `pt-BR/g2.md` [20]: “saldar a sua pesada dívida de gratidão” → “saldar a minha pesada dívida de gratidão” — A fonte diz que a própria autora salda sua dívida de gratidão; no português, «sua» remete ao cônego. *(meaning)*
- `pt-BR/g4.md` [6]: “esperança está tão perto” → “esperança estão tão perto” — O sujeito composto «todo o teu bem e toda a tua esperança» exige concordância no plural.
- `pt-BR/g4.md` [6]: “que está dentro de ti” → “que estão dentro de ti” — A segunda oração mantém o mesmo sujeito composto e também exige o plural.
- Rejected: Auditoria mecânica: referências bíblicas — Referências presentes apenas no português. — São as mesmas referências da fonte, com nomes portugueses, capítulos em algarismos arábicos e separação por dois-pontos.
- Rejected: pt-BR/g3.md [40]-[41]; pt-BR/g4.md [3], [6] — Parênteses da fonte ausentes na tradução. — São aberturas isoladas do OCR; em g4 [6], o sinal representa a abertura da citação interna, preservada por aspas no português.
- Rejected: Auditoria mecânica: ênfase — Diferenças nas contagens de marcadores. — Os asteriscos avulsos da fonte são chamadas de nota, conforme registrado no diário; em g4 [9], o itálico marca corretamente o título da obra.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of g2 [19]-[21] and g4 [5]-[7]: the three previous fixes (debt of gratitude, plural concord in the quotation) are correct and introduced no defects.
- Rejected: pt-BR/g2.md [20] — «a minha pesada dívida» shifts to first person in a sentence that speaks of the writer in the third person («sua filha», «ela») — The paragraph already moves between third person and first person («a minha vida se passa»). «minha» names the right debtor without ambiguity, where «sua» could be read as the canon's debt.
- Rejected: pt-BR/g4.md [6] — singular «sem ele» after the subject «todo o teu bem e toda a tua esperança» was made plural — The source also has the singular «without it» after its compound subject. The pronoun follows the source and refers back to «bem»; it is not a concord error.
