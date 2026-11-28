# Diário de tradução — Uma divertida chalaça: como um sargento quis aprender a fazer-se frade (pt-BR)

Fonte: en-US/, *A mery gest how a sergeaunt wolde lerne to be a frere*, EEBO-TCP A07705 (transcrição com a grafia original).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Thomas More | São Tomás More | como no `book.json` |
| sergeant / officer | sargento / oficial | oficial de justiça da cidade (*sergeant-at-mace*); “sargento” segue o título já fixado; ver nota 1 |
| frere / friar | frade | “play the frere” → “fazer de frade” |
| austen frere | frade agostiniano | |
| mace | maça | insígnia do sargento; ver nota 4 |
| I rest the | eu te prendo | *arrest* |
| mayre | prefeito | o *Lord Mayor* de Londres |
| nobles | nobres | moeda de ouro; ver nota 2 |
| saynt Katheryne | Santa Catarina | recinto junto à Torre; ver nota 3 |
| pate / noise (noll) | cachola | |
| batyll dore | pau de bater roupa | *batting-staff* |
| rocke | roca | *distaff* |
| merchant | mercador | |

## Decisões

- Cada fragmento da fonte é um parágrafo, e o tradutor mantém as barras “ / ” onde a fonte as tem. Não há rima sistemática: o sentido vem primeiro, e a rima entra apenas onde surge sem forçar o texto (¶248–249).
- O impressor colocava a palavra final de um verso entre parênteses no fim do verso seguinte (¶4, ¶6, ¶12, ¶14, ¶92, ¶194). A tradução mantém essas palavras no mesmo lugar e na mesma forma, por exemplo “(sapatos”, “(perdida”, “(zangados”.
- Os cinco trechos ilegíveis marcados com […] ficam no mesmo lugar (¶65, ¶72, ¶74, ¶256). Quando dá para reconhecer a palavra, as letras legíveis aparecem em português, como em “po[…]ítica” e “ca[…]uz”.
- Tratamento:
  - O “ye” de cortesia entre as personagens passa a “o senhor” e “a senhora”.
  - O “thou” passa a “tu”. Isso mantém a virada de tom quando o oficial larga o disfarce (¶220–225) e quando o mercador o insulta.
  - O narrador fala aos leitores com “vós”.
- A fonte não tem aspas nas falas. A tradução também não as acrescenta.
- A tradução mantém três deslizes da fonte, sem corrigir:
  - “promocyon” aparece repetido em ¶112–113, onde o texto conhecido traz *devotion / promotion*.
  - Em ¶184, a fala é atribuída a “ele” (“Quod he”), quando quem fala é a criada.
  - Em ¶178, a fala termina em ponto.
- Leituras de grafias corrompidas:
  - “They mayde the wyfe” (¶252) foi lido como *The maid, the wife* e traduzido por “A criada, a mulher”. O mesmo “They” por “The” aparece em ¶255.
  - “shoude” (¶199) foi lido como “ombro”.
  - “frere frappe” (¶268) foi traduzido por “frade surrado”.
- O cólofon de ¶290 está traduzido. As palavras iniciais da fonte, “Enprynted at Loudō”, ficam antes da tradução, porque identificam a impressão de Julian Notary.
- Notas do tradutor:
  1. ¶43, o sargento como oficial de justiça.
  2. ¶53, a moeda chamada nobre.
  3. ¶110, o recinto de Santa Catarina como refúgio de devedores.
  4. ¶221, a maça como insígnia do cargo.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 3 minor. Full read of 290 paragraphs, the notes, the journal and book.json: faithful translation; three minor fixes (a capital in ¶85, grammar in ¶143, a commentary sentence cut from note 1).
- `pt-BR/chapter-01.md` [85]: “que, acontecesse o que acontecesse” → “Que, acontecesse o que acontecesse” — every other fragment of the translation opens with a capital, including those lowercase in the source (¶24, ¶32, ¶34, ¶104); keep the file consistent
- `pt-BR/chapter-01.md` [143]: “tenho bem prática” → “tenho boa prática” — source 'haue I bene well in vre'; 'bem' cannot modify the noun 'prática', so the phrase is ungrammatical
- `pt-BR/chapter-01.md` [43]: “ Daí a ironia de dizer, mais adiante, que um sargento “servia” o jovem perdulário tão prontamente como ao prefeito.” → “” — translator's note: this sentence only comments on the text (and quotes 'servia', a word the translation does not use); the factual part of the note stays
- Rejected: pt-BR/chapter-01.md [57] — 'bem três vezes / pouco era esse dinheiro' may not render 'well thrice the money were too small' — it keeps the sense that even three times the sum would not be enough; a defensible verse rendering
- Rejected: book.json description — 'quer fazer-se frade' for 'tries to play the friar' — it matches the fixed title, whose source reads 'lerne to be a frere', and ¶281 'make my selfe a frere'
- Rejected: pt-BR/chapter-01.md [215] — the young debtor is called 'mercador' — the source has 'marchaūt' here; the translation follows the source
- Rejected: pt-BR/chapter-01.md — nota 3 — St Katharine's as a refuge for debtors outside the City's jurisdiction — St Katharine's by the Tower was a liberty outside the City's jurisdiction and a known haunt of debtors; the claim holds

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 1 minor. Leitura integral dos 290 parágrafos, das quatro notas, do diário e de book.json: uma omissão de sentido e um defeito gramatical menor.
- `pt-BR/chapter-01.md` [27]: “Que quer buscar /” → “Que quer buscar riquezas /” — A fonte diz “good seke”, buscar bens ou riquezas; a tradução omite o objeto da busca. *(meaning)*
- `pt-BR/chapter-01.md` [43]: “E verificou /” → “E se verificou /” — Falta o pronome na construção passiva, em continuidade com “Isto se provou”.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of chapter-01 ¶26–28 and ¶42–44 with notes: both round-2 fixes are correct and nothing else is defective.
- Rejected: pt-BR/chapter-01.md [27] — check of the round-2 fix 'buscar riquezas' for 'good seke' — 'good' here is goods or wealth; 'riquezas' renders it, and the line still runs into 'por todos os meios que puder'
- Rejected: pt-BR/chapter-01.md [43] — 'se verificou … por um sargento' joins a synthetic passive with an agent, which prescriptive grammar discourages — it parallels 'Isto se provou' in ¶42, keeps the source's 'veryfyed … by a sergeaunt', and is understood without ambiguity; it is a style point, not an objective defect, and it is better than the earlier active verb with no object
