# Diário de tradução — O Detto d’Amore (pt-BR)

Fonte: it/, Detto d'Amore, it.wikisource, dos Poemetti allegorico-didattici del secolo XIII (Laterza, 1941).
Destino: pt-BR.

## Termos

| Italiano | Português | Notas |
|---|---|---|
| Detto (título) / un Detto | Detto (título) / um Dito | título mantido em italiano, como no `book.json`; no texto, “Dito” |
| Amor | Amor | personificado, com maiúscula |
| Ragione / Ragion | Razão | personificação; “razão” minúscula quando é argumento ou conta |
| Gelosia | Ciúme | personificação; concordâncias neutras para evitar choque de gênero |
| Ricchezza | Riqueza | guardiã da passagem |
| Folle-Larghezza | Largueza-Louca | |
| Povertá | Pobreza | |
| Cuor-Fallito | Coração-Falido | |
| Imbolare | Furtar | filho de Pobreza |
| Veno | Vênus | |
| Envia | Inveja | |
| Fortuna | Fortuna | |
| Legato | Legado | o legado papal |
| Lo Dio d’amor | o Deus de amor | |
| fine amante | fino amante | termo da lírica cortês |
| merzé | mercê | |
| guiderdone | galardão | |
| Alena | Helena | Helena de Troia |
| Veglio / Assessino | Velho / Assassino | ver nota |
| Soldano / Caro | Sultão / Cairo | ver nota |
| alfino | alfil | ver nota |
| San Giusto | São Justo | |
| il Credo / il Paternostro / l’Ave | o Credo / o Pai-Nosso / a Ave | |

## Decisões

- Verso a verso: cada linha da fonte tem uma linha correspondente, na mesma ordem e no mesmo parágrafo; as linhas de reticências das lacunas do manuscrito são mantidas como estão.
- A *rima equivoca* (dísticos que rimam com homógrafos) não é reproduzida; tradução em verso livre, fiel ao sentido. Explicado na nota 1.
- Integrações editoriais em itálico de uma letra (*env*ia, *l*luogo, *s*ciglia, *c*corda) não têm correspondente numa tradução; foram traduzidas as palavras emendadas, sem marcação.
- Passagens obscuras (por exemplo, ¶2 “sin ch’Amor amoroso no gli sia nella fine”, ¶12 “ed amo ch’ell’aggia non m’ha crocco”, ¶14 “l’ana”, ¶15 “il Perfetto”) foram traduzidas pela leitura mais provável, sem nota, por falta de certeza.
- ¶9 *il Presto* → “o sacerdote” (antigo *preste*, padre). *Valenza* → “Valência”, sem identificar a cidade.
- ¶12 *matto* → “xeque-mate”; *crocco* e *balestro* → “gancho” e “besta”, a imagem do besteiro que arma a arma.
- Notas do tradutor: 1 (¶2, rima equívoca), 2 (¶7, Helena e a pantera dos bestiários / rede de pássaros), 3 (¶9, os Assassinos e o Velho da Montanha), 4 (¶13, o *cantare* como unidade de peso), 5 (¶14, o sultão e o Cairo), 6 (¶15, o alfil do xadrez).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of all 15 paragraphs, the 6 footnotes, the journal and book.json; the text is faithful, and the only fix restores the missing [^2] marker in ¶7.
- `pt-BR/detto.md` [7]: “do que jamais teve Helena;” → “do que jamais teve Helena;[^2]” — the definition of [^2] (Helena / pantera) exists, and the journal places it in ¶7, but no marker refers to it in the text, so the note cannot be reached
- Rejected: pt-BR/detto.md [4], [6], [10] — unbalanced quotes — Razão's speech opens in ¶4 and closes in ¶6, and Riqueza's opens in ¶10 and runs on past it, exactly as in the source
- Rejected: pt-BR/detto.md [12], [15] — space before punctuation — these are the dotted lines marking the manuscript's gaps, kept as in the source
- Rejected: pt-BR/detto.md [6], [7], [15] — emphasis markers differ — the italics are the editor's one-letter integrations (*env*ia, *l*luogo, *s*ciglia, *c*corda); the journal records that the emended words are translated without marking
- Rejected: pt-BR/detto.md [15] — “Vênus não se importa de não fazer dar o lance”, a double negation — it follows the source's own construction (non si cura che non faccia far tratto) in an obscure passage; nothing better can be confirmed
- Rejected: pt-BR/detto.md footnote [^2] — pantera as a bird net — the standard gloss on this couplet (pantera, net for catching birds) supports the note

### Round 2 (codex, full read)
Verdict: 5 meaning-level, 0 minor. Lidos integralmente os 15 parágrafos, as seis notas, o diário e book.json; encontradas três falhas de sintaxe com efeito no sentido e duas inexatidões na nota sobre as rimas.
- `pt-BR/detto.md` [6]: “que, naquele em quem reina, encaminha” → “que encaminha aquele em quem reina” — O tédio encaminha a pessoa em quem reina ao lugar da Inveja; a tradução deixa o verbo sem esse objeto. *(meaning)*
- `pt-BR/detto.md` [13]: “e com aquele se anima
quem lhos dá certamente” → “e com aquele se anima
que lhos dá certamente” — O sujeito de «s’inanima» continua sendo Amor; «chi gliel’ dá» identifica aquele com quem ele se anima. «Quem» transforma o doador em sujeito. *(meaning)*
- `pt-BR/detto.md` [15]: “pois de um amigo fino
convém que te lembres de pedir,” → “pois um amigo fino
convém que te lembres de buscar,” — «Un amico fino» é o objeto de «chieder»: deve-se procurar um amigo fiel. A construção portuguesa deixa «pedir» sem objeto e «de um amigo» sem ligação clara. *(meaning)*
- `pt-BR/detto.md`: “todo o poema rima em *rima equivoca*: as duas palavras de cada dístico têm a mesma forma e sentidos diferentes” → “todo o poema emprega rimas equívocas: os dísticos rimam palavras ou sequências de palavras de som igual e sentidos diferentes” — A nota restringe incorretamente o recurso a palavras de forma idêntica. O poema também apresenta sequências como «piacerá» / «piacer ha». *(meaning)*
- `pt-BR/detto.md`: “*parte*, “partido”, e *part’è*, “parte é”” → “*fine*, “fino”, e *fine*, “fim”” — Em «in nulla part’è», «è» significa «está»; «parte é» não traduz a expressão. O exemplo substituto ocorre em «dolce e fine» / «comincio e fine». *(meaning)*

### Round 3 (codex, full read)
Verdict: 1 meaning-level, 1 minor. Lidos integralmente os 15 parágrafos, as seis notas, o diário e book.json; encontrados um erro de sujeito e uma falha de concordância.
- `pt-BR/detto.md` [5]: “que quem dele se aparta
foge e se vai embora.” → “que, de quem dele se aparta,
ele foge e se vai embora.” — O sujeito de «e’ fugge» é Amor: ele foge de quem o abandona. A tradução atribui a fuga à pessoa que se aparta. *(meaning)*
- `pt-BR/detto.md` [6]: “e o seu começo e fim
agradou-me e agradará,” → “e o seu começo e fim
agradaram-me e agradarão,” — Em português, os verbos devem concordar no plural com o sujeito composto «o seu começo e fim».

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of detto.md [4]–[7] and the footnotes: both round-3 changes (subject in [5], plural concord in [6]) are correct and broke nothing nearby; no defects found.
- Rejected: pt-BR/detto.md [5] — «e’ fugge» could be a pleonastic pronoun referring back to «chi» (whoever leaves him flees) rather than Amor — Both readings are possible in Old Italian. The round-3 choice (Amor flees from whoever leaves him) is defensible and grammatically sound in Portuguese, so it is not an objective defect.
- Rejected: pt-BR/detto.md [6] — «agradaram-me e agradarão» is plural while the source has singular «piacque e piacerá» — Concord with the compound subject placed before the verb («o seu começo e fim») is the Portuguese norm. The meaning is unchanged.
- Rejected: pt-BR/detto.md [4], [6] — unbalanced quotes — Razão's speech opens in [4] and closes in [6], as in the source. Round 1 already rejected this flag.
- Rejected: pt-BR/detto.md [6], [7] — emphasis markers differ — The italics mark the editor's one-letter integrations, which are translated without marking. Round 1 already rejected this flag.
