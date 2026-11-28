# Diário de tradução — Atos de Tadeu (pt-BR)

Fonte: en-US/ (tradução de Alexander Walker, Ante-Nicene Fathers, vol. 8, 1886; revisada para New Advent por Kevin Knight).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Acts of Thaddaeus | Atos de Tadeu | Título do livro e do capítulo. |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| Lebbæus / Thaddæus | Lebeu / Tadeu | Formas portuguesas usuais. |
| Abgarus | Abgar | Forma usual em português. |
| Ananias | Ananias | |
| Edessa / Edessenes | Edessa / edessenos | |
| Osroene | Osroena | |
| Armenosyrians | armeno-sírios | |
| Amis | Amis | A antiga Amida; ver nota do tradutor. |
| Mesechaldeans | mesocaldeus | |
| Berytus / Phœnicia | Berito / Fenícia | Berito: forma tradicional para a atual Beirute. |
| Pilate / procurator of Judæa / Cæsar | Pilatos / procurador da Judeia / César | Conforme os livros irmãos. |
| chief priests / high priest | chefes dos sacerdotes / sumo sacerdote | |
| holy perfume | santo perfume | O crisma. |
| undefiled mysteries | imaculados mistérios | |
| presbyters / deacons / bishop | presbíteros / diáconos / bispo | |
| psalmody / holy liturgy | salmodia / santa liturgia | |
| demoniacs | endemoninhados | |
| burial-clothes | vestes funerárias | |
| end of this age | fim deste século | |

## Decisões

- Tratamento: *tu* na carta de Abgar a Jesus e nas palavras de Jesus a Ananias e a Abgar; *vós* na pergunta do sumo sacerdote e na resposta de Tadeu à sinagoga; *tu* na fala da multidão a Pilatos; “see ye to it”: “vede vós”.
- As citações evangélicas da fala de Tadeu não recebem referência, pois a fonte não as dá.
- Nota do tradutor 1 (par. 4): a imagem de Edessa (*Mandylion*).
- Nota do tradutor 2 (par. 7): Amis identificada com Amida, hoje Diyarbakır.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 0 minor. Full read of the 10 paragraphs, 2 translator's notes, book.json and the journal; one fix: the antecedent of "His teaching" in paragraph 10.
- `pt-BR/ch001.md` [10]: “e assim, por meio de seu ensinamento, levou a Cristo muitas cidades e regiões.” → “e assim levou muitas cidades e regiões a Cristo, por meio do ensinamento dele.” — source says "through His teaching" (capitalized: Christ's teaching); the placement of "seu ensinamento" before "levou a Cristo" makes it read as Thaddaeus's teaching *(meaning)*
- Rejected: pt-BR/ch001.md [2] — audit flag: parentheses where the source has dashes — the parenthetical aside is kept in full; parentheses for the source's paired dashes are a defensible punctuation choice
- Rejected: pt-BR/ch001.md [3] — "que por inveja eles tramam contra ti": redundant subject — "que" is the object and "eles" the subject; it is grammatical and follows the source's "which ... they set in motion"
- Rejected: pt-BR/ch001.md [4] — "deu-o a Ananias": unclear antecedent — "o" refers to "linho", which immediately precedes it, as "it" does in the source
- Rejected: pt-BR/ch001.md footnotes — translator's notes on the Mandylion and on Amis/Amida — both facts are correct: Mandylion means towel or handkerchief, and Amida is Diyarbakır on the Tigris

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral dos 10 parágrafos, das duas notas, de book.json e do diário; encontrado um defeito gramatical menor.
- `pt-BR/ch001.md` [5]: “tendo recebido Ananias, prostrado e adorado a imagem” → “depois de receber Ananias, prostrar-se e adorar a imagem” — O sujeito prostra-se; falta o pronome reflexivo na tradução de “fallen down”. A reformulação mantém as três ações anteriores à cura.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [4]–[6] and the footnotes: the round 2 fix in [5] is correct and introduced no new defect.
- Rejected: pt-BR/ch001.md [5] — Check of the round 2 change "depois de receber Ananias, prostrar-se e adorar a imagem" — The three infinitives share the subject Abgar. They keep the order and the anteriority of the source's participles, and the reflexive pronoun is now present.
- Rejected: pt-BR/ch001.md [4] — "ressuscitar e ressuscitar os antepassados" repeats the verb — This follows the source's "to rise again, and to raise up the forefathers": the first use is intransitive, the second transitive. It is grammatical and faithful, so changing it is a style choice.
- Rejected: pt-BR/ch001.md [6] — "de novo ele lhes comunicava" uses the imperfect where the source has the simple past "imparted" — "Year by year" makes the action habitual, so the imperfect gives the correct sense.
