# Diário de tradução — Vida métrica de São Cuteberto (pt-BR)

Fonte: la/, *Vita metrica S. Cuthberti (Beda)* na Wikisource latina, do TEI do Corpus Corporum de Migne, PL 94.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | como nas obras irmãs |
| Cuthbertus | Cuteberto | forma de `book.json` |
| Caput / Prooemium / Prologus | Capítulo / Proêmio / Prólogo | |
| Joannes presbyter | presbítero João | destinatário do prólogo; tratado por *tu* |
| vates / prophetes | profeta | Beda chama assim Cuteberto (e Felgeld em c47); não "vate" |
| Tonans | Tonante | ver nota do tradutor em c04 |
| Altithronus / Celsithronus | de alto trono | "o Rei de alto trono", "o Tonante de alto trono" |
| aether, aetherius, olympus, polus | céu, celeste | "Olimpo" evitado |
| chelydrus, anguis, hydros | serpente, hidra | o demônio |
| antistes / episcopus / pontifex | bispo / sumo pontífice | "sumo pontífice" só em c22, onde Beda insiste na dignidade |
| presbyter | presbítero | |
| praepositus cellae | prior do mosteiro | c14 |
| anachorisis / anachoreta | vida anacorética / anacoreta | |
| martyr (Cuteberto) | mártir | ver nota em c40 |
| orarium | sudário | c43 |
| comes | conde | c24 |
| viaticum | viático | |
| limina apostolorum | limiares dos apóstolos | como em *História dos abades* |
| Aedanus | Aidano | |
| Boisilus | Boisil | |
| Ecgfridus | Egfrido | como em *História dos abades* |
| Aelfleda | Elfleda | |
| Hereberhtus | Herberto | |
| Eadberhtus | Eadberto | |
| Oedilwaldus / Oedelwoldus | Etelvaldo | eremita de Farne; ver nota em c46 |
| Felgeldus | Felgeld | |
| Josias | Josias | |
| Hrypenses monachi | monges de Ripon | |
| Lindisfarnea insula / Lindisfarnenses | ilha de Lindisfarne / os de Lindisfarne | |
| Farne | Farne | |
| Mailros | Melrose | |
| Tinus (fluvius) | rio Tyne | |
| Picti / Scotti / Britanni / Angli | pictos / escotos / bretões / anglos | |
| Pictavis / Constantinopolis | Poitiers / Constantinopla | |
| Cyprianus, Hilarius, Joannes Chrysostomus | Cipriano, Hilário, João Crisóstomo | |
| Septentrio, Aquilo, Boreas, Eurus, Auster | vento norte, Aquilão, Bóreas, Euro, austro | |

## Decisões

- Verso traduzido linha a linha, em verso livre, mantendo as quebras com dois espaços finais como na fonte; um parágrafo de verso por parágrafo de origem.
- Endereço: *tu* para Marcos (c01), Elias (c07), o paraíso, Etelvaldo (c46) e entre personagens; *vós* para o Espírito Santo (c01), para Deus nas paráfrases dos salmos (c38, c39) e para Cristo na oração final (c47).
- Lugares lacunosos ou truncados da edição mantidos como estão: a lacuna `. . . . .` em c03, o fim sem ponto de c19, a vírgula final de c35, o fim interrompido de c36 ("para que por ele").
- Apontamentos do editor mantidos no lugar: `[ F. haec]` em c04 e `[laedat]` em c12 (este traduzido segundo a emenda, "fira").
- Lições evidentemente corrompidas traduzidas pelo sentido provável: *Qui genuit* (c02) como "geme"; *Aptos* (c08) como "membros"; *adunatis* (c22) como "desejado"; *clausus* (c47) como "cicatriz". *quaterna thesaura* (c10) mantido literalmente, "quádruplo tesouro".
- c45: *anglum* lido como *angulum*, "canto"; *sacra Cuthberti ... dextera vela* traduzido "o véu de Cuteberto, que uma destra santa pendurou", de acordo com a Vida em prosa, em que é Etelvaldo quem pendura a pele.
- c47, parágrafo 5: a categoria da Wikisource ("Categoria:Patrologiae Cursus Completus") mantida sem tradução, por ser marca da fonte.
- Citações bíblicas sem referência no texto (Balaão, Provérbios 6:6, Salmos 59, 115 e 15 da Vulgata) identificadas só em notas do tradutor.
- Notas do tradutor: c01 (Crisóstomo, "boca de ouro"), c02 (jumenta de Balaão e Salmo 8), c04 ("Tonante"), c06 (Utta, *História eclesiástica* III, 15), c07 (Elias), c10 (as três manifestações da Epifania), c19 (Provérbios 6:6 e texto truncado), c22 (Elfleda; Egfrido, Aldfrido, Osredo e Josias), c31 (Herberto de Derwentwater), c38 (Salmo 59; provação de Lindisfarne), c39 (Salmos 115 e 15; trasladação de 698), c40 (Cuteberto chamado "mártir"), c45 (Felgeld), c46 (Etelvaldo).

## Review log

### Round 1 (claude, full read)
Verdict: 4 meaning-level, 2 minor. Full read of the prologue and c01–c47, plus the journal and book.json. Six fixes: three of meaning (c22 one-year prophecy, c41 recourse to Cuthbert, c44 fish simile), a wrong chapter cited in the c45 note, a grammar error in c22 and an agreement error in c38.
- `pt-BR/c22.md` [3]: “e o luxo será tido por nada, como o de um só ano,” → “e o luxo de um só ano será tido por nada,” — Latin: et nihili unius luxus reputabitur anni. The phrase is 'the luxury of one year', the veiled prophecy that Ecgfrid has one year left, fulfilled later in the chapter (Sol magnum explevit … annum). The 'como' turns it into a comparison and loses the prophecy. *(meaning)*
- `pt-BR/c22.md` [3]: “mais sagrada do que a qual a nossa idade nada possui.” → “do que a qual a nossa idade nada possui de mais sagrado.” — Quo nil … sacratius aetas: the Portuguese 'mais sagrada do que a qual … nada possui' is ungrammatical.
- `pt-BR/c38.md` [3]: “abala com sopros os tetos de Lindisfarne,  
odiosos a ele, de tal modo” → “abala com sopros odiosos os tetos de Lindisfarne,  
de tal modo” — perosis agrees with flabris (the hateful blasts), not with tecta.
- `pt-BR/c41.md` [3]: “corre com fé ao auxílio do pai amado,” → “recorre com fé ao auxílio do Pai amado,” — Ad Patris auxilium … concurrit amati: the man has recourse to the help of Cuthbert, the beloved Father, as the next lines show. He does not run to help the boy's father. *(meaning)*
- `pt-BR/c44.md` [3]: “como os peixes brincam na planura deserta do mar junto à praia.” → “como peixes que, deixados pelo mar, saltam na praia.” — Aequore deserti … littore pisces: fish left by the sea and leaping on the shore, the image for 'palpitat'. The Portuguese misreads 'deserti' as describing the sea. *(meaning)*
- `pt-BR/c45.md` [3]: “dele tratam os capítulos XLVI e XLVII.” → “dele trata o capítulo XLVII.” — Chapter XLVI is about Etelvaldo; Felgeld appears only in XLVII. *(meaning)*
- Rejected: pt-BR/c03.md [3] — space before the dots — The editor's lacuna '. . . . .' is kept on purpose, as the journal records.
- Rejected: pt-BR/c19.md [3] — parentheses differ — The source's '(ait)' is rendered as a speech tag ('disse') inside the quotation; nothing is lost.
- Rejected: pt-BR/c44.md [3] — added parentheses — They mark the interjected line between 'somnus' and 'Fecit'; the content is complete.
- Rejected: pt-BR/c35.md [3] — unbalanced quotes — The source breaks off at a comma inside the speech, as the journal records.
- Rejected: c13, c23, c28, c37 [3] — length outliers — Dense Latin hexameter rendered line by line; nothing is added.
- Rejected: pt-BR/c31.md footnote — 'atual Cumberland' — Since 2023 Cumberland is again an administrative area that includes Derwentwater.

### Round 2 (codex, full read)
Verdict: 11 meaning-level, 4 minor. Leitura integral do prólogo, dos capítulos I–XLVII, das notas, do diário e de book.json: 11 defeitos de sentido e 4 menores.
- `pt-BR/c01.md` [3]: “dai à língua os vossos dons, os dons da palavra que canta.” → “dai dons de palavra à língua de quem canta os vossos dons.” — Munera verbi são dons de palavra; tua dona é o objeto de canentis: quem canta celebra os dons do Espírito. *(meaning)*
- `pt-BR/c10.md` [3]: “abrindo aos séculos crentes os céus por tanto tempo fechados;” → “abrindo aos crentes os céus fechados por tantos séculos;” — Credentibus designa os crentes; saeclis indica os séculos durante os quais os céus estiveram fechados. *(meaning)*
- `pt-BR/c12.md` [3]: “Em outro tempo, revelando” → “Nesse mesmo tempo, revelando” — Tempore non alio significa nesse mesmo tempo, não em outro tempo. *(meaning)*
- `pt-BR/c12.md` [3]: “e os soberbos, frágeis,  
alegram-se de ter conhecido os embustes;” → “e alegram-se de ter reconhecido  
os frágeis embustes do soberbo;” — Fragiles qualifica dolos; superbi é genitivo e designa o autor dos embustes. O texto não chama os fiéis de soberbos e frágeis. *(meaning)*
- `pt-BR/c12.md` [3]: “e os dardos do tirano,  
previstos pela virtude presciente do santo, o Espírito os extinguiu.” → “e a virtude presciente do Espírito Santo  
extinguiu os dardos do tirano.” — O sujeito é praescia virtus Spiritus sacri, a virtude presciente do Espírito Santo; não há uma previsão atribuída separadamente ao santo. *(meaning)*
- `pt-BR/c13.md` [3]: “as setas retorcidas das aljavas incendiárias de Satanás.” → “as setas lançadas das aljavas incendiárias de Satanás.” — Torta, referido a spicula neste contexto bélico, significa lançadas ou arremessadas, não retorcidas. *(meaning)*
- `pt-BR/c16.md` [3]: “e, retirado, contemplar o Rei excelso.” → “e, retirado, ser contemplado pelo Rei excelso.” — A celso Rege tueri exprime ser visto pelo Rei excelso; a tradução inverte quem contempla quem. *(meaning)*
- `pt-BR/c22.md` [3]: “do que a qual a nossa idade nada possui de mais sagrado.” → “que nada em nossa época supera em santidade.” — A construção do que a qual continua agramatical. O latim afirma que nenhuma dignidade da época supera essa em santidade.
- `pt-BR/c22.md` [3]: “e banhadas ele mesmo as faces de amargo pranto,” → “e com as próprias faces banhadas de amargo pranto,” — A construção mistura ele mesmo com uma oração absoluta cujo sujeito seria as faces; a correção restabelece a ligação gramatical.
- `pt-BR/c25.md` [3]: “Em outro tempo, uma virgem” → “Nesse mesmo tempo, uma virgem” — Tempore non alio significa nesse mesmo tempo, não em outro tempo. *(meaning)*
- `pt-BR/c35.md` [3]: “ordena que voltem no tempo devido.” → “ordena que voltem por algum tempo.” — Ad tempus indica que os companheiros devem retirar-se temporariamente, não voltar numa ocasião devida. *(meaning)*
- `pt-BR/c39.md` [3]: “os que tremem, protegidos pelo nome do Rei excelso.” → “os que temem bebê-lo, protegidos pelo nome do Rei excelso.” — Haurire completa contrepidant: o temor refere-se a beber o cálice. Esse complemento foi omitido. *(meaning)*
- `pt-BR/c40.md` [3]: “sobe, deixado o corpo, à sede pátria.” → “ocupa com o corpo a morada do pai.” — Corpore afirma expressamente a presença do corpo. A passagem descreve a deposição de Eadberto no túmulo de Cuteberto, como esclarece a rubrica, e não uma subida ao céu deixando o corpo. *(meaning)*
- `pt-BR/c46.md` [3]: “de ti dizem que raramente quis revelar a alguém” → “de ti dizem que raramente quiseste revelar a alguém” — A interlocução está na segunda pessoa: tu, Etelvaldo, regeste; de ti exige aqui quiseste.
- `pt-BR/c46.md` [3]: “quebrou os dardos sangrentos da serpente feroz.” → “quebraste os dardos sangrentos da serpente feroz.” — O sujeito continua sendo o tu dirigido a Etelvaldo; é necessária a segunda pessoa.
- Rejected: pt-BR/c45.md [3] — Cuthberti deveria necessariamente qualificar dextera, atribuindo a Cuteberto o ato de pendurar o véu. — O genitivo também admite ligação com vela por hipérbato; a leitura adotada é sintaticamente defensável.
- Rejected: Auditoria mecânica: c03, c13, c19, c23, c28, c35, c37 e c44 [3] — Espaçamento da lacuna, extensão dos versos, parênteses e aspas desequilibradas. — Conferidos integralmente: permanecem válidas as justificativas da rodada anterior; não há conteúdo acrescentado nos quatro casos de extensão.

### Round 3 (codex, full read)
Verdict: 4 meaning-level, 2 minor. Leitura integral do prólogo, dos capítulos I–XLVII, das notas, do diário e de book.json: quatro defeitos de sentido e dois menores.
- `pt-BR/c05.md` [3]: “a quem o éter flamejante” → “a quem o céu flamejante” — A tabela de termos estabelece céu ou celeste para aether e formas correspondentes.
- `pt-BR/c11.md` [3]: “E ele, do alto:  
“Vês”, diz o profeta, “a nossa serva sobre as águas?” → “E o excelso profeta diz:  
“Vês a nossa serva sobre as águas?” — Altus qualifica o profeta; não indica que ele fale de uma posição elevada. *(meaning)*
- `pt-BR/c23.md` [3]: “Acrescenta aos títulos das virtudes os milagres da mente,” → “Enriquece os milagres da mente com os títulos das virtudes,” — Miracula mentis é o objeto de auget; virtutum titulis indica aquilo com que ele os enriquece. A tradução inverte essa relação. *(meaning)*
- `pt-BR/c38.md` [3]: “que aos tristes açoites se seguem os dons piedosos do Senhor.” → “que aos dons piedosos do Senhor se seguem os tristes açoites.” — Verbera moesta sequi Domini pia dona anuncia açoites posteriores aos dons do Senhor, como confirma a imediata realização dos presságios na provação da comunidade. *(meaning)*
- `pt-BR/c45.md` [3]: “dons de Felgeld, repartidos pelo vasto mundo,[^1]  
derramam mais largamente” → “repartido pelo vasto mundo como dons de Felgeld,[^1]  
derrama mais largamente” — A tradução adotou o sujeito singular o véu, mas deixou sua continuação no plural. A correção mantém os dons distribuídos e restabelece a concordância.
- `pt-BR/c47.md` [3]: “para que o ferro em forma de chifre lhe abrisse passagem,” → “para que se abrisse passagem ao ferro provido de chifres,” — Semita é o sujeito de pateat e cornigero ferro é dativo: abre-se passagem ao instrumento, não é ele que abre passagem à correia. Corniger significa provido de chifres. *(meaning)*

### Round 4 (codex, delta read)
Verdict: 0 meaning-level, 1 minor. Verificadas as seis alterações e lidos integralmente os trechos apresentados, as notas e o diário: um desvio menor da tabela de termos.
- `pt-BR/c11.md` [2]: “receberia alimento por ministério” → “receberia viático por ministério” — O original traz viaticum, cuja tradução estabelecida na tabela de termos é viático.
- Rejected: pt-BR/c23.md [3] — Extensão de 165% apontada pela auditoria. — A comparação integral das cláusulas não revela acréscimos; a diferença decorre da expansão do latim em português.

### Round 5 (codex, delta read)
Verdict: 0 meaning-level, 0 minor. Verificada a alteração de c11 [2] e lidos integralmente os parágrafos [1]–[3], em confronto com o latim e o diário: nenhum defeito encontrado.
