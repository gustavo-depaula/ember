# Diário de tradução — Tratado do Purgatório (trad. inglesa 1874) (pt-BR)

Fonte: en-US/, *Life and Doctrine of Saint Catherine of Genoa*, Nova York, Catholic Publication Society, 1874 (reimpr. 1907), transcrição da CCEL conferida com o scan do Internet Archive.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| St. Catherine (of Genoa) | Santa Catarina (de Gênova) | como no `author` do book.json |
| purgatory / hell / paradise | purgatório / inferno / paraíso | minúscula, como na fonte |
| the souls in purgatory | as almas do purgatório | "no purgatório" nos títulos de capítulo, onde a fonte descreve o estado |
| pain / pains | pena / penas | "dor" só onde o sentido é físico (c10, c17) |
| torment(s) | tormento(s) | |
| guilt / penalty | culpa / pena | distinção escolástica culpa–pena (c04, c05) |
| stain / rust of sin | mancha / ferrugem do pecado | |
| hindrance / impediment / obstacle | impedimento / impedimento / obstáculo | |
| beatific instinct | instinto beatífico | |
| fruition of God | fruição de Deus | |
| divine decree / ordination / appointment | decreto divino / ordenação divina / disposição divina | |
| unifying flame / regard | chama unificadora / olhar unificador | |
| pure love / pure charity | puro amor / pura caridade | |
| self-love | amor-próprio | |
| something private | algo de próprio | it. *proprio* |
| passable (= passible) | passível | c10 |
| suffrages / pious offerings / alms | sufrágios / ofertas piedosas / esmolas | |
| plenary indulgence | indulgência plenária | |
| farthing | ceitil | eco de Mateus 5:26 |
| inner man / outward man | homem interior / homem exterior | |

## Decisões

- Aspas: a fonte abre o discurso da santa em c01 [3] e só o fecha no fim de c14 e de c17, abrindo aspas a cada parágrafo; o pt-BR espelha esse uso com “ ”.
- c01 [3] e c15 [4]: a transcrição perdeu as aspas simples de abertura das falas citadas (só restam as de fechamento). O pt-BR restaura o par ‘ ’.
- Títulos: o "--" da fonte vira travessão "—" sem espaços.
- c03 [3] "he increased" (lapso de tempo verbal) → presente, "aumenta", como o resto da frase.
- c07 [2] vírgula espúria em "by, reason" ignorada.
- c09 [4] "cruel thought they be" (erro por *though*) → "por cruéis que sejam".
- c10 [4] "passable" é grafia antiga de *passible*: "passível" (capaz de sofrer).
- c12 [2] "considers them feels" (vírgula ausente) → enumeração normal.
- c14 [2] A frase inglesa está truncada ("Nor could God himself … and the sight of God … would be intolerable"). O pt-BR completa a primeira oração com "o poderia tolerar", seguindo o sentido do original italiano, e mantém o resto na ordem da fonte.
- c10 [3] "Consider gold" e c13 [3] "know for certain": imperativo genérico ao leitor, em *vós* ("Considerai", "sabei"), como a apóstrofe de c15–c17.
- c15: os homens interpelados em plural, *vós*. c04 [2] dito "Where I shall find thee": *tu*.
- Notas do tradutor: c04 [^1] sobre o dito "Onde eu te encontrar… aí te julgarei", que não está na Bíblia (citado por São Justino no *Diálogo com Trifão*); c13 [^1] sobre o "ceitil" como eco de Mateus 5:26 e Lucas 12:59. Nenhuma referência acrescentada ao texto.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of the 17 chapters and the argument: one false friend in c16 [2] ('no mínimo' for 'in the least') and one concord slip in c09 [2]; the rest is faithful and the notes are accurate.
- `pt-BR/c16.md` [2]: “não as aliviariam no mínimo” → “não as aliviariam nem um pouco” — source 'would not lighten them in the least'; in Portuguese 'no mínimo' means 'at least', so the phrase reads wrongly *(meaning)*
- `pt-BR/c09.md` [2]: “parecem falsas e sem valor” → “parecem falsos e sem valor” — the predicate refers to a compound subject of mixed genders (ideia, palavra, sentimento, imaginação, justiça, verdade), so it takes the masculine plural
- Rejected: mechanical audit, 43 unbalanced-quote flags — Opening “ without a closing ” in each paragraph — Mirrors the source's convention for continued speech; the closing marks are in c14 [2] and c17 [8], as the journal records
- Rejected: pt-BR/c04.md [^1] — Attribution of the saying to St. Justin — Correct: Dialogue with Trypho 47 cites it as a word of the Lord
- Rejected: pt-BR/c13.md [^1] — Citation of Matthew 5:26 and Luke 12:59 — Both verses speak of paying the last smallest coin before leaving prison; the note is accurate
- Rejected: pt-BR/c14.md [2] — Added 'o poderia tolerar' — The English sentence is truncated; the completion is documented in the journal and follows the Italian sense

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos 17 capítulos, argumento, notas, metadados e diário; encontrado um erro de sentido.
- `pt-BR/c17.md` [4]: “desaparecem, e não me importo de impedi-lo.” → “desaparecem, e não me preocupo em impedir isso.” — “I care not to prevent it” significa que não procura impedir o desaparecimento; “não me importo de impedi-lo” significa que não faz objeção a impedi-lo. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c17 [3]–[5]: the round 2 fix in [4] is correct and nothing new was found.
- Rejected: pt-BR/c17.md [4] — Previous fix 'não me preocupo em impedir isso' for 'I care not to prevent it' — Correct. It says she does not try to prevent the vanishing, and the sentence reads well. The shift from past ('descobria', 'tornavam-se') to present ('desaparecem') follows the source.
- Rejected: pt-BR/c17.md [3]–[5] — Mechanical audit: opening quote without a closing one — This follows the source's convention for continued speech, as recorded in the journal and already rejected in round 1.
- Rejected: pt-BR/c17.md [5] — 'deixá-la antes que Deus esteja satisfeito' for 'wish to leave it until God is satisfied' — Wishing to leave 'until' God is satisfied means wishing to leave before He is satisfied, so the rendering is faithful.
