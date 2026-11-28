# Diário de tradução — Terceiro Concílio de Constantinopla (680–681): textos originais (pt-BR)

Fonte: la/, Latin Wikisource, Concilium Constantinopolitanum III (texto de *Conciliorum Oecumenicorum Decreta*, Bolonha 1962, versão latina antiga).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Concilium Constantinopolitanum III | Terceiro Concílio de Constantinopla | Segundo o modelo “Primeiro Concílio de Latrão”. |
| sancta et universalis synodus / concilium | santo e universal sínodo / concílio | Conforme a fonte alterna *synodus* e *concilium*. |
| sancti ac probabiles patres | santos e aprovados Padres | Fórmula recorrente. |
| symbolum | símbolo | Credo. |
| voluntas / operatio | vontade / operação | Termos técnicos da controvérsia monotelita. |
| natura / persona / subsistentia | natureza / pessoa / subsistência | Hipóstase = *subsistentia* → “subsistência”. |
| inconfuse, inconvertibiliter, inseparabiliter, indivise | sem confusão, sem mudança, sem separação, sem divisão | Ordem da fonte conservada em cada ocorrência. |
| consubstantialis | consubstancial | |
| Dei genitrix | Mãe de Deus | *Theotokos*. |
| dispensatio / dispensativus | economia / segundo a economia | Economia da salvação. |
| deificatus | deificado | |
| perimere / peremptus | aniquilar / aniquilado | |
| suggestio | exposição | Relatório oficial dirigido ao imperador. |
| antiquae Romae papa | papa da antiga Roma | |
| regia urbs | cidade imperial | Constantinopla. |
| Agatho / Honorius / Leo | Agatão / Honório / Leão | |
| Sergius / Pyrrhus / Paulus / Petrus / Cyrus / Macarius / Stephanus | Sérgio / Pirro / Paulo / Pedro / Ciro / Macário / Estêvão | |
| Theodorus episcopus Pharan | Teodoro, bispo de Faran | Nota 1. |
| Apollinaris / Severus / Themistius | Apolinário / Severo / Temístio | |
| Arius / Macedonius / Nestorius / Eutyches / Dioscorus | Ário / Macedônio / Nestório / Êutiques / Dióscoro | |
| Theodorus Mopsuestenus / Origenes / Didymus / Evagrius / Theodoretus / Ibas / Maris | Teodoro de Mopsuéstia / Orígenes / Dídimo / Evágrio / Teodoreto / Ibas / Máris | |
| Athanasius / Cyrillus / Flavianus | Atanásio / Cirilo / Flaviano | |
| deiloquus Gregorius | Gregório, o Teólogo | Nota 2. |
| Nicaea / Ephesus / Chalcedon | Niceia / Éfeso / Calcedônia | |

## Decisões

- Citações bíblicas sem referência na fonte (João 8:12; João 14:27; Salmo 131(132):4; Mateus 18:20; João 6:38) ficam sem referência, traduzidas da redação latina.
- A digitalização não tem pontuação nem maiúsculas; a pontuação portuguesa foi restituída pelo sentido. Citações dos Padres entre aspas, como na fonte; as palavras de Cristo ficam sem aspas, também como na fonte.
- O parágrafo 2 (linha de título da coleção) foi traduzido, conservando as abreviaturas.
- *Suggestio* traduzida por “exposição”, para evitar o sentido moderno de “sugestão”.
- *Propugnator… expugnator* (par. 6): “defensor… debelador”, para manter o paralelismo.
- *Novisone* (par. 10): “com linguagem nova”.
- Nota do tradutor 1: Teodoro de Faran, nome pouco conhecido do leitor.
- Nota do tradutor 2: *deiloquus* como decalque de *theologos*, para identificar São Gregório Nazianzeno.
- Ambiguidade de *quem… appellavit* (par. 12: Leão ou Flaviano) mantida.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Leitura integral dos 22 parágrafos, das notas, do diário e do book.json. Um erro de sujeito no par. 13 (o símbolo é quem transmite), uma inferência não confirmável cortada da nota 1 e uma forma do diário que não ocorre na fonte.
- `pt-BR/ch001.md` [13]: “e nos transmitiu o símbolo dos santos Padres.” → “e o símbolo dos santos Padres nos transmitiu.” — Em 'sanctorum patrum nobis tradidit symbolum', symbolum é o sujeito de tradidit. O PT faz de Cristo o sujeito que transmite o símbolo. *(meaning)*
- `pt-BR/ch001.md`: “Seu bispo Teodoro esteve entre os primeiros a ensinar uma só operação em Cristo; por isso o concílio o nomeia em primeiro lugar.” → “Seu bispo Teodoro esteve entre os primeiros a ensinar uma só operação em Cristo.” — O motivo da ordem dos nomes é uma inferência que não se pode confirmar. A nota fica só com o fato certo.
- `pt-BR/translation-journal.md`: “| Theodorus Pharanita | Teodoro de Faran | Nota 1. |” → “| Theodorus episcopus Pharan | Teodoro, bispo de Faran | Nota 1. |” — A forma 'Pharanita' não ocorre na fonte, que diz 'Theodorum … qui fuerat episcopus Pharan'. O PT traz 'Teodoro, que fora bispo de Faran'.
- Rejected: pt-BR/ch001.md [9] — 'Sufficiebat' traduzido por 'Bastaria' — O imperfeito latino tem aqui valor irreal, e o condicional português o exprime corretamente.
- Rejected: pt-BR/ch001.md [21] — 'sapere' traduzido por 'professar' — No contexto de 'aliam fidem … sapere', 'professar' é uma escolha de estilo defensável.
- Rejected: book.json — 'the the' na descrição en-US — O campo está fora do escopo pt-BR desta revisão.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos 22 parágrafos em confronto com o latim, das duas notas, do diário e dos campos pt-BR de book.json; nenhum defeito objetivo encontrado.
- Rejected: pt-BR/ch001.md [18] — “O que é excelso da natureza divina” por “quod eximium est divinae naturae”. — Eximium admite o sentido de eminente ou excelso; a tradução conserva o contraste entre a dignidade divina e a condição da criatura.
