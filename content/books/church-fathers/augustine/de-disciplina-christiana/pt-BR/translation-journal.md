# Diário de tradução — A disciplina cristã (pt-BR)

Fonte: la/, texto dos Maurinos (Beneditinos de Saint-Maur, 1679-1700) impresso em Migne, Patrologia Latina, conforme augustinus.it.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| De disciplina christiana | A disciplina cristã | Título estabelecido nos metadados. |
| Aurelius Augustinus Hipponensis / Augustinus | Agostinho de Hipona / Agostinho | Conforme as obras irmãs. |
| Deus / Dominus / Christus | Deus / Senhor / Cristo | Conforme as obras irmãs. |
| disciplina / indisciplinatio | disciplina / indisciplina | Ensino e regra de vida; derivada de *discere* (nota 1). |
| domus disciplinae | casa da disciplina | Fórmula recorrente; designa a Igreja. |
| schola / magister / cathedra | escola / mestre; Mestre / cátedra | Maiúscula quando designa Cristo. |
| bene vivere / semper vivere / bene mori | viver bem / viver para sempre / morrer bem | Fórmulas estruturais do sermão. |
| merces bonae vitae | recompensa da vida boa | |
| proximus | próximo | |
| diligere / dilectio / amare / amor | amar / amor / amar / amor | O português não distingue os dois verbos. |
| caritas | caridade | Em 1.1, *caritas seminis*: “alto preço da semente”. |
| pecunia | dinheiro; *pecunia* | Conservada em latim na etimologia de 6.6 (nota 3). |
| avaritia / avarus / cupiditas | avareza / avarento / cobiça | |
| invidentia / superbia / humilitas | inveja / soberba / humildade | |
| iniquitas / peccatum | iniquidade / pecado | |
| saeculum | século | Conforme as obras irmãs. |
| cophinus | cesto | |
| natalitia | natalícios | Nota 6. |
| Apostolus | Apóstolo | Empregado absolutamente designa Paulo. |
| Adam / Eva / Abraham / Paulus | Adão / Eva / Abraão / Paulo | |
| Lex et Prophetae | a Lei e os Profetas | |

## Decisões

- Os números de seção (1.1, 2.2…) ficam como na fonte, sem negrito.
- A fonte não traz referências bíblicas (as notas da NBA foram suprimidas); nenhuma foi acrescentada no texto.
- Tratamento: *vós* para a assembleia; *tu* para o ouvinte singular interpelado e para o avarento.
- *Sursum cor* (5.5) traduzido “O coração ao alto”, no singular da fonte; nota 2 explica a alusão ao *Sursum corda*.
- “Absit, inquam” (12.13): traduzido com “digo”, na primeira pessoa de *inquam*.
- “Homini stanti lapsus invidisti” (7.7): *lapsus* refere-se ao diabo (“Caído, invejaste o homem que estava de pé”).
- *Compungatur* (9.9): “seja compungido”, que conserva em português o sentido de “picar” ligado aos espinhos.
- “Isti in scholam” (11.12): lido como “ivisti”, “foste à escola”.
- Notas do tradutor: 1 (*disciplina*/*discere* e eco do Eclesiástico 51); 2 (*Sursum corda*); 3 (*pecunia*/*pecus*); 4 (provérbios do avarento); 5 (*tundere* e o pavimento); 6 (*natalitia*).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of ch001 (20 paragraphs), footnotes, book.json and journal: translation faithful and complete; one Key Terms row lists a form (*invidia*) absent from the source.
- `pt-BR/translation-journal.md`: “| invidia; invidentia / superbia / humilitas | inveja / soberba / humildade | |” → “| invidentia / superbia / humilitas | inveja / soberba / humildade | |” — the form *invidia* does not occur in the source; only *invidentia* (7.7) and *invidi*
- Rejected: pt-BR/ch001.md [3], [4], [8], [12], [17] — emphasis-marker counts differ from the source — the source splits italics across a line break inside a quotation (e.g. *Simile est* *regnum*), and the translation merges them; in [8] the extra markers are the italicised Latin *pecunia*/*pecus*. Nothing is lost.
- Rejected: pt-BR/ch001.md [9] — “Desejo”: desejas aquilo com que nada perdes expands *Opto unde nihil perdas* — it is a defensible reading that takes *opto* as Augustine echoing the avaricious man's *opto* from 6.6; the sense is kept
- Rejected: pt-BR/ch001.md [5] — “Como, então, não se há de examinar” adds a negation to *Quomodo ergo discutiendus est* — it is a rhetorical question with the same force: the man must be examined
- Rejected: pt-BR/ch001.md [2] — “Apenas o cesto” for *Vix cophinus* — *apenas* also means “barely” in Portuguese, so the restrictive sense is kept
- Rejected: [^1] — citation of Eclesiástico 51 for “casa da disciplina” — the Vulgate Sir 51:31 reads *congregate vos in domum disciplinae*; the citation is correct

### Round 2 (codex, full read)
Verdict: 3 meaning-level, 1 minor. Leitura integral dos 20 parágrafos, das seis notas, dos metadados e do diário: três defeitos de sentido e um ajuste no diário.
- `pt-BR/ch001.md` [17]: ““Longe disso!”, dizes.” → ““Longe disso!”, digo.” — Inquam está na primeira pessoa: “digo”. A tradução atribui ao ouvinte uma fala que o latim atribui ao próprio pregador. *(meaning)*
- `pt-BR/ch001.md` [17]: “de modo algum te horrorizará” → “não te deve horrorizar de modo algum” — Non exhorreas é uma exortação a não se horrorizar, não uma previsão de que isso deixará de acontecer. *(meaning)*
- `pt-BR/ch001.md` [18]: “nada temos para semear” → “nada semearemos” — Habemus seminare exprime aqui ação futura, em paralelo com habemus esurire. O medo impede a semeadura; não faltam sementes. *(meaning)*
- `pt-BR/translation-journal.md`: “lido como objeção do ouvinte (“Longe disso!”, dizes), conforme o argumento que segue.” → “traduzido com “digo”, na primeira pessoa de *inquam*.” — A decisão registrada troca a pessoa verbal explícita no latim; deve acompanhar a correção do texto.
- Rejected: pt-BR/ch001.md [16] — “Por que temeis?” por quid timetis poderia parecer trocar o objeto pela causa do temor. — Quid também admite emprego adverbial causal; a pergunta é defensável no contexto da inevitabilidade da morte.

### Round 3 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral dos 20 parágrafos, das seis notas, dos metadados e do diário; encontrada uma identificação incorreta na nota 1.
- `pt-BR/ch001.md` [2]: “em que a Sabedoria chama os ignorantes à “casa da disciplina”” → “em que os ignorantes são chamados à “casa da disciplina”” — Na nota 1, o convite de Eclesiástico 51 é atribuído incorretamente à Sabedoria personificada; quem fala nessa passagem é o sábio. *(meaning)*

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [1]-[3] and notes 1-6: the round 3 correction to note 1 is right, and no new defects were found.
- Rejected: pt-BR/ch001.md [3] — *et quo vis securus ambula* is an imperative in Latin but is rendered inside the purpose clause (“e caminhar seguro para onde quiseres”) — Joining it to the clause keeps the sense, that the pearl lets one walk safely anywhere; this is a defensible syntactic choice, not a mistranslation
- Rejected: pt-BR/ch001.md [^1] — check of the round 3 fix: who issues the invitation in Sir 51 — Ben Sira speaks in the first person (*appropinquate ad me, indocti*); the new passive wording is accurate and grammatical
