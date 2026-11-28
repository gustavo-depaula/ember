# Diário de tradução — Atos de Barnabé (pt-BR)

Fonte: en-US/, tradução de Alexander Walker, Ante-Nicene Fathers, vol. 8 (1886), revista para New Advent por Kevin Knight.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Acts of Barnabas | Atos de Barnabé | Título do livro e do capítulo. |
| Apocrypha | Apócrifos | Conforme os livros irmãos. |
| The Journeyings and Martyrdom of St. Barnabas the Apostle | Viagens e martírio de São Barnabé, Apóstolo | |
| Barnabas / Paul / John / Mark / Silas | Barnabé / Paulo / João / Marcos / Silas | |
| Matthew / Lucius | Mateus / Lúcio | |
| Lord / Lord Jesus / Holy Spirit (Ghost) | Senhor / Senhor Jesus / Espírito Santo | Conforme os livros irmãos. |
| Father, and Son, and Holy Ghost | (em nome) do Pai e do Filho e do Espírito Santo | Fórmula batismal (par. 11 e 22). |
| Jews / Greeks / Jebusite(s) | judeus / gregos / jebuseu(s) | |
| temple servant | servidor do templo | |
| sealed (to be a bishop) | selado | Mantido o termo da fonte. |
| Cyrillus / Jupiter / Apollo / Nero | Cirilo / Júpiter / Apolo / Nero | |
| Barjesus | Barjesus | Forma de Atos 13:6. |
| Timon / Ariston / Rhodon | Timão / Aristão / Ródon | |
| Euphemus / Stephanus / Aristoclianus / Hypatius | Eufemo / Estêvão / Aristocliano / Hipácio | |
| Heracleius / Heracleides | Heracleio / Heráclides | |
| Iconium / Seleucia / Perga of Pamphylia / Antioch / Cyrene | Icônio / Selêucia / Perge da Panfília / Antioquia / Cirene | |
| Laodiceia / Corasium / Isauria / Pityusa / Aconesiæ / Anemurium | Laodiceia / Corásio / Isáuria / Pitiusa / Aconésias / Anemúrio | |
| Cyprus / Crommyacita / Lapithus / Lampadistus / Tamasus / Citium | Chipre / Cromiácita / Lápito / Lampadisto / Tamaso / Cítio | |
| Chionodes / Old Paphos / Paphos / Curium / Amathus / Salamis | Quionodes / Pafos Velha / Pafos / Cúrio / Amatunte / Salamina | |
| Biblia / Ledrians / Limnes / Alexandria | Biblia / lédrios / Limnes / Alexandria | |

## Decisões

- Tratamento: *tu* entre Paulo, Barnabé e João Marcos, e dos gregos a Barnabé; *vós* de Barnabé aos dois gregos.
- O parágrafo 4 começa por uma frase sem verbo principal na fonte; mantido o anacoluto da fonte apenas em parte, desdobrando-o em duas orações para clareza, sem acrescentar conteúdo.
- A referência solta “Acts 15:39” no meio do parágrafo 8 é da fonte; mantida no mesmo lugar como “Atos 15:39”.
- Falas sem aspas, introduzidas por dois-pontos, como na fonte.
- “Biblia” (lugar em Salamina) fica sem acento, para não ser lido como “Bíblia”.
- “Low women” traduzido por “mulheres de má vida”.
- Nota do tradutor [^1] (par. 7): “gave repentance on my knees” reflete o grego *metánoia*, que designa também a prostração penitencial.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Read all 23 paragraphs and the footnote against en-US; the text is clean, and one journal Key Terms row is corrected.
- `pt-BR/translation-journal.md`: “| Father, and Son, and Holy Ghost | Pai e Filho e Espírito Santo | Fórmula batismal. |” → “| Father, and Son, and Holy Ghost | (em nome) do Pai e do Filho e do Espírito Santo | Fórmula batismal (par. 11 e 22). |” — the row's form occurs 0 times; the text uses the contracted formula 'do Pai e do Filho e do Espírito Santo' in [11] and [22]
- Rejected: pt-BR/ch001.md [11], [22] — Formula 'em nome do Pai e do Filho e do Espírito Santo' adds articles absent from the source — this is the standard Portuguese wording of the formula and does not change the sense; only the journal row needed fixing
- Rejected: pt-BR/ch001.md [5] — 'Moreover' not rendered before 'Quanto ao servo' — 'Quanto ao' already marks the shift of topic; no content is lost
- Rejected: pt-BR/ch001.md [^1] — Translator's note links 'gave repentance' to Greek metánoia as prostration — metánoia as the penitential prostration is an established Byzantine usage, and the note hedges with 'provavelmente'
- Rejected: pt-BR/ch001.md [20] — 'Mas eu, ... chegamos' breaks subject agreement — the same anacoluthon is in the source ('But I, ... we came')
- Rejected: Mechanical audit, 'father' ×6 — Key Terms coverage of 'father' — 'Father Paul' and the vocative 'father' are rendered 'pai' consistently, and the Trinitarian 'Father' as 'Pai'

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 1 minor. Lidos os 23 parágrafos, a nota do tradutor, book.json e o diário; encontrados um defeito de sentido e um de construção gramatical.
- `pt-BR/ch001.md` [15]: “reconheceu Barnabé, por ter estado antes com Paulo.” → “reconheceu Barnabé como aquele que antes estivera com Paulo.” — A fonte identifica Barnabé como quem estivera com Paulo; a oração causal portuguesa atribui essa companhia a Barjesus. *(meaning)*
- `pt-BR/ch001.md` [18]: “pois ninguém nos recebeu, a não ser que descansamos uma hora” → “pois ninguém nos recebeu; apenas descansamos uma hora” — “A não ser que descansamos” emprega inadequadamente uma locução condicional para introduzir o fato excepcional relatado pela fonte.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Checked the two round-2 fixes in ch001 [15] and [18] against the source, and they are correct. Reread paragraphs [14]–[19] and the footnote, with no defects found.
- Rejected: pt-BR/ch001.md [18] — Two semicolons in a row ('pés; pois ninguém nos recebeu; apenas descansamos') — This is valid punctuation. The second clause is the exception the source states, and the sense is clear.
- Rejected: pt-BR/ch001.md [16] — 'E encontramos que se realizava' reads as calqued from 'we found that' — The construction is grammatical and keeps the meaning; it is a matter of style.
- Rejected: pt-BR/ch001.md [14] — The placement of 'além dele' (in addition to Timon) is loose — It follows the source's 'in addition to whom'. The antecedent Timão can be recovered from the preceding clause.
