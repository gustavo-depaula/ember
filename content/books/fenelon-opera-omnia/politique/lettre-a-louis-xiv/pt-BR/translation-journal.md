# Diário de tradução — Carta a Luís XIV (pt-BR)

Fonte: fr-FR/, Fénelon, *Lettre à Louis XIV*, Project Gutenberg #13914 (revisão de Distributed Proofreaders Europe), com as notas dos editores do Gutenberg.
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| Sire | Senhor | vocativo ao rei |
| vous (ao rei) | vós | tratamento reverente singular; ver Decisões |
| Votre Majesté | Vossa Majestade | mantido onde a fonte o usa (¶4) |
| la personne qui vous écrit | a pessoa que vos escreve | o autor fala de si na terceira pessoa, como na fonte |
| l'État | o Estado | |
| bon plaisir | bel-prazer | |
| places / places conquises | praças / praças conquistadas | praças-fortes |
| gloire | glória | palavra-chave da carta |
| flatteurs / flatter | lisonjeiros / lisonjear | "se flatter" → "iludir-se" quando o sentido é autoengano |
| chagrin | ressentimento / despeito | conforme o contexto |
| émotions populaires | tumultos populares | |
| lettres d'État | cartas de Estado | ver nota do tradutor |
| Chambre des réunions | Câmara das reuniões | |
| la régale | a regalia | |
| l'affaire de Saint-Lazare | a questão de São Lázaro | |
| guerre de Hollande / Hollandais | guerra da Holanda / holandeses | |
| traité de Westphalie / Strasbourg | tratado de Vestfália / Estrasburgo | |
| le cardinal de Richelieu / M. de Louvois | o cardeal de Richelieu / o senhor de Louvois | |
| Mme de M. / M. le D. de B. | a Sra. de M. / o Sr. D. de B. | abreviações mantidas; identificadas em nota |
| duc de Bourgogne | duque de Borgonha | |
| Jésus-Christ | Jesus Cristo | |

## Decisões

- O rei é tratado por *vós* com verbos na segunda pessoa do plural, forma reverente do português para o *vous* dirigido a um soberano; *tu* seria impróprio e "Vossa Majestade" em toda a carta mudaria o registro. "Votre Majesté" (¶4) fica como "Vossa Majestade", seguido de "vossa glória", como na fonte.
- As citações bíblicas sem referência na fonte (Isaías 29:13 / Mateus 15:8 em ¶13; Mateus 15:14 em ¶15; eco de 1 Pedro 5:6 em ¶17) ficam sem referência, traduzidas da redação de Fénelon.
- A nota [^3] da fonte aparece em vários lugares (¶10, ¶14, ¶15, ¶16, ¶17); repetida em todos.
- Notas do tradutor: [^4] cartas de Estado e bens *en décret* (¶9); [^5] o arcebispo, François de Harlay de Champvallon (¶14); [^6] o confessor, padre de La Chaise (¶15); [^7] regalia e questão de São Lázaro (¶16); [^8] Madame de Maintenon e o duque de Beauvilliers (¶17). Identificam pessoas e instituições que a carta só alude.
- Nota [^2]: o título do livro de Guillemin e o nome da editora ficam em francês.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Leitura completa da carta (21 parágrafos e notas 4–8): texto fiel e notas exatas; duas correções de língua (¶15 comparação ambígua, ¶17 pronome 'se' duplicado).
- `pt-BR/lettre.md` [15]: “Ele não entende de homens, como de nenhuma outra coisa.” → “Ele não entende de homens, nem de nenhuma outra coisa.” — fonte: 'non plus qu'en autre chose'; 'como de nenhuma outra coisa' soa como comparação e deixa o sentido ambíguo
- `pt-BR/lettre.md` [17]: “Sei bem também que se deve compadecer-se de vós” → “Sei bem também que é preciso compadecer-se de vós” — 'se deve compadecer-se' repete o pronome se; a construção fica agramatical
- Rejected: pt-BR/lettre.md [4], [6] — 'Há cerca de trinta anos' / 'há mais de vinte anos' para 'depuis', que indica duração — com o contexto ('Já não se falou…', 'desolaram') o sentido de duração se lê sem esforço; é escolha de estilo defensável
- Rejected: pt-BR/translation-journal.md (Termos) — auditoria: 'francês' ×6 na fonte, 'português' ×0 no pt-BR — são os cabeçalhos da tabela de termos, não termos a traduzir
- Rejected: pt-BR/lettre.md [^7] — revogação da união de São Lázaro em 1693, 'dois anos depois' da morte de Louvois — o édito de revogação é de março de 1693 e Louvois morreu em julho de 1691; a aproximação é correta

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura completa dos 21 parágrafos, das cinco notas do tradutor, do diário e de book.json: uma inconsistência terminológica menor; nenhum defeito de sentido confirmado.
- `pt-BR/lettre.md` [6]: “Examinai, sem vos lisonjear, com homens de bem” → “Examinai, sem vos iludir, com homens de bem” — Em «sans vous flatter», trata-se de autoengano; o diário estabelece «iludir-se» para esse uso reflexivo.
- Rejected: pt-BR/lettre.md [4] — «Todas as condições do Estado» poderia parecer uma tradução inadequada das classes sociais. — «Condição» também designa posição ou categoria social em português; o emprego é defensável neste registro.
- Rejected: pt-BR/lettre.md [17] — «Não sois mais que afortunado» poderia parecer uma restrição em vez de uma intensificação. — Na pergunta retórica, «mais que afortunado» admite leitura intensificadora compatível com «trop heureux».

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of pt-BR/lettre.md [5]–[7] and notes 4–8: the round 2 fix in [6] is correct and the shown paragraphs are clean.
- Rejected: pt-BR/lettre.md [6] — Check of the round 2 change from “sem vos lisonjear” to “sem vos iludir”, and the comma added before “se podeis” — “Sans vous flatter” here means self-deception, so “iludir” follows the journal's Key Terms row. The comma closes the parenthetical “com homens de bem” and leaves the sentence grammatical.
- Rejected: pt-BR/lettre.md [7] — The subject shifts in “Vós, Senhor, que podíeis… fizeram-vos o inimigo comum” — The source has the same shift (“Vous qui pouviez… on vous a rendu”). The translation keeps it on purpose.
- Rejected: pt-BR/translation-journal.md (Termos) — Audit flag: “francês” ×6 in source, “português” ×0 in pt-BR — These words are the column headers of the Key Terms table, not terms to translate. Round 1 already rejected this flag.
