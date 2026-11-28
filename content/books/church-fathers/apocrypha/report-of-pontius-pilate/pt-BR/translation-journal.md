# Diário de tradução — Relatório de Pôncio Pilatos (data desconhecida; tardia) (pt-BR)

Fonte: en-US/, tradução de Alexander Walker, Ante-Nicene Fathers, vol. 8 (1886), revista para o New Advent por Kevin Knight.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Report of Pontius Pilate | Relatório de Pôncio Pilatos | “Unknown date; late”: “data desconhecida; tardia”, conforme os livros irmãos. |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| First / Second Greek Form | Primeira / Segunda Forma Grega | Conforme Evangelho de Nicodemos. |
| Pontius Pilate / Pilate / Pilatus Pontius | Pôncio Pilatos / Pilatos / Pilatos Pôncio | A inversão da Segunda Forma é mantida. |
| procurator / governor of the East | procurador / governador do Oriente | |
| the august Cæsar / Cæsar | o augusto César / César | |
| Lord / Lord Jesus Christ | Senhor / Nosso Senhor Jesus Cristo | “meu senhor” minúsculo quando designa o imperador, conforme Morte de Pilatos. |
| Herod / Archelaus / Philip | Herodes / Arquelau / Filipe | |
| Annas / Caiaphas | Anás / Caifás | Conforme os livros irmãos. |
| Lazarus / Abraham / Isaac / Jacob / Moses / Job / Noah | Lázaro / Abraão / Isaac / Jacó / Moisés / Jó / Noé | |
| Palestine / Phœnicia / Galilee | Palestina / Fenícia / Galileia | |
| Kepharnaum / Paneas | Cafarnaum / Pâneas | Pâneas explicada em nota do tradutor. |
| Hades | Hades | Conforme os livros irmãos. |
| Sabbath / preparation | sábado / preparação | |
| heresy | heresia | Mantido o termo da fonte (acusação contra Jesus). |
| unclean spirits / demons | espíritos imundos / demônios | Conforme Morte de Pilatos. |
| issue / flow of blood | fluxo de sangue | |
| fringe | orla | |

## Decisões

- Pilatos dirige-se ao imperador com “tu” (singular da fonte); os títulos “your majesty”, “your divinity”, “your reverence”, “your clemency”, “your mightiness” vão em segunda pessoa: “tua majestade”, “tua divindade”, “tua reverência”, “tua clemência”, “teu poderio”, para não misturar “tu” com “Vossa Majestade”.
- Os brados dos homens majestosos e dos anjos (“come up out of Hades, you…”) e a ordem “Say to my disciples” vão em “vós”, por serem plurais.
- As citações evangélicas sem referência (“Ele vos precede na Galileia”; “Glória nas alturas a Deus…”) seguem a redação da fonte e ficam sem referência.
- O parágrafo “(First Greek Form)”, que na fonte não é título, fica como texto entre parênteses; “Second Greek Form” mantém-se como título `##`.
- O “:—” final do parágrafo 4 vira apenas “:”, conforme o uso português.
- Nota do tradutor [^1] (parágrafo 13): Pâneas = Cesareia de Filipe e a tradição, registrada por Eusébio, da estátua da mulher curada do fluxo de sangue.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of 20 paragraphs, footnote, journal and book.json; no defects found.
- Rejected: pt-BR/ch001.md [5] — "more powerful still" rendered "ainda, mais poderosa", possibly losing "still" — "Outra coisa ainda, mais poderosa" keeps the comparative sense of the clause; a style choice, not a loss.
- Rejected: pt-BR/ch001.md [10] — "since all disappeared" committed to "todas" (synagogues) — The parallel in the Second Greek Form [19] says the synagogues were engulfed, so the feminine plural is the right reading.
- Rejected: pt-BR/ch001.md [5], [13] — "took hold of his fringe" rendered "tocou(-lhe) a orla" — This is the usual Gospel wording for the same act, and the sense is unchanged.
- Rejected: pt-BR/ch001.md [^1] — Footnote's claims about Paneas and Eusebius — Paneas is Caesarea Philippi by the sources of the Jordan, and Eusebius, HE VII.18, reports the statue there of the woman cured of the issue of blood. The book citation is correct.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos 20 parágrafos, da nota do tradutor, do diário e de book.json; encontrada uma construção que altera a relação lógica da fonte.
- `pt-BR/ch001.md` [13]: “a não ser que tinham apenas a voz e a junção dos ossos” → “restando-lhes apenas a voz e a junção dos ossos” — “Except that” introduz uma ressalva sobre as capacidades restantes dos paralíticos; “a não ser que” introduz indevidamente uma condição. *(meaning)*
- Rejected: pt-BR/ch001.md [5], [13] — “Convencê-lo” poderia ser um falso cognato de “convict him”. — Convencer também admite o sentido forense de demonstrar a culpa de alguém; o uso é antigo, mas defensável neste contexto.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [12]-[14] and footnote [^1]. The previous fix to [13] is correct, and no new defects were found.
- Rejected: pt-BR/ch001.md [13] — Check of the previous fix “restando-lhes apenas a voz e a junção dos ossos” — The source's “except that they only had their voice” limits what the paralytics still had. The gerund clause carries that limit, keeps the concord with “paralíticos” and fits the sentence.
- Rejected: pt-BR/ch001.md [14] — “maiores do que quaisquer que os deuses que adoramos pudessem fazer” reads awkwardly — It is grammatical, with “milagres” understood after “quaisquer”, and it follows the source's “greater than any which the gods … could do”. This is a style matter, not a defect.
