# Diário de tradução — A Igreja ou a sociedade do louvor divino (pt-BR)

Fonte: fr-FR/, *L’Église ou la société de la louange divine*, Solesmes, Imprimerie Saint-Pierre, 1875 (transcrição HTML de domgueranger.net).
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| louange divine | louvor divino | título e iii ¶10 |
| Associés / associés | Associados / associados | maiúscula da fonte |
| Association | Associação | |
| l’Église / la sainte Église | a Igreja / a santa Igreja | |
| Épouse / Époux | Esposa / Esposo | |
| saint Sacrifice de la Messe | santo Sacrifício da Missa | |
| Instituteur | Instituidor | da Comunhão |
| Messe solennelle / messe basse | Missa solene / missa rezada | |
| Heures canoniales | Horas canônicas | |
| Vêpres / Complies | Vésperas / Completas | |
| prière mentale ou oraison | oração mental, ou meditação | |
| Salut | Bênção | rito vespertino do Santíssimo |
| demande (quatre fins) | impetração | termo usual dos quatro fins da Missa |
| âges de foi | idades de fé | |
| Siège Apostolique | Sé Apostólica | |
| Cierges de la Chandeleur | Velas da Candelária | |
| Oblats / Tiers Ordre | Oblatos / Ordem Terceira | |
| Congrégation de France | Congregação de França | |
| Année liturgique | Ano litúrgico | obra de Guéranger |
| Invention / Translation | Invenção / Trasladação | festas do calendário |
| Toussaint | Todos os Santos | |
| Saint Denys | São Dionísio | |
| Sainte Françoise Romaine | Santa Francisca Romana | |
| Saint Maur / Saint Placide | São Mauro / São Plácido | |

## Decisões

- i ¶2: a oração absoluta inicial (“Notre Seigneur… communiquant”) virou causal (“Uma vez que Nosso Senhor… comunica”), por clareza.
- i ¶9: a fonte termina sem ponto final antes de `[^1]`; mantido assim, pois o parágrafo entre colchetes (¶10) completa o texto.
- i ¶10: “allions”, erro de transcrição por “actions”, traduzido como “ações”.
- iii: erros de transcrição corrigidos sem marca — vírgulas soltas (“,rédigé”, “Noël ,qu’ils”, “du ,Saint-Esprit”), “Saint joseph” em minúscula, e “I” por “1” nos dias 1 de janeiro e 1 de novembro; no prefácio ¶6, “I.” por “1.”.
- iii ¶9–10: a divisão da fonte no meio da frase (“appelée :” / “« après la Pentecôte »”) foi mantida.
- iii ¶22: falta de ponto final em “São Matias, apóstolo” espelhada da fonte.
- prefácio ¶5: *Nota do tradutor* [^1] sobre a Congregação de França (Solesmes, 1833/1837), nome que o leitor brasileiro desconhece.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of preface, i, ii and iii, book.json and the journal: the translation is faithful and complete; one fix for the enclitic form “incliná-las” in iii ¶2.
- `pt-BR/iii.md` [2]: “parecia inclinar-las a sua atração” → “parecia incliná-las a sua atração” — the infinitive takes the form 'incliná-las' with the enclitic; 'inclinar-las' is ungrammatical
- Rejected: pt-BR/translation-journal.md (Key Terms) — audit flag: “francês” ×3 in source, “português” ×0 in pt-BR — these are the column headers of the terms table, not a term rendered in the text
- Rejected: pt-BR/preface.md [6] — “il les unit” (present) rendered as “unia” (imperfect) — the author is dead and the prayer is presented as his; the past tense is a defensible reading that does not change the sense
- Rejected: pt-BR/preface.md [^1] — translator's note on the Congregação de França — the facts are correct: Solesmes was restored in 1833, the congregation was erected in 1837, and it is now the Congregação de Solesmes; the note gives context the reader lacks
- Rejected: pt-BR/i.md [11] — “n’appartiendraient plus” rendered as “já não pertencessem” — the subjunctive keeps the hypothetical nuance of the French conditional; this is acceptable

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos capítulos I–III, do prefácio, da nota do tradutor, de book.json e do diário; nenhum defeito objetivo novo encontrado.
- Rejected: pt-BR/translation-journal.md — Termos — Auditoria aponta “francês” na fonte sem correspondência com “português” na tradução. — São cabeçalhos da tabela terminológica, não ocorrências de um termo que devesse ser traduzido no livro.
