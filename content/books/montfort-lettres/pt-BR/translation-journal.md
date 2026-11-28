# Diário de tradução — Cartas escolhidas e Testamento (pt-BR)

Fonte: fr-FR/, C. Pauvert, *Vie du vénérable Louis-Marie Grignion de Montfort*, Poitiers: Oudin, 1875 (OCR do archive.org; cartas e Testamento extraídos da narrativa).
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| Saint Louis-Marie Grignion de Montfort | São Luís Maria Grignion de Montfort | Forma do autor no corpus; na assinatura “Louis Grignion”, “Luís Grignion”. |
| Louise (sa sœur) | Luísa | Conforme a descrição do livro. |
| Le pur amour de Dieu règne dans nos cœurs | Reine o puro amor de Deus em nossos corações | Saudação habitual de Montfort, vertida como voto. |
| esclave (indigne) de Jésus en Marie | escravo (indigno) de Jesus em Maria | Fórmula da santa escravidão. |
| Dieu seul | Deus só | Lema de Montfort. |
| divine Providence | divina Providência | |
| très-sainte Vierge / sainte Vierge | Santíssima Virgem / Santa Virgem | Convenção dos trabalhos próximos. |
| Notre-Seigneur | Nosso Senhor | |
| Très-Saint-Sacrement / Saint-Sacrement | Santíssimo Sacramento | |
| filles du Saint-Sacrement / religieuse du Saint-Sacrement | filhas do Santíssimo Sacramento / religiosa do Santíssimo Sacramento | Beneditinas do Santíssimo Sacramento (Rambervillers). |
| victime / adoratrice | vítima / adoradora | Vocabulário da vida reparadora. |
| supplément | suplemento | Ver nota do tradutor [^2] das cartas. |
| Monseigneur / Mgr l’évêque | o senhor bispo | “Monsenhor” teria em pt-BR outro sentido. |
| M. / Monsieur | Sr. / Senhor | |
| Père (Léchassier) | Padre | Diretor espiritual. |
| faire le catéchisme | dar o catecismo | |
| prône | prédica | Sermão paroquial da missa dominical. |
| discipline / ceinture de crin | disciplina / cinto de crina | Instrumentos de penitência. |
| hôpital général | hospital geral | Instituição de assistência aos pobres, não só aos doentes. |
| libertins | libertinos | |
| oraison mentale / prière vocale | oração mental / oração vocal | |
| chapelet / Rosaire | terço / Rosário | |
| Communauté du Saint-Esprit | Comunidade do Espírito Santo | Os futuros Irmãos de São Gabriel e missionários montfortinos. |
| livres / écus | libras / escudos | Moedas do Antigo Regime. |
| boutique | loja | Venda de livros e objetos de devoção nas missões. |

## Decisões

- Tratamento: ao Sr. Léchassier, “o senhor” (vouvoiement de respeito a um diretor); à irmã Luísa, “vós”, para preservar o contraste com o “tu” do espírito maligno na carta da doença.
- Erros evidentes do OCR corrigidos sem marca: “M. Évoque” → Lévêque; “balles” → halles (“mercado coberto”); “intérieurs” → inférieurs (“subordinados”); “aidant sa cause” → plaidant (“defendendo”); “profanent” → profanant; “n’y outre pas” → n’y entrez pas; “n’aie pas raison” → n’ai-je pas raison (pergunta); “au amis de Dieu” lido como “aux mains de Dieu”; “Youvant/Voyant” → Vouvant; “l’Unis” → Aunis; “Mulet” → Mulot; “Volpïliere” → Volpilière; caracteres soltos (“»” no fim do §13, “v” na assinatura do §41) omitidos.
- *tota fides sufficit* corrigido para *sola fides sufficit*: a glosa francesa (“la seule foi suffit”) e o verso do *Pange lingua* confirmam erro do OCR.
- “à la Arrache” e “M. de la Brûler” mantidos como estão: provável deturpação do OCR, mas sem certeza da forma correta.
- Contemporâneos menores (Léchassier, Lévêque, des Jonchères, Ludugé, Brenier, de la Poype, Mulot, os irmãos Nicolas, Philippe, Louis, Gabriel, e Jacques, Jean, Mathurin) conservam a forma francesa; só Montfort e a irmã Luísa recebem forma portuguesa.
- “je ne jeûne point” (§20 das cartas) traduzido literalmente (“não jejuo”), como na leitura de Pauvert.
- A quebra de parágrafo no meio da frase entre §30 e §31 das cartas foi mantida, por fidelidade à numeração da fonte.
- O §7 do Testamento é um fragmento truncado da narrativa de Pauvert; traduzido tal como está, sem completar.
- Notas do tradutor: cartas [^1] *scolastique* (dignidade capitular); [^2] *supplément*; [^3] verso do *Pange lingua*. Testamento [^1] *boisselée*.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Read all 54 paragraphs of the letters and 7 of the Testament, plus notes, journal and book.json; found one added phrase and one untranslated M. in the description, both minor.
- `pt-BR/lettres-choisies.md` [45]: “pois ela se tornaria para vós a porta do inferno” → “pois ela se tornaria a porta do inferno” — source: «car elle deviendrait la porte de l’enfer»; «para vós» is not in the source
- `book.json`: “a seu diretor M. Léchassier” → “a seu diretor, o Sr. Léchassier” — Key Terms renders M. as Sr.; the text uses «Sr. Léchassier» throughout
- Rejected: pt-BR/lettres-choisies.md [18], [29], [32], [52] — audit: parentheses differ — the source parentheses are OCR garbage («({lie» = que, «(pi’» = qu’, «(lc<» = des, «(h»» = de); the real parentheses are kept
- Rejected: pt-BR/lettres-choisies.md [52] — audit: emphasis markers differ — italics mark the retained Latin *sola fides sufficit*, as the house rules require
- Rejected: pt-BR/testament.md [2], [3] — audit: unbalanced quotes — the source opens each paragraph with « and never closes it; the translation mirrors this with “
- Rejected: pt-BR/lettres-choisies.md [49] — signature «Votre frère, Montfort» merged into the closing sentence — this is a natural reading of the closing formula «pour moi qui suis en Jésus-Christ et Marie, votre frère»; nothing is lost
- Rejected: pt-BR/lettres-choisies.md [52] — «se não como vosso irmão» might need to be «senão» — it is a conditional (if not … at least …), so «se não» is correct
- Rejected: pt-BR/lettres-choisies.md [28] — «denier» rendered as «centavo» — an idiomatic equivalent for «not a penny»; a defensible choice

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 1 minor. Lidos os 54 parágrafos das cartas e os 7 do Testamento, todas as notas, o diário, book.json e os alertas: dois defeitos de sentido e um de pontuação.
- `pt-BR/lettres-choisies.md` [8]: “Reconheço que não depende do Sr. Lévêque que a regra seja observada” → “Reconheço que, se a regra não é observada, não é por culpa do Sr. Lévêque” — A construção francesa «il ne tient pas à… que… ne» isenta Lévêque da responsabilidade pela inobservância; não afirma que a observância independe dele. *(meaning)*
- `pt-BR/testament.md` [3]: “pela senhora tenente de Vouvant” → “pela esposa do tenente de Vouvant” — No uso histórico francês desta passagem, «Mme la lieutenante» designa a esposa do tenente, não uma mulher que ocupa esse posto. *(meaning)*
- `book.json`: “a seu diretor, o Sr. Léchassier e à sua irmã Luísa” → “a seu diretor, o Sr. Léchassier, e à sua irmã Luísa” — Falta a vírgula que fecha o aposto «o Sr. Léchassier».
- Rejected: pt-BR/lettres-choisies.md — nota [^2] — A nota sobre «supplément» poderia ser mera repetição do texto. — Ela explica o sentido contextual do termo pouco transparente «suplemento», conservado na tradução; tem função lexical.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of lettres-choisies [7–9] and testament [2–4] with notes and book.json: the three prior fixes are correct and no new defects were found.
- Rejected: pt-BR/lettres-choisies.md [8] — Check the new rendering of «il ne tient pas à M. Lévêque que la règle ne soit observée» — «il ne tient pas à X que… ne…» means the failure is not X's doing. «se a regra não é observada, não é por culpa do Sr. Lévêque» says that, and fits the next clause «ele faz o que pode».
- Rejected: pt-BR/testament.md [3] — Check «esposa do tenente de Vouvant» for «Mme la lieutenante de Voyant» — In Ancien Régime usage «la lieutenante» is the lieutenant's wife. «Voyant» is an OCR slip for Vouvant, which the same paragraph names.
- Rejected: book.json — Check the comma added after «o Sr. Léchassier» — It closes the appositive; the sentence is now correct.
- Rejected: pt-BR/testament.md [3] — «La Arrache», «Sr. Bonn» kept as in the source — These may be OCR forms, but the source cannot be corrected or the names identified with certainty. Keeping them is correct.
