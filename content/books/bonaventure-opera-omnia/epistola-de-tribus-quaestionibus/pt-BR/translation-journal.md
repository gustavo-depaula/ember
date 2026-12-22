# Diário de tradução — Carta sobre três questões (pt-BR)

Fonte: la/. S. Bonaventurae Opera omnia, tom. VIII (Ad Claras Aquas, Quaracchi: Collegium S. Bonaventurae, 1898), pp. 331-336; texto obtido por OCR, sem notas críticas dos editores.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Bonaventura | São Boaventura | Conforme as obras irmãs e book.json. |
| Epistola de tribus quaestionibus | Carta sobre três questões | Título estabelecido em book.json. |
| Regula / Ordo / Fratres Minores | Regra / Ordem / Frades Menores | “Frades” nas referências correntes aos membros. |
| beatus Franciscus / beatus Petrus | bem-aventurado Francisco / bem-aventurado Pedro | Conservado o título presente na fonte. |
| Augustinus / Paulus Apostolus | Agostinho / Apóstolo Paulo | Conforme as obras irmãs; sem acrescentar títulos ausentes. |
| Alexander | Alexandre | Alexandre de Hales; identificado em nota do tradutor. |
| paupertas / professio | pobreza / profissão | “Profissão” designa o compromisso religioso assumido. |
| usus / proprietas / dominium / appropriatio | uso / propriedade / domínio / apropriação | Distinções preservadas no argumento sobre os bens. |
| pecunia / eleemosyna | dinheiro / esmola | |
| per interpositam personam | por pessoa interposta | Fórmula da proibição de receber dinheiro. |
| nuntius | representante | No contexto da pessoa encarregada de efetuar ou receber um pagamento. |
| mobilia / utensilia | bens móveis / utensílios | |
| locus / solum / aedificium | lugar / terreno / construção | Distinção explicitada pelo próprio autor. |
| Minister generalis / Ministri provinciales | Ministro geral / Ministros provinciais | Cargos da Ordem. |
| gubernator et protector Ordinis | governador e protetor da Ordem | Designação do cardeal encarregado da Ordem. |
| labor manuum / otium | trabalho manual / ociosidade | |
| praeceptum / consilium / admonitio | preceito / conselho / exortação | Preservada a distinção entre obrigação, conselho e exortação. |
| laicus / clericus | leigo / clérigo | “Leigo” designa aqui o membro não clérigo da Ordem. |
| magister / doctor / magisterium | mestre / doutor / magistério | Distintos o título, o ofício de ensinar e sua ostentação. |
| curiositas / studium | curiosidade / estudo | “Curiosidade” conserva o sentido censurável de investigação vã ou desordenada. |
| curiosus / studiosus | curioso / estudioso | Contraste lexical mantido. |
| sacra Scriptura | Sagrada Escritura | Conforme as obras irmãs. |
| scientia / devotio / compunctio | ciência / devoção / compunção | |
| simpliciter | pura e simplesmente | Conforme as obras irmãs. |
| Apostolus / Sancti | Apóstolo / Santos | Designações conforme a fonte. |
| Ecclesiasticus / Matthaeus / Timotheus | Eclesiástico / Mateus / Timóteo | Nomes bíblicos conforme as convenções do corpus. |
| Confessiones / super Genesim ad litteram | Confissões / Sobre o Gênesis ao pé da letra | Conforme as obras irmãs. |
| de Trinitate / de Civitate Dei / de Doctrina christiana | A Trindade / A cidade de Deus / Da doutrina cristã | Títulos traduzidos. |
| Religio beati Francisci | Ordem religiosa do bem-aventurado Francisco | “Religio” designa o instituto religioso. |
| Vale in Domino | Passa bem no Senhor | Fórmula de despedida dirigida ao interlocutor singular. |

## Decisões

- Conservado o tratamento singular por “tu” ao destinatário; o plural das citações dirigidas às comunidades foi mantido.
- Mantidos os 15 parágrafos da fonte e a numeração autoral de 1 a 13, apresentada como texto em negrito; a continuação do número 6 permanece em parágrafo separado.
- As citações bíblicas foram traduzidas conforme a redação latina fornecida, sem acrescentar referências ausentes da fonte.
- “In utroque iure peritus” foi explicitado como “versado no direito civil e no canônico”.
- “Communitatem status” foi traduzido por “condição da comunidade”, preservando a distinção entre a defesa da comunidade e a possível culpa de membros individuais.
- A expressão “non ut currat similitudo quatuor pedibus” foi vertida por “sem estender a semelhança a todos os pormenores”, conservando o sentido da advertência sobre os limites da comparação.
- “Cedit solo” foi traduzido por “se incorpora ao terreno”, expressão que preserva o argumento jurídico sobre a propriedade das construções.
- “Laniant, dissipant et aedificant” foi mantido como “dilaceram, dispersam e constroem”, sem explicitar objetos que a fonte não fornece.
- Acrescentada a nota do tradutor [^1] para identificar Alexandre de Hales e esclarecer a alusão ao seu magistério anterior ao ingresso na Ordem.
- As entradas pt-BR e o idioma de destino já constavam de book.json; o arquivo foi conservado integralmente, sem duplicações nem novos campos.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Read all 15 paragraphs, the footnote, the journal and book.json; found one unclear pronoun in [9] and fixed it.
- `pt-BR/text.md` [9]: “que a Ordem faça *uso* dela, mas” → “que a Ordem faça *uso* da Bíblia, mas” — Latin has only 'ut Ordo utatur'. The nearest feminine noun before 'dela' is 'a pobreza da Ordem', so the pronoun reads as 'use of poverty'. Naming the Bible resolves it.
- Rejected: pt-BR/text.md [2]–[15] — Audit: emphasis markers differ by 4 per paragraph — These are the four asterisks of the `**N.**` paragraph numbers, which the journal records as a decision. [8] has no number and is not flagged.
- Rejected: pt-BR/text.md [3] — 'não porque não haja na Ordem ninguém que possa ser censurado' simplifies the Latin double negative 'non quod nullus talis sit … qui non possit culpari' — It renders the intended sense: the author concedes that some friars are blameworthy.
- Rejected: pt-BR/text.md [10] — 'nihil omnino sapit' rendered 'nada entende', without 'omnino' — 'Nada' already carries the absolute sense, and nothing the reader understands is lost.
- Rejected: pt-BR/text.md [11] — 'monere' rendered 'recomendar' although the Key Terms row maps admonitio to 'exortação' — The row covers the noun 'admonitio', which is rendered 'exortação'. The verb in a three-term list is a defensible choice.
- Rejected: pt-BR/text.md footnote [^1] — Check the identification of Alexander of Hales — Correct: he was a regent master of theology at Paris and entered the Friars Minor while already teaching.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Lidos integralmente os 15 blocos, a nota do tradutor, o diário e book.json; encontrada uma falha menor de capitalização.
- `pt-BR/text.md` [12]: “quando o novo testamento lhe chegou às mãos” → “quando o Novo Testamento lhe chegou às mãos” — O contexto identifica a coletânea de livros bíblicos, cujo nome próprio se escreve «Novo Testamento».
- Rejected: pt-BR/text.md [2]–[15] — Diferenças na contagem dos marcadores de ênfase apontadas pela auditoria. — Correspondem à numeração em negrito registrada no diário; o parágrafo sem número não apresenta diferença.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of [11]–[13] and footnote [^1]: the round-2 capitalization fix is correct; no defects.
- Rejected: pt-BR/text.md [12] — “Novo Testamento” capitalization change from round 2 — Correct: 'novum testamentum' names the collection of biblical books, and the change leaves the sentence's concord and sense intact.
- Rejected: pt-BR/text.md [2]–[15] — Audit: emphasis marker counts differ by 4 — These are the bold `**N.**` paragraph numbers, already settled in rounds 1 and 2.
