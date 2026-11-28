# Diário de tradução — Sobre a redução das artes à teologia (pt-BR)

Fonte: la/, *De reductione artium ad theologiam* (Opera omnia V, Quaracchi 1891), transcrição do la.wikisource; inglês de Sister Emma Thérèse Healy (1940) consultado só para registro e terminologia.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Bonaventura | São Boaventura | |
| reductio / reducere | redução (título) / reconduzir | ver Decisões |
| lumen / lux | luz | "lumen sive lux" → "a luz ou claridade" (¶11) |
| illuminatio | iluminação | |
| Pater luminum | Pai das luzes | |
| lumen exterius / inferius / interius / superius | luz exterior / inferior / interior / superior | |
| ars mechanica | arte mecânica | |
| cognitio sensitiva / philosophica | conhecimento sensível / filosófico | |
| sufficientia | suficiência | termo técnico mantido |
| lanificium / armatura / agricultura / venatio / navigatio / medicina / theatrica | lanifício / armadura / agricultura / caça / navegação / medicina / arte teatral | |
| philosophia rationalis / sermocinalis / naturalis / moralis | filosofia racional / sermocinal / natural / moral | |
| monastica / oeconomica / politica | monástica / econômica / política | nota do tradutor sobre "monástica" |
| sermo | discurso | |
| rationes seminales / intellectuales / ideales / formales | razões seminais / intelectuais / ideais / formais | |
| sensus allegoricus / moralis / anagogicus | sentido alegórico / moral / anagógico | |
| ordo vivendi | ordem do viver | |
| Dei et animae unio | união de Deus e da alma | "foederatio" → "aliança" (¶22) |
| status | repouso | "debet habere statum" → "deve encontrar o seu repouso" |
| senarius | senário | |
| similitudo, imago, proles | semelhança, imagem, prole | |
| vestigium / imago | vestígio / imagem | |
| artifex / opifex | artífice | ambos; "summus Opifex" → "sumo Artífice" |
| species (cognitiva) | espécie | ¶29 |
| modus, species, ordo | medida, forma e ordem | ¶28; ver nota do tradutor |
| rationalis / concupiscibilis / irascibilis | racional / concupiscível / irascível | |
| doctor (¶29) | mestre | "doutores" em ¶16 (estudo dos doutores) |
| rectitudo / rectum | retidão / reto | |
| caritas | caridade | |
| via illuminativa | via iluminativa | |
| Augustinus / Gregorius / Dionysius / Anselmus / Bernardus / Richardus / Hugo | Agostinho / Gregório / Dionísio / Anselmo / Bernardo / Ricardo / Hugo | sem "Santo/São", como o autor; identificados em nota |
| Horatius | Horácio | |
| Spiritus sanctus | Espírito Santo | |

## Decisões

- Título: "Sobre a redução das artes à teologia", como já no `book.json`. No texto, *reduci/reductio* → "reconduzir/recondução", que dá o sentido de levar de volta à origem; "redução" fica só no título, pela tradição.
- Os números de seção do autor (`1.` a `26.`) ficam como texto em negrito (`**1.**`), não como marcadores de lista.
- Referências bíblicas por extenso, como na fonte ("Tiago, no primeiro capítulo de sua Epístola", "João, capítulo catorze", "Mateus, capítulo onze", "Provérbios, capítulo oito"); nenhuma referência acrescentada às citações não indicadas (Ecl 1:8, Gl 4:4, Hb 1:3, 1 Jo 4:16, Rm 12:2 etc.).
- Citações bíblicas traduzidas da redação latina do autor: "Verbum caro factum" (¶23, sem *est*) → "o Verbo feito carne"; ¶36 "adere a Deus é um só espírito", sem acréscimo.
- ¶2: a fonte põe a citação de Tiago seguida da indicação sem verbo; mantido assim ("…”, Tiago, no primeiro capítulo de sua Epístola").
- ¶23: a fonte tem um ponto espúrio ("videbimus. Quod effectus"); unido numa só frase.
- ¶16: "Anselmus in ratiocinatione, Bernardus in praedicatione…" mantido elíptico, sem verbo acrescentado.
- ¶9: "sensibilibus" (alimentos) → "seres dotados de sentidos", para manter o termo sem interpretá-lo como "animais".
- Imperativos singulares "intellige" → "entende" (tu).
- Notas do tradutor: [^1] Hugo de São Vítor e o *Didascálicon* (¶3); [^2] *venatio* e *curialitas* (¶9); [^3] quinta-essência (¶11); [^4] fórmula de Agostinho, *A Cidade de Deus*, VIII, 4 (¶12); [^5] etimologia de "monástica", "econômica", "política" (¶15); [^6] identificação de Gregório, Dionísio, Anselmo, Bernardo, Ricardo e Hugo (¶16); [^7] eco aristotélico das três condições do ato virtuoso (¶24); [^8] tríade agostiniana *modus, species, ordo* e o jogo *modificata/speciosa* (¶28); [^9] duplo sentido de *rectum* (¶34).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 6 minor. Full read of all 37 paragraphs and 9 translator's notes: the text and notes are faithful and complete; fixed six wrong paragraph locations in the journal.
- `pt-BR/translation-journal.md`: “| species (cognitiva) | espécie | ¶18 |” → “| species (cognitiva) | espécie | ¶29 |” — The journal cites paragraphs by index; *species* appears in paragraph [29] (section 18).
- `pt-BR/translation-journal.md`: “| modus, species, ordo | medida, forma e ordem | ¶17; ver nota do tradutor |” → “| modus, species, ordo | medida, forma e ordem | ¶28; ver nota do tradutor |” — The triad is in paragraph [28], where the journal itself places note [^8].
- `pt-BR/translation-journal.md`: “| doctor (¶18) | mestre |” → “| doctor (¶29) | mestre |” — "verus doctor" is in paragraph [29]; the same row cites "doutores" correctly as ¶16.
- `pt-BR/translation-journal.md`: “"Verbum caro factum" (¶12, sem *est*)” → “"Verbum caro factum" (¶23, sem *est*)” — The quotation is in paragraph [23]; paragraph [12] is section 4.
- `pt-BR/translation-journal.md`: “¶25 "adere a Deus é um só espírito"” → “¶36 "adere a Deus é um só espírito"” — The phrase is in paragraph [36]; paragraph [25] is section 14.
- `pt-BR/translation-journal.md`: “- ¶12: a fonte tem um ponto espúrio” → “- ¶23: a fonte tem um ponto espúrio” — "videbimus. Quod effectus" is in paragraph [23].
- Rejected: pt-BR/textus.md [25] — Audit flag: repeated word "permanece permanece" — The source reads "in qua qui manet in Deo manet" (whoever abides, abides in God). The repetition is the correct rendering.
- Rejected: pt-BR/textus.md [2]–[37] — Audit flag: emphasis markers differ from the source — The difference comes from the bold section numbers and the italic titles, Latin terms and translator's notes, all allowed by the house rules and the journal.
- Rejected: pt-BR/textus.md [14] — Audit flag: parentheses added — The parentheses set off the source's colon-delimited list inside a long period. This is a punctuation choice that keeps the sense.
- Rejected: pt-BR/textus.md [27] — "habitavit in nobis" rendered "habitou entre nós" — "in nobis" in Jo 1:14 is properly rendered "entre nós"; the sense is the same, so this is not drift toward a familiar Bible wording.
- Rejected: pt-BR/textus.md [29] — "pela sua locução interna" could be read as the soul's speech — In context, "sua" follows "conhecimento de Deus" and points to God, which matches the source's *ipsius*.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos 37 parágrafos, das nove notas, do book.json e do diário; auditoria conferida, sem defeitos objetivos.
- Rejected: pt-BR/textus.md [2] — Verbo singular em “Toda dádiva ótima e todo dom perfeito vem”. — A concordância no singular é defensável com núcleos sinônimos; não constitui erro objetivo neste contexto.
