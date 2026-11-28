# Diário de tradução — Espelho dos amantes do mundo (pt-BR)

Fonte: la/, *Doctoris Ecstatici D. Dionysii Cartusiani Opera Omnia*, tom. XXXIX (Monstrolii–Tornaci, 1896–1913).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dionysius Cartusianus | Dionísio, o Cartuxo | como no `book.json` |
| Speculum amatorum mundi | Espelho dos amantes do mundo | |
| amatores mundi / sæculi | amantes do mundo / do século | |
| sæculum | século | sentido de "mundo" |
| Christifidelis | fiel de Cristo | como em *Sobre a comunhão frequente* |
| pœnitentiam agere | fazer penitência | |
| via regia | estrada real | |
| districtum judicium | juízo rigoroso | |
| novissima | novíssimos | |
| festum / vigilia | festa / vigília | antítese do autor |
| terra promissionis | terra da promissão | |
| Glossa | a Glosa | |
| Vitaspatrum | Vidas dos Padres | como no irmão |
| Canonica (Joannis) | Epístola canônica | |
| Oratio dominica / Salutatio angelica | Oração dominical / Saudação angélica | |
| B. Bernardus / Bernardus | São Bernardo / Bernardo | título só onde a fonte o dá |
| B. Gregorius / Gregorius | bem-aventurado Gregório / Gregório | como no irmão |
| S. Augustinus / Augustinus | Santo Agostinho / Agostinho | idem |
| B. Hieronymus / Hieronymus | São Jerônimo / Jerônimo | |
| (B.) Joannes Chrysostomus | (São) João Crisóstomo | |
| S. Syncletica | Santa Sinclética | |
| S. Athanasius | Santo Atanásio | |
| Caleb / Josue / Moyses | Calebe / Josué / Moisés | |
| Ps. | Salmo | numeração da Vulgata mantida |

## Decisões

- Quebras de página do OCR mantidas como na fonte, um parágrafo por parágrafo: §6–7 (frase cortada, com a nota ¹ do editor no início do §7), §11–13 e §31–37 (linhas de referência soltas no meio da frase).
- Nota ¹ do editor (edições de Colônia) mantida no lugar da fonte; nomes dos impressores em forma latina.
- Abreviaturas corrompidas pelo OCR nas definições das notas corrigidas: "Cor. u, 9" → 1 Coríntios 2:9; "Iatth. vu," → Mateus 7:14; "uc." → Lucas; "id" → Ibid.; "Ibc." → Lucas; "cob." → Tiago; "Joann. II" → 1 João 2:15-17.
- Notas [^19]–[^22] ("sec. Hebr.") partidas pelo OCR: mantidas separadas ("segundo" / "o hebraico").
- Citações bíblicas traduzidas do latim do autor (p. ex. "se aproximará", futuro da Vulgata em Mateus 4:17); citações sem referência na fonte ficam sem referência.
- Tratamento *vós* a Deus (§19, §22, §31); *tu* ao "homem" interpelado.
- Notas do tradutor: [^37] Virgílio, *sic itur ad astra*; [^38] *homo de humo*, *limus de limo*; [^39] *cras, cras* e o corvo; [^40] símbolo *Quicumque*; [^41] Dritelmo (Beda).

## Review log

### Round 1 (claude, full read)
Verdict: 2 meaning-level, 5 minor. Read all 48 paragraphs of c001: five translator's notes lack markers in the text, a negation is lost in [5], and an ablative gerund is mistranslated as an imperative in [26].
- `pt-BR/c001.md` [5]: “não erremos e assim caiamos no abismo” → “não erremos nem caiamos assim no abismo” — the Latin 'non … erremus, et sic … incidamus' carries the negation over both verbs; as written, the Portuguese says it is fitting that we fall into the abyss *(meaning)*
- `pt-BR/c001.md` [26]: “e comparai-a com aquela mísera, maldita e crudelíssima turba dos condenados” → “e que nos junta àquela mísera, maldita e crudelíssima turba dos condenados” — 'componendo ad … turbam' is an ablative gerund describing the separation: being placed with the crowd of the damned. It is not a command to compare addressed to the viscera *(meaning)*
- `pt-BR/c001.md` [14]: “não é assim que se vai aos astros,” → “não é assim que se vai aos astros,[^37]” — translator's note [^37] is defined but has no marker in the text
- `pt-BR/c001.md` [15]: “lodo de lodo;” → “lodo de lodo;[^38]” — translator's note [^38] is defined but has no marker in the text
- `pt-BR/c001.md` [18]: “dizendo: Amanhã, amanhã.” → “dizendo: Amanhã, amanhã.[^39]” — translator's note [^39] is defined but has no marker in the text
- `pt-BR/c001.md` [23]: “no seu símbolo,” → “no seu símbolo,[^40]” — translator's note [^40] is defined but has no marker in the text
- `pt-BR/c001.md` [44]: “lê-se o seguinte exemplo.” → “lê-se o seguinte exemplo.[^41]” — translator's note [^41] is defined but has no marker in the text
- Rejected: pt-BR/c001.md [23] — audit: parentheses in 'Omnes (ait) nos' not kept — the parenthetical 'ait' is rendered as the incise ', diz,'; nothing is lost, and the same device is used for 'inquit' elsewhere
- Rejected: pt-BR/translation-journal.md (Termos) — audit: 'fiel de Cristo' ×0 — both occurrences of Christifideles are plural and are rendered 'fiéis de Cristo' in [7] and [21], which matches the row
- Rejected: pt-BR/c001.md [37]–[41] notes — facts in the translator's notes — checked and correct: Aeneid IX 641; Gn 2:7 'de limo terræ'; Gn 8:6-12; the Quicumque, Latin West, 5th century; Drythelm in Bede HE V 12
- Rejected: pt-BR/c001.md [8] — 'É buscado' in the masculine for 'via' — it agrees with 'caminho', the word used for 'via' in the Matthew quotation just before

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Lidos os 48 parágrafos, as notas, o diário e os metadados; encontrado um defeito de sentido. Os dois apontamentos mecânicos permanecem corretamente rejeitados.
- `pt-BR/c001.md` [18]: “e retidos para sempre nos pecados” → “e retidos até o fim nos pecados” — Finaliter indica a permanência nos pecados até o fim da vida; não significa «para sempre», duração expressa por æternaliter na oração anterior. *(meaning)*
- Rejected: pt-BR/c001.md [41] — «Sozinho dentre todos os condenados» poderia deixar de expressar que o demônio suportaria as penas de todos. — O genitivo omnium damnatorum admite ligação partitiva com solus; a leitura adotada é gramaticalmente defensável.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c001 [17]–[19] and note [^39]: the round-2 fix (finaliter → “até o fim”) is correct, and no new defects were found.
- Rejected: pt-BR/c001.md [18] — “Desviam o rosto para não ver até o fim” for “ne videant in finem” could read as “para não ver o fim” — “in finem” is open between “até o fim” and “o fim”; the rendering is literal and defensible
- Rejected: pt-BR/c001.md [19] — “sine medio” rendered as “todos” in “eu os deveria ter gasto todos no louvor de Deus” — the sense of “without interruption, wholly” is kept; this is a style choice
- Rejected: pt-BR/c001.md [23]; journal Termos — audit flags: lost parenthesis; “fiel de cristo” ×0 — already rejected in round 1 with reasons; no new argument
