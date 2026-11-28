# Diário de tradução — Poesias (versão inglesa de Henry Phillips) (pt-BR)

Fonte: en-US/, *Poems from the Spanish of Fra Luis Ponce de León*, trad. Henry Phillips Jr., Filadélfia, impressão particular, 1883 (OCR do archive.org).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| The Ascension | A Ascensão | título |
| Ode to Avarice | Ode à avareza | título |
| Noche serena / Cuándo será / Vida descansada | idem | títulos espanhóis mantidos, como na descrição pt-BR do book.json |
| The Prophecy of the Tagus | A Profecia do Tejo | poema contido em `vida-descansada.md` |
| pastor saint | pastor santo | Cristo, na Ascensão |
| Empyrean | Empíreo | |
| Heaven / heaven | Céu / céu | maiúscula da fonte |
| Truth / Fate / Providence | Verdade / Destino / Providência | maiúscula da fonte |
| welkin | firmamento | |
| bark | barca | |
| King Rodrick / Roderic | rei Rodrigo | |
| Cava | Cava | Florinda, “la Cava” |
| the injured Count | o Conde ofendido | o conde Julião |
| Tagus / Ebro / Betis | Tejo / Ebro / Bétis | |
| Cadiz / Lusitania / Afric | Cádis / Lusitânia / África | |
| Goths / Moors / Paynim / Mahomet | godos / mouros / pagão / Maomé | |
| Eolus / Neptune / Mars / Jupiter / Saturn / Venus | Éolo / Netuno / Marte / Júpiter / Saturno / Vênus | |
| Pleiads / Sirius | Plêiades / Sírio | |
| Tantalus | Tântalo | |
| Molucca | Molucas | |
| Camoens | Camões | |
| my Philip | meu Filipe | Felipe Ruiz |

## Decisões

- Traduz-se a versão inglesa de Phillips, não o original espanhol: verso livre, verso a verso, mesmo número de linhas e de estrofes, sem tentar reproduzir as rimas. Quebras de linha com dois espaços finais, como na fonte.
- Tratamento: o “thou” minúsculo dirigido a Cristo na Ascensão vira *tu*, como no original espanhol (“¿Y dejas, Pastor santo…”); “ye mortals” em Noche serena vira *vós*; Felipe Ruiz e o rei Rodrigo, *tu*.
- Ascensão ¶3: “Whence speed they… How rich they sail away” mantém a 3.ª pessoa da fonte (as nuvens), sem apóstrofe.
- Erros de OCR corrigidos em silêncio na pontuação: “reignj?” (Noche serena ¶2, lido como exclamação), “ope*”, “losst” (¶4), “foam \” (Ode ¶2), “glory' 11”, espaços antes de “?”, “!”, “;”.
- Cabeçalhos correntes e números de página do OCR mantidos como parágrafos, para conservar a contagem: “io POEMS FROM THE SPANISH” → “10 POEMAS DO ESPANHOL”, “IQ” → “19”, “2o POEMS…” → “20 POEMAS DO ESPANHOL”, com os números corrigidos. O ruído “CV2 / CO / CV2”, “CO” e “♦rf” (Ode à avareza ¶4–6) fica como está.
- “A Profecia do Tejo”: o asterisco da fonte e a nota de Phillips (¶8) mantidos como na fonte, unidos numa só linha. “Spirit of the Cape” → “Espírito do Cabo” (o Adamastor de Camões), sem nota.
- “Of Constantine” (Vida descansada ¶10) → “De Constantino”, como na fonte, sem identificar o lugar.
- Notas do tradutor: Ode à avareza [^1] (Felipe Ruiz; o “Capitão de Roma” como Crasso, dito “ao que parece”); Vida descansada [^1] (lenda de Rodrigo, Cava e o conde Julião).

## Review log

### Round 1 (claude, full read)
Verdict: 2 meaning-level, 1 minor. Full read of all five poems: two cases of 'jamais' reversing 'ever' (meaning) and one wrong location in a translator's note (minor); rest clean.
- `pt-BR/cuando-sera.md` [2]: “Tudo o que pode ser ou jamais foi,” → “Tudo o que pode ser ou já foi,” — source 'or e'er has been' means 'or ever was'; in a declarative clause 'jamais foi' reads 'never was' and reverses the sense *(meaning)*
- `pt-BR/noche-serena.md` [4]: “De tudo o que foi, ou é, ou jamais será?” → “De tudo o que foi, ou é, ou há de ser?” — source 'or e'er shall be' means 'or ever will be'; 'jamais será' reads 'never will be' *(meaning)*
- `pt-BR/vida-descansada.md` [7]: “É esse o “Conde ofendido” da estrofe seguinte.” → “É esse o “Conde ofendido” que aparece mais adiante.” — the 'injured Count' is in the third stanza of ¶10, not in the stanza that follows the note's marker
- Rejected: pt-BR/noche-serena.md [4] — audit: emphasis marker in source missing in PT — the source asterisk is OCR noise in 'ope*', which the journal records as corrected
- Rejected: pt-BR/vida-descansada.md [7] — 'Sobre a qual jamais brilhou o sol' could read as 'never' — it follows the superlative 'a mais bela', where 'jamais' as 'ever' is idiomatic
- Rejected: pt-BR/vida-descansada.md [13] — 'vestido de pesada cota de malha' attributes the armour to the king rather than to the foes — the English is ambiguous, so the choice is defensible
- Rejected: pt-BR/ode-to-avarice.md [^1] — identification of Crassus and the molten-gold tradition — the note is hedged ('parece ser') and the stated facts (Parthians, 53 a.C., the legend of molten gold) are correct

### Round 2 (codex, full read)
Verdict: 3 meaning-level, 0 minor. Leitura integral dos cinco poemas, notas, book.json e diário, com conferência do alerta mecânico: três defeitos de sentido.
- `pt-BR/ascension.md` [3]: “Para onde correm com tal presa?” → “De onde partem velozes com tal presa?” — A fonte diz “Whence”, que pergunta pela origem, não pelo destino. *(meaning)*
- `pt-BR/vida-descansada.md` [4]: “Apressa-se em precipitada corrida para o fluxo do rio.” → “Apressa em precipitada corrida o fluxo do rio.” — Em “hastes the river's flow”, a fonte acelera o fluxo do rio; não corre em direção a ele. *(meaning)*
- `pt-BR/vida-descansada.md` [12]: “Pelo través, para os impelir na sua rota;” → “A ré do través, para os impelir na sua rota;” — “Abaft the beam” indica uma direção a ré do través, não pelo través. *(meaning)*

### Round 3 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral dos cinco poemas, notas, book.json e diário, com conferência do alerta mecânico: uma divergência terminológica menor.
- `pt-BR/cuando-sera.md` [3]: “Que açoitam os céus e sobem ao firmamento,” → “Que açoitam os céus e sobem ao céu,” — A tabela de termos estabelece «heaven» → «céu»; «firmamento» preserva o sentido, mas diverge dessa decisão.

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of cuando-sera.md [2]-[4]: the céu fix is right and the paragraphs have no defects.
- Rejected: pt-BR/cuando-sera.md [3] — The fix makes the line read 'açoitam os céus e sobem ao céu', with céus and céu in one line, where the source has two different words, 'skies' and 'heaven' — The Key Terms table maps heaven to céu, and the meaning is kept. The repetition is a matter of style, not an objective defect.
- Rejected: pt-BR/cuando-sera.md [4] — In 'Os sinais e presságios que aparecem / Das casas dos planetas, descem à terra / E regem', the verbs 'descem' and 'regem' have no explicit link to their subject — The relative 'que' governs all three verbs, as in the English 'that appear … earthward flow, And rule'. The grammar is acceptable.
