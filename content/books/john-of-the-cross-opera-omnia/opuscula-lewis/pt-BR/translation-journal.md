# Diário de tradução — Instruções e precauções; Censura (Lewis, inglês) (pt-BR)

Fonte: en-US/, *The Living Flame of Love, with his Letters, Poems and Minor Writings*, trad. David Lewis, revista por Benedict Zimmerman, O.C.D., Londres: Thomas Baker, 1919 (digitalização johnofthecross00johnuoft).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Instructions and Precautions | Instruções e precauções | Título do opúsculo. |
| precaution | precaução | Lewis não usa “cautela”; segue-se o inglês. |
| Censure and Judgment | Censura e parecer | |
| religious (subst.) | religioso | |
| religion (vida religiosa) | vida religiosa | “in religion” = na vida religiosa. |
| holy recollection | santo recolhimento | Como nos *Opuscula*. |
| detachment | desapego | Como na *Subida* e nas *Cartas*. |
| poverty of spirit | pobreza de espírito | |
| desire(s) | desejo(s) | Como nas *Cartas (Lewis)*. |
| the world, the devil, and the flesh | o mundo, o demônio e a carne | Os três inimigos da alma. |
| Satan / the devil | Satanás / o demônio | Segue-se o inglês. |
| wiles / cunning | ardis / astúcia | |
| superior | superior | |
| obedience | obediência | |
| self-love | amor-próprio | |
| the old man | o homem velho | |
| the Wise Man | o Sábio | Como nos *Opuscula*. |
| Union | União | Maiúscula como na fonte. |
| graces | graças | |
| Lot / Sodom / St. James | Ló / Sodoma / São Tiago | |
| you (ao religioso) | tu | Singular em todas as *Instruções*. |
| Thou (a Deus, Salmo) | vós | |

## Decisões

- Lapsos de OCR corrigidos sem nota: palavras partidas (“en joyed”, “care fully”, “stran gers” etc.), “req tared” = *required*, “old man/” e “to-morrow/” com aspa trocada, o “>” espúrio em *Instruções* [18] e o ponto em “do not. observe”.
- *Censura* [2]: “effective prayer” vertido “oração afetiva”, que é o que diz o original espanhol (*oración afectiva*); o “effective” de Lewis é tido por lapso.
- *Censura* [2]: os sinais órfãos “*” e “f” são restos de notas de rodapé que a digitalização perdeu. Substituídos por notas do tradutor 1 (Eclesiástico 1:27 na Vulgata) e 2 (Salmo 118:71).
- *Instruções* [15]–[16]: a referência “Genes, xix. 26”, deslocada pela digitalização para o meio da citação de São Tiago, e os asteriscos órfãos foram restituídos como notas do tradutor 3 (Gênesis 19:26, junto à mulher de Ló) e 4 (Tiago 1:26).
- *Instruções* [31]: “If you do, you will never destroy self-love” vertido “Se não o fizeres…”, pois a frase só faz sentido assim e o original espanhol diz *de otra manera nunca perderás el amor propio*.
- Nota 2 das *Instruções*: o “1 Kings xv. 22” de Lewis segue a numeração da Vulgata; dá-se o nome moderno, 1 Samuel 15:22.
- *Instruções* [18] termina em “Seja, pois, esta a”, que continua no título “Primeira precaução”, como na fonte.
- “polisher, painter, gilder” vertido “polidor, pintor e dourador”, a imagem do artífice dos *Opuscula*.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 0 minor. Full read of both files, the journal and book.json: one meaning fix, a misattached phrase in Instruções [24]; audit flags reviewed and dismissed.
- `pt-BR/instrucoes.md` [24]: “ainda que seja do menor dos teus irmãos” → “ainda que seja ao menor dos teus irmãos” — source: 'more ready to receive instruction from any one than to give it, even to the least of your brethren'. The last phrase goes with 'give it' (Spanish: 'que de querer enseñar aun al que es menos que todos'); 'do menor' wrongly ties it to receiving. *(meaning)*
- Rejected: audit: Key Terms 'thou' ×12 | 'vós' ×0 — Key Terms row 'Thou (a Deus) → vós' unmatched — The only address to God, the Psalm in Censura [2], uses the vós form ('me humilhastes'). The pronoun itself has no occasion to appear, so the row is accurate.
- Rejected: audit: emphasis markers censure.md [2], instrucoes.md [15]–[16] — asterisk counts differ — The source asterisks are orphan footnote markers, rendered as translator's notes [^1]–[^4] as the journal records. They are not emphasis.
- Rejected: audit: Scripture refs instrucoes.md [32]–[33] — references differ — These are the same source footnotes in modern form: Mateus 6:33, and 1 Samuel 15:22 for the Vulgate's 1 Kings 15:22.
- Rejected: pt-BR/instrucoes.md [31] — 'If you do' rendered 'Se não o fizeres' — This is a journal decision. The English is elliptical and the Spanish confirms the sense; the reading is defensible.
- Rejected: pt-BR/censure.md [2] — 'effective prayer' rendered 'oração afetiva' — This is a journal decision; it treats 'effective' as Lewis's slip for the Spanish 'oración afectiva'.
- Rejected: pt-BR/censure.md notes [^1]–[^2] — check translator's note citations — Both citations are correct: Vulgate Sirach 1:27 reads 'timor Domini expellit peccatum', and Psalm 118:71 reads 'bonum mihi quia humiliasti me'.

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Full read of pt-BR/censure.md, pt-BR/instrucoes.md, pt-BR/translation-journal.md, and book.json against en-US source: round 1 fix verified in place, no defects found.
