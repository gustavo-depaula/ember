# Diário de tradução — Conversas de Fénelon e do Sr. de Ramsay sobre a verdade da religião (pt-BR)

Fonte: fr-FR/, *Œuvres complètes de Fénelon*, Paris, Leroux et Jouby, 1851 (ed. Gosselin, Saint-Sulpice), t. 1, p. 218–230; OCR do archive.org.
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| M. de Cambrai / M. l'archevêque | o Sr. de Cambrai / o senhor arcebispo | Fénelon; nota do tradutor no ¶5 |
| M. de Meaux | o Sr. de Meaux | Bossuet; nota do tradutor no ¶45 |
| M. de Ramsai | o Sr. de Ramsay | grafia de `book.json` |
| Monseigneur | Monsenhor | vocativo de Ramsay a Fénelon |
| vous (Ramsay ↔ Fénelon) | o senhor | tratamento formal recíproco |
| vous (a Deus, ¶69) | vós | “Instruí-me… fazei-me…” |
| déisme / déiste | deísmo / deísta | OCR “disme” |
| catholicité | catolicismo | sentido de religião católica, não a nota de universalidade |
| pur amour | puro amor | doutrina das *Máximas* |
| le livre des Maximes | o livro das Máximas | sem itálico, como a fonte |
| sacrifice de l'esprit | sacrifício do espírito | |
| l'Être souverain / suprême / des êtres | o Ser soberano / supremo / dos seres | |
| la divinité | a divindade | minúscula, como a fonte |
| prestiges | ilusões | |
| supposés (fatos) | forjados | |
| législateur | legislador | |
| tolérantisme | tolerantismo | |
| dénouement (OCR “dévouement”) | desenlace | ¶68 e ¶69 |
| Celse, Porphyre, Julien l'Apostat, Plotin | Celso, Porfírio, Juliano, o Apóstata, Plotino | |
| Apollonius, Mahomet, Origène, Bayle | Apolônio, Maomé, Orígenes, Bayle | |

## Decisões

- Tratamento: o *vous* de cortesia entre Ramsay e Fénelon é vertido por “o senhor” nos dois sentidos, pois *tu* ou *vós* seriam impróprios ao registro; a oração a Deus no ¶69 usa *vós*.
- Diálogo: aspas “ ” em lugar das *guillemets*; parágrafos de fala continuada abrem com “ sem fechar o anterior, como no uso francês com ». Citações dentro da fala (¶34–36, ¶57) em ‘ ’.
- OCR: os erros de caracteres foram corrigidos pelo sentido (ex.: “pécheurs” → *pêcheurs*, pescadores, ¶57; “a ôté” → *a ajouté*, ¶27; “déterminent” → condicional, ¶32; “Dovée” → *noyée*, ¶30). Itálicos aparentes do OCR (¶15, ¶65, ¶67) não foram reproduzidos, pois a fonte em markdown não os marca.
- Chamadas de nota da fonte reduzidas a resíduos (“•)” no ¶20, ’ nos ¶33, ¶36, ¶57, “’.’” nos ¶41 e ¶67) foram omitidas; o marcador `[^1]` fica onde a fonte o pôs (¶42), embora a nota sirva à citação do ¶34–36.
- Notas de rodapé impressas no meio do texto (¶25, nota de Versalhes; ¶60, referência a Agostinho) e o cabeçalho corrente do ¶64 foram traduzidos no lugar, para manter um parágrafo por parágrafo; palavras partidas entre parágrafos (“con-/denado”, ¶34–36) mantêm a quebra. O número de página “225” no início do ¶65 foi suprimido como resíduo de OCR.
- Ornamentos e restos de OCR sem texto (¶4, ¶35, ¶72, ¶73) copiados tal qual, só para preservar o alinhamento.
- ¶75: “op. w\ cl xxii, n. 53 C4” do OCR lido como “cap. XIX e XXII, n. 53, 64” (*De libero arbitrio* III, 19, 53 e 22, 64); “Epist. cxciv ad Sixt.” → “Carta CXCIV, a Sisto”.
- ¶74 “Table des matières” → “Índice”.
- Notas do tradutor: [^2] (¶5) identifica o Sr. de Cambrai; [^3] (¶15) identifica as alusões bíblicas não citadas (Mateus 18:18; 28:20; 16:18; Lucas 10:16; 1 Timóteo 3:15), sem acrescentar referências ao texto; [^4] (¶19) a *Explicação das máximas dos santos* e a sua condenação em 1699; [^5] (¶45) Bossuet e o *Discurso sobre a história universal*; [^6] (¶68) Orígenes e Bayle.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of 75 paragraphs, the translator's notes and book.json; one defect: the reference to Augustine in footnote [^1] was misread from the OCR (n. 55-64 → 53, 64; cap. XX → XIX), corrected in the text and in the journal.
- `pt-BR/entretiens.md` [75]: “liv. III, cap. XX e XXII, n. 55-64;” → “liv. III, cap. XIX e XXII, n. 53, 64;” — the OCR reads “n. 53 C4”, which is two numbers, 53 and 64, not the range 55-64. The sentence quoted in ¶34–36 (“não te é imputado como culpa o que ignoras sem querer, mas o que negligencias procurar”) is De libero arbitrio III, 19, 53, so the chapter is XIX (OCR “w\”), not XX *(meaning)*
- `pt-BR/translation-journal.md`: ““n. 53 C4” do OCR lido como “n. 55-64” (*De libero arbitrio* III, 20–22)” → ““op. w\ cl xxii, n. 53 C4” do OCR lido como “cap. XIX e XXII, n. 53, 64” (*De libero arbitrio* III, 19, 53 e 22, 64)” — follows the corrected reading of the footnote in ¶75
- Rejected: pt-BR/entretiens.md (audit: unbalanced quotes) — opening “ without a closing ” in many paragraphs — continued speech across paragraphs, following the journal's decision; the closing marks fall where the speech ends
- Rejected: pt-BR/entretiens.md (audit: parentheses differ) — parentheses in the source missing from PT — these are OCR residues (“(|ue”, “i)lus”, “[)as”), not real parentheses; the real ones in ¶25 were kept
- Rejected: pt-BR/translation-journal.md Termos — audit: “vós” ×0 in pt-BR — the prayer in ¶69 uses vós imperatives (Instruí-me, fazei-me) without the pronoun; the row describes the form of address, which is correct
- Rejected: pt-BR/entretiens.md [23] — “até aos gênios mais filosóficos” for “génies même très-philosophiques” — a small difference in intensity; it does not change the sense
- Rejected: pt-BR/entretiens.md [10] — “da nossa seita” for “de sa secte” — the source shifts from “on” to “nous” within the same sentence; the PT keeps the first person throughout, which is coherent and does not change the meaning

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Lidos integralmente os 75 parágrafos, as notas do tradutor, o diário e book.json; conferidos os alertas mecânicos, sem novos defeitos objetivos.
- Rejected: pt-BR/entretiens.md [42] — “suposto um comércio com a divindade” poderia parecer uma hipótese, em vez de uma comunicação inventada. — “Supor” também admite o sentido de inventar ou alegar falsamente; o contexto permite essa leitura, correspondente ao francês.
