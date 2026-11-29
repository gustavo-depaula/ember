# Diário de tradução — Testamento de Fénelon (pt-BR)

Fonte: fr-FR/, *Œuvres complètes de Fénelon*, Paris, Leroux et Jouby, 1851 (ed. Gosselin, Saint-Sulpice), tomo 10; OCR do archive.org.
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| Testament | Testamento | |
| Codicille | Codicilo | |
| exécuteur testamentaire | testamenteiro | "executor do presente testamento" em ¶12, onde a fonte diz *exécuteur du présent testament* |
| héritier universel | herdeiro universal | |
| succession | herança | |
| Eglise catholique, apostolique et Romaine | Igreja Católica, Apostólica e Romana | |
| siège apostolique / saint siège apostolique | Sé Apostólica / Santa Sé Apostólica | |
| caractère épiscopal | caráter episcopal | |
| Explication des Maximes des Saints | *Explicação das Máximas dos Santos* | título em itálico |
| trouble involontaire | “perturbação involuntária” | entre aspas, como termo citado |
| le pape Innocent XII | o papa Inocêncio XII | |
| église métropolitaine | igreja metropolitana | |
| rétributions des prêtres qui diront des messes | espórtulas dos sacerdotes que celebrarem missas | |
| domestique / gages | criado / salário | |
| abbé | abade | título de cortesia de clérigo secular, como no francês da época |
| prêtre | presbítero (¶18, ato notarial); sacerdote (¶8) | |
| chanoine et écolâtre | cônego e mestre-escola | ver Decisões |
| notaire royal | notário régio | |
| Archevêque-Duc de Cambrai | Arcebispo-Duque de Cambrai | |
| Cambrai | Cambrai | |
| François (assinatura e nomes próprios) | François | nomes de pessoas francesas mantidos, como o nome do autor em `book.json` |

## Decisões

- **Erros de OCR corrigidos tacitamente:** ¶2 "\M:UE … SAINT-ESPHIT" → "PAI … ESPÍRITO SANTO"; ¶3 "eu l'état oùelle est d'oidiuairc … uie … jette" → "en l'état où elle est d'ordinaire … me … cette"; ¶4 "songe" → "songeai", "lis imprimer" → "fis imprimer", "Jésus-(Mu-ist" → "Jésus-Christ", "Innocent Xil" → "Innocent XII"; ¶5 "nôtre pas" → "n'être pas"; ¶10 "ils" → "fils", "coujuie" → "comme"; ¶12 "(jni", "fjui", "note'c", "ne refuseront par" → "qui", "qui", "notre", "ne refuseront pas"; ¶18 "samt", "dénonmie" → "saint", "dénomme"; ¶19 "Sùjné" → "Signé".
- **¶7** "lY." é o numeral romano IV mal lido pelo OCR; traduzido "IV.". A fonte não traz os numerais I–III nem os de ¶3–6; nada foi acrescentado.
- **¶12, ¶18** A fonte traz "abbé de Chanter" duas vezes; trata-se do abade de Chanterac (Gabriel de La Cropte de Chanterac), parente e conselheiro de Fénelon. O nome foi restituído como "Chanterac", supondo-se perda do final na limpeza do OCR.
- **¶19** "r. HOUSEAU": a inicial do notário é incerta no OCR; mantida como "R.".
- **¶20** Linha de lixo de OCR (provável filete ornamental de fim de peça). Vertida como separador `* * *` para manter a correspondência de parágrafos.
- **¶4** Nota do tradutor [^1] sobre a *Explication des Maximes des Saints* e sua condenação pelo breve *Cum alias* (12 de março de 1699), contexto que o texto supõe conhecido.
- **¶18** Nota do tradutor [^2] sobre *écolâtre*, traduzido pelo termo português tradicional "mestre-escola", dignidade capitular pouco conhecida hoje.
- **¶16, ¶18** A assinatura "FRANÇOIS" e os nomes François de Salignac etc. ficam em francês, como o nome do autor no `book.json`.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of all 20 paragraphs and both footnotes against fr-FR: faithful and complete; one garbled Key Terms row in the journal fixed.
- `pt-BR/translation-journal.md`: “| héritier universel | herdeiro universel → herdeiro universal | |” → “| héritier universel | herdeiro universal | |” — the Português column holds a leftover correction trail; the text (¶10) uses "herdeiro universal"
- Rejected: pt-BR/01-testament.md [4] — audit: emphasis and parentheses differ — the italics are the work's title (journal decision); the source parenthesis is OCR debris in "Jésus-(Mu-ist"
- Rejected: pt-BR/01-testament.md [12] — audit: parentheses differ — the source parenthesis is OCR debris in "(jni" (qui)
- Rejected: pt-BR/01-testament.md [20] — audit: emphasis markers differ — the source line is OCR garbage; the `* * *` separator is a decision recorded in the journal
- Rejected: pt-BR/01-testament.md [12], [14] — "Espero que … não recusarão / abençoará" uses the indicative after "esperar que" — the future indicative after "esperar que" expressing confident expectation is accepted in classical and normative Portuguese, and it matches the source
- Rejected: pt-BR/01-testament.md [4] — "enquanto me foi lícito" for "pendant qu'il m'a été libre" — the sense (while it was permitted, before the condemnation) is preserved
- Rejected: pt-BR/01-testament.md footnote [^1] — check the facts of the note — *Cum alias*, 12 March 1699, 23 propositions, and Fénelon's prompt submission by a pastoral mandate are all correct
- Rejected: pt-BR/01-testament.md [12], [18] — "Chanter" restored as "Chanterac" — the restoration is correct: Gabriel de La Cropte de Chanterac, Fénelon's relative and vicar general

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Lidos os 20 parágrafos, as duas notas, o diário e os metadados; encontrada uma data de composição incorreta em book.json.
- `book.json`: “"composed": "1713"” → “"composed": "1705"” — O testamento está expressamente datado de 5 de maio de 1705 no ¶15; o codicilo é de 1715. Nenhuma dessas datas corresponde a 1713. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 1 minor. Delta read: the book.json composition-date fix to 1705 is correct; one duplicated volume number removed from the source edition string.
- `book.json`: “tome 10, tome 10; archive.org OCR” → “tome 10; archive.org OCR” — the volume is stated twice in the source edition string; a duplication slip
- Rejected: book.json composed — verify the round-2 change 1713 → 1705 — the will is dated 5 May 1705 (¶15); the codicil of 1715 does not make the work's composition 1713; the change is correct

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read: the book.json edition-string fix is correct; the other book.json pt-BR fields and the audit flags have no new defect.
- Rejected: book.json sources[0].edition — verify the round-3 change “tome 10, tome 10” → “tome 10” — the volume now appears once and matches the journal header (tomo 10); the change is correct
- Rejected: book.json sources[0].url — the URL “https://archive.org/details/” has no item identifier — the right identifier cannot be confirmed from the material given; a guessed one would be worse than none
- Rejected: pt-BR/01-testament.md [4], [12], [20] — audit: emphasis markers and parentheses differ — already rejected in round 1 (italic work title, OCR debris in the source, journal-recorded separator); no new argument, and no paragraph changed
