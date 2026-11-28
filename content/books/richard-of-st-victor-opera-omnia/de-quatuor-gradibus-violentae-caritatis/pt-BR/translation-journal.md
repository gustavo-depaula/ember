# Diário de tradução — Sobre os quatro graus da caridade violenta (pt-BR)

Fonte: la/ — Migne, Patrologia Latina 196 (Paris 1855); TEI XML do Corpus Corporum (Universidade de Zurique), texto RiSVi.DeQuGrV.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Richardus de Sancto Victore | Ricardo de São Vítor | |
| charitas | caridade | |
| dilectio | dileção | mantida distinta de *amor* e *charitas*, inclusive nas citações bíblicas (Cântico dos Cânticos 8:6-7) |
| amor | amor | |
| aemulatio | zelo | "duro como o inferno é o zelo" (Cântico dos Cânticos 8:6) |
| diligere / amare | amar; "querer bem" onde os dois aparecem juntos | c001 ¶4 "unum amat, unum diligit" |
| violentia / vehementia | violência / veemência | |
| excellentia / supereminentia | excelência / supereminência | |
| insuperabilis / inseparabilis / singularis / insatiabilis | insuperável / inseparável / singular / insaciável | os quatro graus |
| vulnerare / ligare / languere / deficere | ferir / atar / languescer / desfalecer | "languesço de amor" |
| affectus / affectio | afeto / afeição | |
| desiderium / votum | desejo / anseio | "pro voto" → "à medida do seu anseio" |
| consilium / deliberatio | conselho / deliberação | |
| anima / animus / mens | alma / espírito / mente | |
| claritas | esplendor | também em 2 Coríntios 3:18 ("de esplendor em esplendor") |
| excessus mentis | êxtase da mente | |
| praesumere / praesumptio | ousar, ousar esperar / ousadia | sem o sentido pejorativo de "presunção" |
| solitudo | deserto | Oseias 2:14; o êxodo do Egito |
| seraphin | serafins | |
| desponsatio / nuptiae / copula / puerperium | desposório / núpcias / união / parto | |

## Decisões

- Referências bíblicas: nomes portugueses por extenso, capítulos em algarismos arábicos (a fonte usa romanos e não dá versículos); numeração dos Salmos da Vulgata, como na fonte. "Cant." → "Cântico dos Cânticos". "Eccle." distinguido pelo conteúdo: XVIII → "Eclesiástico 18" (*Post concupiscentias*), XI → "Eclesiastes 11" (*dulce lumen*).
- Referências erradas da edição espelhadas sem correção: "Oseias 1" (é 11:4), "Salmo 57" (*Cor meum conturbatum*, é 37), "Salmo 112" (*Usquequo*, é 12), "Salmo 40" (*Qui sperant in Domino*, é Isaías 40), "Salmo 78" (*reliquiae cogitationum*, é 75), "João 5" (é 6:38). Também espelhado: c002 ¶2 pede asas "como de águia" e cita a pomba do Salmo 54.
- Deslizes do OCR corrigidos sem marcação: *miseran a*, *con tantia*, *praeumptionem*, *iterum iterum que*. c001 ¶8 *Legem in decore suo* traduzido "o Rei no seu esplendor" (*Regem*, Isaías 33:17).
- c001 ¶2 *non tamen a charitate* → "e contudo não apartados da caridade" (*deficere a*, afastar-se de).
- c001 ¶8 *In primo gradu anima sitit* sem objeto, mantido "tem sede"; o desenvolvimento seguinte diz "tem sede de Deus".
- c002 ¶2 *pareantque mores perversi* mantido ("se sujeitem"), sem emenda para *pereant*. c002 ¶3 *divinae lectionis* mantido ("leitura divina").
- c002 ¶4 a citação de Êxodo 32 não está em itálico na fonte; espelhado.
- Notas do tradutor: c001 [^1] *Vulnerata charitate* como leitura latina antiga de Cântico dos Cânticos 2:5; c001 [^2] fogo e granizo (Êxodo 9:24) e fogo na água (Sabedoria 16); c001 [^3] jogo das preposições *Deum / ad Deum / in Deum / secundum Deum*; c002 [^1] duplo sentido de *lactabo*; c002 [^2] o verso obscuro do Salmo 67; c002 [^3] alusão a Aarão (Números 16).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 3 minor. Full read of c001–c002 against the Latin: c001 [6] lacks its [^2] footnote marker, plus two grammar slips; the rest is faithful and complete.
- `pt-BR/c001.md` [6]: “do que poderia crescer pela paz mútua.” → “do que poderia crescer pela paz mútua.[^2]” — the chapter defines [^2] (fire and hail, Exodus 9:24; fire in water, Wisdom 16), but its marker is missing from the paragraph that note serves
- `pt-BR/c001.md` [5]: “ainda se pode resgatar-se pelas boas obras” → “ainda pode resgatar-se pelas boas obras” — the double 'se' (impersonal and reflexive) is ungrammatical; the source says *redimere se potest*, with the mind as subject
- `pt-BR/c001.md` [6]: “o devolva à sua mãe” → “o devolver à sua mãe” — after 'se porventura', the verb takes the future subjunctive, not the present
- Rejected: pt-BR/c002.md [2] — audit: emphasis markers 54 vs 52 — *Qui sperant,* inquit, *in Domino…* was rendered as a single italic span with 'diz' moved outside it; nothing is missing
- Rejected: pt-BR/translation-journal.md — audit: Key Terms row 'latim'/'português' — these words are the table's column headers, not a term row
- Rejected: pt-BR/c001.md [7] — *eo quod in re alia aliquis delectari non possit* rendered 'porque ninguém pode deleitar-se em outra coisa' — *aliquis* is the indefinite 'one' here; the negation keeps the sense
- Rejected: pt-BR/c002.md [1]–[4] footnotes — facts of the notes on *lactabo*, Psalm 67:19 and Aaron (Numbers 16) — the double sense of *lacto*, the Vulgate verse and the episode of Numbers 16:46-48 are correct

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral de c001–c002, notas, book.json, diário e auditoria: dois defeitos de sentido em c001 [6].
- `pt-BR/c001.md` [6]: “se porventura o Senhor, olhando para a fé deles e restituindo-o à vida, o devolver à sua mãe” → “na esperança de que o Senhor, olhando para a fé deles e restituindo-o à vida, o devolva à sua mãe” — Si forte ... reddat apresenta a restituição como resultado esperado da intercessão. A alteração da rodada anterior introduziu uma condição para orar, invertendo essa relação. *(meaning)*
- `pt-BR/c001.md` [6]: “nem o gelo do ódio pode dissolver o ardor do desejo” → “nem o ardor do desejo pode dissolver o gelo do ódio” — Em aestus desiderii odii gelu possit dissolvere, o ardor do desejo é o sujeito e o gelo do ódio é o objeto; a tradução os inverteu. *(meaning)*
- Rejected: pt-BR/c001.md [8] — Possível falta de negação em “o espírito deixa algo ao seu arbítrio”. — “Nem mesmo nas espirituais”, anteposto ao verbo, já fornece a negação correspondente a nec ... quidem; não é necessário acrescentar “não”.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c001 [5]-[7]: both round-2 fixes in [6] verified against the Latin; no new defects.
- Rejected: pt-BR/c001.md [6] — Parallel with 'nec detestationis grando … ignem possit exstinguere' might suggest the cold thing (gelu) is the subject of the first clause too — dissolvere fits heat melting ice; the two clauses are chiastic (heat cannot melt the frost, hail cannot quench the fire), so 'o ardor do desejo' as subject is correct
- Rejected: pt-BR/c001.md [6] [^2] — Footnote citations Exodus 9:24 and Wisdom 16:17-19 — Exodus 9:24 has 'grando et ignis mista pariter ferebantur'; Wisdom 16:17-19 describes fire prevailing in water; both correct
- Rejected: pt-BR/c001.md [7] — 'Quereis saber por que devemos referir o conselho ao coração?' for 'quod … debeamus referre' — the question introduces the proof that follows; 'por que' keeps the sense of the sentence
