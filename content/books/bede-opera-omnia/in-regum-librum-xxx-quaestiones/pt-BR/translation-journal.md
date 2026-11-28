# Diário de tradução — Trinta Questões sobre o Livro dos Reis (pt-BR)

Fonte: la/, Quaestiones in libros Regum no Wikisource latino (Corpus Corporum, TEI da Patrologia Latina de Migne, segundo Giles).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | como nas obras irmãs |
| Nothelmus presbyter | presbítero Nothelm | forma de `book.json`; tratado por *tu* |
| Expositio / Incipit liber | Exposição / Começa o livro | |
| liber Regum | livro dos Reis | os quatro livros da Vulgata |
| Verba dierum | Palavras dos Dias | Crônicas; ver nota 1 |
| Paralipomenon | Paralipômenos | Crônicas; ver nota 1 |
| I Sam. / I Reg. | 1 Samuel | nas referências |
| II Sam. / II Reg. | 2 Samuel | |
| III Reg. / IV Reg. | 1 Reis / 2 Reis | |
| Paral. / Par. | Crônicas | nas referências |
| I Esd. | Esdras | |
| pontifex / summus sacerdos | pontífice / sumo sacerdote | |
| sancta sanctorum / sanctuarium / oraculum | Santo dos Santos / santuário / oráculo | |
| atrium / porticus / coenaculum | átrio / pórtico / andar (aposento superior) | |
| laquearia | forros | |
| vectes | varas | da arca |
| excelsa | altos | |
| terra repromissionis | terra da promessa | |
| symbolum | Símbolo | |
| Josephus / Antiquitates | Josefo / *Antiguidades* | |
| Hieronymus | São Jerônimo / Jerônimo | como na fonte |
| Joannes Constantinopolitanus episcopus | João, bispo de Constantinopla | São João Crisóstomo; nota 8 |
| Sedulius | Sedúlio | |
| liber Locorum | livro dos Lugares | Jerônimo; nota 7 |
| vetus editio / noster interpres | a antiga edição / o nosso tradutor | Vetus Latina / Jerônimo |
| Heli | Eli | |
| Cariathiarim | Cariat-Iarim | |
| Benadab | Ben-Adad | |
| Ahiel | Hiel | |
| Holda | Hulda | |
| Rapsaces | Rabsaces | |
| Tophet / Ennon / Gehennon / gehenna | Tofet / Enom / Geenom / geena | |
| Emath / Hemath | Emat | |
| Thyle | Tule | como em *Sobre os Tempos* |
| Scythae | citas | |
| Coelesyria / Syria Coele | Celessíria / Síria Cele | |
| clusor / inclusor | engastador | nota 9 |
| luriculae | *luriculae* | mantido; nota 5 |

## Decisões

- Números das questões em negrito inerte (`**1.**`), inclusive quando a fonte agrupa várias questões num só parágrafo; os agrupamentos da fonte foram mantidos.
- Referências da Vulgata convertidas para os nomes e a numeração portuguesa de livros (I Reg. → 1 Samuel, III Reg. → 1 Reis etc.), capítulo:versículo com dois-pontos.
- “(Rom. II)” corrigido para “Romanos 11”: erro evidente de leitura de XI na edição. “Filipenses 2” e os demais erros que podem ser do próprio Beda ficaram como na fonte.
- Cabeçalhos da q. 11 (“II Sam. VI”) e da q. 17 (“I Reg. XX”) mantidos como na fonte; notas do tradutor 4 e 6 indicam 1 Reis 6:2 e 1 Reis 20:10.
- Citações da Escritura entre aspas “ ” para separar lema e comentário; a fonte não as marca.
- Na q. 3, *septuaginta binos* e *viros* mantidos em latim, porque Beda discute a lição do códice.
- Na q. 28, o parêntese aberto antes de Sedúlio, que a fonte não fecha, foi fechado depois da citação.
- Na q. 30, a frase incompleta “Et quoniam … converti” foi vertida como afirmação completa.
- O parágrafo 20, “(no app”, é um fragmento truncado do arquivo-fonte, sem texto latino; foi mantido como está para conferência dos revisores.
- Notas do tradutor: 1 (Palavras dos Dias / Paralipômenos e numeração dos Reis), 2 (verso de Virgílio, *Eneida* 12, 84), 3 (*teredo* / *terere*), 4 (referência da q. 11), 5 (*luriculae*), 6 (referência da q. 17), 7 (livro dos Lugares), 8 (João Crisóstomo; Sedúlio e o jogo Elias/*hélios*), 9 (*inclusor*).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Leitura integral de u01.md [1–20], com notas, diário e book.json: dois defeitos minor (acento em ameníssimo; províncias no plural); as notas do tradutor conferem.
- `pt-BR/u01.md` [19]: “lugar amenissimo” → “lugar ameníssimo” — superlativo proparoxítono exige acento: ameníssimo
- `pt-BR/u01.md` [11]: “entre as demais riquezas da província” → “entre as demais riquezas das províncias” — fonte: inter alias provinciarum opes, plural
- Rejected: pt-BR/u01.md [19] — audit: repeated word “nos nos” — a repetição está só na fonte (nos negotiatores … nos artifices …); o PT não a contém
- Rejected: pt-BR/u01.md [6]–[19] — audit: emphasis markers and parentheses differ — o PT acrescenta números em negrito, latim e títulos em itálico e glosas como (*populus*), conforme as decisões do diário
- Rejected: pt-BR/u01.md [11] — “Às almas daqueles chama viventes … as destes” parece inverter horum/illorum — Beda usa horum para os justos, nomeados primeiro; “daqueles”/“destes” no PT aponta corretamente para justos/réprobos
- Rejected: pt-BR/u01.md [19] q. 27 — “ou sua filha” para “aut filium” — a Vulgata lê filiam; o segundo filium da edição é deslize evidente, e o PT dá o sentido correto
- Rejected: pt-BR/u01.md [20] — fragmento “(no app” — é idêntico à fonte e foi mantido de propósito, como registra o diário
- Rejected: pt-BR/u01.md [16] — “Filipenses 2” para Fl 1:23 — o diário já decidiu manter os erros que podem ser do próprio Beda

### Round 2 (codex, full read)
Verdict: 3 meaning-level, 0 minor. Leitura integral de u01.md [1–20], das nove notas, do diário e de book.json, com conferência do audit: três defeitos de sentido.
- `pt-BR/u01.md` [18]: “quem acaba de vestir a túnica” → “quem está prestes a vestir a túnica” — Induturus é particípio futuro: indica quem vai vestir a túnica, não quem acabou de vesti-la. *(meaning)*
- `pt-BR/u01.md` [18]: “aqueles que dentre os gentios se tinham feito israelitas havia pouco” → “os israelitas que haviam chegado recentemente de entre os gentios” — Qui de gentibus nuper advenerant Israelitae designa israelitas recém-chegados de entre os gentios, não gentios recém-convertidos. *(meaning)*
- `pt-BR/u01.md` [19]: “Quão bem, a brilhar à frente pela senda do céu fulgurante, convém a Elias” → “Quão bem a senda resplandecente do céu fulgurante convém a Elias” — Semita é o sujeito de convenit, qualificado por praelucens; a tradução transforma o sujeito em adjunto e deixa o verbo sem sujeito expresso. *(meaning)*

### Round 3 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral de u01.md [1–20], das nove notas, do diário, de book.json e da auditoria: um defeito de sentido.
- `pt-BR/u01.md` [13]: “e, atacando o leão no meio da neve, o feriu e matou.” → “e, no meio da neve, feriu e matou o leão que o atacara.” — O particípio depoente aggressum concorda com leonem: é o leão que ataca Banaías, não o contrário. *(meaning)*

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of u01.md [12]–[14] and their footnotes: the round 3 fix in [13] is correct and no new defects were found.
- Rejected: pt-BR/u01.md [13] — Check of the round 3 fix: “feriu e matou o leão que o atacara” for “aggressum mediis in nivibus percussit et interfecit leonem” — aggressum is accusative and agrees with leonem; the active sense of the deponent gives “the lion that had attacked him”. The fix is right and leaves the sentence and its neighbours intact.
- Rejected: pt-BR/u01.md [13] — “Porro” not translated in “A altura era de cento e vinte côvados” — Here porro is only a connective particle; leaving it out loses no content.
- Rejected: pt-BR/u01.md [12] — “Jesbaão” for Jesbaam, where some Bibles have “Jasobeão” — It follows Bede's Vulgate form and is a defensible choice of name form.
- Rejected: pt-BR/u01.md [12], [13], [14] — Audit flags: emphasis markers and parentheses differ — They come from the bold paragraph numbers, the italics for works and Latin, and the footnote markers. Round 1 already rejected these flags.
