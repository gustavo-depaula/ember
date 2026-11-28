# Diário de tradução — Cautelas, Conselhos a um religioso e Censura (pt-BR)

Fonte: es-ES/ — Obras de San Juan de la Cruz, ed. P. Silverio de Santa Teresa, C.D., t. IV (Burgos: El Monte Carmelo, 1931).
Destino: pt-BR.

## Termos

| Espanhol | Português | Notas |
|---|---|---|
| cautela(s) | cautela(s) | Também as “cautelas” (ardis) do demônio; nota do tradutor em cautelas, n. 10. |
| mundo, demonio y carne | mundo, demônio e carne | Os três inimigos da alma. |
| recogimiento | recolhimento | Como na *Subida*. |
| desnudez (espiritual) | desnudez | Como na *Subida*. |
| desasidamente / desasirse | desapegadamente / desapegar-se | Como na *Subida*. |
| apetito | apetite | Termo técnico do Santo. |
| propiedad | propriedade | Apego possessivo, como na *Subida*. |
| golosina | gulodice | Como na *Noite*. |
| gusto / sabor / desabrido | gosto / sabor / desabrido | |
| labrar / oficiales | lavrar / oficiais | Imagem do artífice que lavra, pinta e doura a imagem. |
| prelado / Prelado | prelado / Prelado | Maiúscula só onde a fonte a tem. |
| obediencia(s) | obediência(s) | |
| Religión (orden) / religión | Religião / religião | Maiúscula conforme a fonte. |
| condición | condição | No sentido de índole, temperamento. |
| su Santa Caridad / Su Caridad | Vossa Santa Caridade / Vossa Caridade | Tratamento do destinatário dos *Conselhos*. |
| resignación, mortificación, ejercicios de virtudes, soledad | resignação, mortificação, exercícios de virtudes, solidão | Os quatro avisos. |
| documentos | ensinamentos | Sentido antigo de “instruções”. |
| el Sabio | o Sábio | |
| aprovechar / aprovechamiento | aproveitar / aproveitamento | Como na *Noite*. |
| Lot / Santiago | Ló / São Tiago | |
| P. Jerónimo / P. Doria / fray Nicolás de Jesús María | P. Jerônimo / P. Doria / frei Nicolau de Jesus Maria | |
| Ms. 7.741, 12.398, 6.296; Códice de Bujalance | siglas mantidas | |

## Decisões

- Os números de parágrafo de Silverio (“1.”, “2.” …) passam a negrito inerte (**1.**).
- Variantes dos manuscritos nas notas de Silverio são traduzidas, para que o leitor veja a diferença em relação ao texto; quando a leitura é obscura (provável erro de OCR, “de este perrero”, n. 7 das Cautelas), fica em espanhol e em itálico. A variante “aligeras” (n. 20) → “aligeiras”, que conserva o jogo com “alegras”.
- Erros evidentes de OCR corrigidos na tradução: “Teñios” (Tenlos), “qua” (que), “Ms. 1 2.398”, “infructuosm”, “g abrazarlo” (y abrazarlo).
- Censura: o texto da fonte termina truncado (“cuando las”); a tradução termina no mesmo ponto (“quando as”), sem completar.
- Consejos, n. 1: mantido “Jesús Manae Filius” como na fonte (provável OCR de *Mariae*). N. 3: o fragmento espúrio “bras sin maestro… Creo más segura la otra lectura”, resto de outra nota, é traduzido tal como está, mantendo “virtud es”.
- Nota do tradutor [^24] em Cautelas, n. 10: duplo sentido de *cautela* (precaução e ardil).
- Nota do tradutor [^4] em Consejos, n. 6: tradução de *Qui se humiliat exaltabitur*, que a fonte não traduz.
- P. Doria e “frei Nicolau de Jesus Maria” (nota 1 da Censura) são a mesma pessoa (Nicolás Doria); não se acrescentou nota, para não comentar dentro da nota do editor.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Full read of Cautelas, Censura, Consejos, journal and book.json: one meaning fix (wrong pronoun referent in Cautelas n. 12), one concord fix in the journal, one sentence missing from the book.json pt-BR description.
- `pt-BR/cautelas.md` [21]: “por as terem eles posto nestas coisas” → “por terem eles posto os olhos nestas coisas” — source 'por haberlos ellos puesto' (masculine 'los' = the eyes, from 'hacer mirar'); the feminine 'as' points to 'obediências' and changes the sense *(meaning)*
- `pt-BR/translation-journal.md`: “| sigla mantidas |” → “| siglas mantidas |” — concord: plural noun with plural participle
- `book.json`: “e a Censura e parecer sobre o espírito de uma religiosa."” → “e a Censura e parecer sobre o espírito de uma religiosa. Texto crítico do P. Silverio de Santa Teresa, com suas notas."” — the es-ES description has this sentence and the pt-BR one drops it; the translation keeps Silverio's notes, so the sentence holds
- Rejected: pt-BR/consejos.md [11] — 'porque lhe convém muito não querer ver ninguém' merges two clauses of the source ('porque le conviene mucho, ni querer ver a nadie') — the source's elliptical 'ni querer' continues the negation; the sense (it suits him not to want to see anyone) is kept
- Rejected: pt-BR/cautelas.md [14] — 'te guardes ... de pôr o pensamento' drops the source's 'no' — the Spanish 'no' after 'guardarse de' is expletive; the Portuguese 'guardar-se de pôr' already means 'avoid putting'
- Rejected: cautelas.md / consejos.md, emphasis audit — extra emphasis markers in pt-BR — these are the bold paragraph numbers and the italicized Latin, as the house rules require
- Rejected: pt-BR/consejos.md [^4] — translator's note says 'Qui se humiliat exaltabitur' is the last clause of Lk 14:11 in the Vulgate — correct: the Vulgate reads '...et qui se humiliat exaltabitur'

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 3 minor. Leitura integral dos 73 parágrafos, das duas notas do tradutor, do diário e de book.json: um defeito de sentido e três menores.
- `pt-BR/cautelas.md` [21]: “é muito o ganho e o proveito” → “é muito o ganho e o aproveitamento” — O diário estabelece «aproveitamento» para «aprovechamiento».
- `pt-BR/consejos.md` [4]: “com muito proveito diante de Deus” → “com muito aproveitamento diante de Deus” — O diário estabelece «aproveitamento» para «aprovechamiento».
- `pt-BR/consejos.md` [10]: “por não poder mais, houver de tratar delas” → “por não ter alternativa, houver de tratar delas” — «Por no poder más» significa aqui não poder proceder de outra maneira: ter de tratar das coisas do mundo por necessidade. *(meaning)*
- `pt-BR/consejos.md` [14]: “Só diz: Jesús Manae Filius, que” → “Só diz: *Jesús Manae Filius*, que” — A inscrição latina conservada deve estar em itálico, mantendo-se a leitura da fonte.
- Rejected: pt-BR/translation-journal.md, tabela de termos — A auditoria não encontra «siglas mantidas» na tradução. — A expressão descreve a decisão de conservar as identificações dos manuscritos; não é uma tradução que deva aparecer literalmente no texto. As identificações foram conservadas.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of the 4 changes from round 2 and their neighbours in cautelas.md and consejos.md: all correct, no new defects.
- Rejected: pt-BR/cautelas.md [21] — 'mais te agravas' for 'más te agravias' could read as 'you get worse' — 'agravar-se' in the sense of 'feeling offended' is listed in the dictionaries and fits the classical register; the context (an adverse condition versus a pleasant one) settles the meaning
- Rejected: pt-BR/consejos.md [10] — replacement of 'por não poder mais' with 'por não ter alternativa' — correct: 'por no poder más' means having to deal with the things of the world out of necessity; 'não poder mais' in pt-BR suggests exhaustion
- Rejected: pt-BR/consejos.md [14] — comma after *Jesús Manae Filius* where the source has a period — the period in the source is a slip before a relative clause ('que sin duda…'); the comma is the right punctuation and the reading of the inscription is kept
