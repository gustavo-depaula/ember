# Diário de tradução — Evangelho de Pedro (c. 190) (pt-BR)

Fonte: en-US/ (trad. J. Armitage Robinson, Ante-Nicene Fathers, vol. 9, ed. Allan Menzies, 1896; revisada por Kevin Knight para New Advent).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Gospel of Peter | Evangelho de Pedro | Título do livro e do capítulo. |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| Lord / Son of God / Saviour | Senhor / Filho de Deus / Salvador | |
| Lord's day | dia do Senhor | |
| unleavened bread | ázimos | “Véspera dos ázimos”, “último dia dos ázimos”. |
| sabbath | sábado | |
| Pilate / Herod | Pilatos / Herodes | Conforme Morte de Pilatos e Evangelho de Nicodemos. |
| Joseph | José | |
| Petronius the centurion | o centurião Petrônio | |
| Mary Magdalen | Maria Madalena | |
| Simon Peter / Andrew / Levi the son of Alphæus | Simão Pedro / André / Levi, filho de Alfeu | |
| Jews / elders / scribes / Pharisees / priests | judeus / anciãos / escribas / fariseus / sacerdotes | |
| malefactors | malfeitores | |
| Judæa / Jerusalem / Israel | Judeia / Jerusalém / Israel | |
| sepulchre / tomb | sepulcro / túmulo | Mantida a alternância da fonte. |
| Garden of Joseph | Jardim de José | |

## Decisões

- Os números de seção da fonte (`1.` … `14.`) ficam como negrito inerte (`**1.**`), não como marcadores de lista.
- As falas seguem a fonte, introduzidas por dois-pontos e maiúscula, sem aspas, como no inglês.
- Tratamento: Herodes e os sacerdotes falam aos seus em *vós*; os anciãos a Pilatos em *tu* (“Dá-nos”); a voz dos céus a Cristo em *tu* (“Pregaste”); o jovem às mulheres em *vós*.
- Colchetes do editor (“[pois]”, “[aqui]”) mantidos.
- §12: mantido o anacoluto da fonte (“Maria Madalena … não fizera … — ela levou consigo …”).
- Nota do tradutor 1 (§5): “Minha força, minha força” e o brado de Mateus 27:46 / Salmo 22:1, com a leitura de *’El* como “força” e a versão de Áquila.
- Nota do tradutor 2 (§14): o texto termina truncado porque o manuscrito de Akhmim se interrompe ali.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of ch001 (15 paragraphs, 2 translator's notes), book.json and the journal: translation complete and faithful, no defects found.
- Rejected: pt-BR/ch001.md [2]–[15] — Mechanical audit: emphasis markers differ (source 0, pt-BR 4) — The extra markers are the bold section numbers (**1.** … **14.**), which the journal adopts as a decision; this is not a defect.
- Rejected: pt-BR/ch001.md [13] — “yet if we but set at the door” rendered as concessive “ainda que apenas deixemos” — The sense holds: if they cannot enter, they leave the offerings at the door and weep. The rendering is defensible.
- Rejected: pt-BR/ch001.md [7] — “what good things he had done” rendered “quantos bens ele fizera” — Matches the Greek ὅσα ἀγαθά (all the good things); a defensible choice.
- Rejected: pt-BR/ch001.md footnote [^1] — Aquila's rendering of Ps 22:1 as “meu forte, meu forte” — Correct: Eusebius (Dem. Ev. 10.8) gives Aquila's ἰσχυρέ μου, ἰσχυρέ μου.
- Rejected: pt-BR/ch001.md footnote [^2] — Claim that the Akhmim manuscript is the main witness and ends at this point — Correct: the Akhmim codex breaks off here, and the other witnesses are only small fragments.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Lidos integralmente os 15 parágrafos, as duas notas, book.json, o diário e os alertas mecânicos; encontrada uma divergência menor da tabela de termos.
- `pt-BR/ch001.md` [7]: “para o seu próprio sepulcro” → “para o seu próprio túmulo” — A fonte traz “his own tomb”; a tabela de termos determina “túmulo” para “tomb”, mantendo a alternância com “sepulchre”.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [6]–[8] and its notes: the túmulo fix in [7] is correct and no new defects were found.
- Rejected: pt-BR/ch001.md [8] — “Woe for our sins” rendered “Ai de nós por nossos pecados!”, which adds “de nós” — This is the idiomatic Portuguese form of the lament and adds no content.
- Rejected: pt-BR/ch001.md [^1] — Salmo 22:1 uses Hebrew numbering, not the Vulgate's 21 — Hebrew numbering is standard in current Brazilian Bibles, and the reference is unambiguous.
