# Diário de tradução — Carta dos vinte e cinco memoriais (pt-BR)

Fonte: la/, S. Bonaventurae Opera omnia, tom. VIII (Ad Claras Aquas, Quaracchi: Collegium S. Bonaventurae, 1898), pp. 491-498.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Bonaventura | São Boaventura | Conforme book.json e as obras irmãs; “Frei Boaventura” na assinatura epistolar. |
| Epistola continens viginti quinque memorialia | Carta dos vinte e cinco memoriais | Título estabelecido em book.json. |
| memorialia generalia / specialia | memoriais gerais / particulares | Lembretes destinados à prática espiritual. |
| Frater / confrater | irmão ou frei / confrade | “Frei” junto ao nome religioso do remetente. |
| Apostolus / Sancti | Apóstolo / Santos | Conforme as obras irmãs. |
| gratia / caritas / meritum | graça / caridade / mérito | Convenções das obras irmãs. |
| paupertas / obedientia / humilitas | pobreza / obediência / humildade | |
| devotio / affectus | devoção / afeto | Conforme o contexto, “affectus” também integra uma locução verbal. |
| concupiscentia / vitium | concupiscência / vício | |
| accidia / tepiditas | acédia / tibieza | Preservado o vocabulário ascético. |
| verecundia / discretio / mansuetudo | recato / discrição / mansidão | “Discretus” também “prudente”, conforme o contexto. |
| custodia cordis / custodia sensuum | guarda do coração / guarda dos sentidos | |
| oratio mentalis / vocalis | oração mental / vocal | |
| divinum officium / hora canonica | ofício divino / hora canônica | |
| contritio / satisfactio | contrição / satisfação | Vocabulário penitencial; também “satisfação” pela ofensa a Deus no Prólogo. |
| omissio / commissio | omissão / pecado por ação | Distinção explicitada no memorial 24. |
| conscientiae teneritudo | delicadeza da consciência | Sensibilidade moral da consciência. |
| spiritualis profectus / animae lucrum | proveito espiritual / proveito da alma | |
| patria caelestis / beatitudo | pátria celeste / bem-aventurança | |
| gloriosa Regina / Mater misericordiae | gloriosa Rainha / Mãe de misericórdia | |
| Ierusalem / Israel / Aegyptus | Jerusalém / Israel / Egito | Formas portuguesas usuais. |
| Redemptor / Salvator / Sponsus | Redentor / Salvador / Esposo | |

## Decisões

- Tradução integral dos 68 parágrafos, conservando sua ordem, os níveis dos títulos e os itálicos. A numeração autoral dos sete parágrafos do Prólogo foi apresentada como texto em negrito, conforme a instrução da chamada.
- Mantido o tratamento por “tu” nas exortações ao destinatário e à própria alma; “vós” nas orações dirigidas a Deus e nas exortações efetivamente plurais. A saudação epistolar conserva a construção em terceira pessoa.
- As citações bíblicas foram traduzidas segundo a redação latina fornecida, inclusive suas adaptações e sua ordem interna; não foram acrescentadas referências.
- No Prólogo, “qualicumque” foi entendido como qualificativo de “homine veteri”: “do homem velho, seja ele qual for”.
- “Memoriais” conserva o título já estabelecido e o sentido de lembretes para a vida espiritual. As oito práticas gerais permanecem distintas dos vinte e cinco memoriais particulares.
- No memorial 5, “rationem tibi fieri” foi traduzido por “que te faça justiça”, preservando o contraste entre a própria ofensa ao Criador e a exigência de reparação por parte das criaturas.
- No memorial 20, “familiaritates singulares” e os termos associados designam relações exclusivas; “indifferentia” foi traduzido por “coisas indiferentes”, no sentido moral.
- No memorial 23, conservada a associação do nome Israel à visão de Deus, já explicitada pelo autor, sem acrescentar nota.
- No memorial 24, “institutum sanctum” foi entendido como a santa forma de vida abraçada; “accusatio” designa a acusação dos próprios pecados na confissão.
- Conservadas as imagens corporais e arquitetônicas do original, inclusive as entranhas da misericórdia, os alicerces da fé e a gordura e abundância da alma.
- Não foram necessárias notas do tradutor. O texto fornecido não contém notas da fonte.
- Mantidos os títulos portugueses já existentes em book.json e a única ocorrência de “pt-BR” em “languages”; ampliada a descrição portuguesa para corresponder à descrição da fonte latina.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of 68 paragraphs. Fixed 'de profundis' mistranslated as 'Senhor das profundezas' in [8] and a nonstandard imperative in [66]; the rest is faithful and complete.
- `pt-BR/text.md` [8]: “*clamemos* com força *ao Senhor das profundezas*” → “*clamemos* com força, *das profundezas, ao Senhor*” — In the source 'clamemus ... ad Dominum de profundis', 'de profundis' is where the cry comes from (Sl 129/130). 'Senhor das profundezas' wrongly makes the depths qualify the Lord. *(meaning)*
- `pt-BR/text.md` [66]: “Saibas ainda, porém,” → “Sabe ainda, porém,” — The source 'scias' is an exhortation. The affirmative imperative of 'tu' is 'sabe'; a bare 'saibas' without 'que' is nonstandard.
- Rejected: pt-BR/text.md [8] — 'peço-vos' twice, while the letter addresses a single brother as 'tu' — These clauses are first-person plural exhortations open to every reader, so the plural address can be defended.
- Rejected: pt-BR/text.md [2] — 'qualicumque' attached to 'homem velho' — This reading is grammatically sound (ablative agreement) and the journal records it as a decision.
- Rejected: pt-BR/text.md [6] — 'neste único bem' adds 'bem' to 'in hoc uno' — It makes explicit what the clause already implies and leaves the sense unchanged.
- Rejected: mechanical audit — emphasis counts differ in [3]–[9] and [33]; Key Terms rows 'Bonaventura' and 'Frater' — The extra markers come from the bold paragraph numbers and from italic spans split by Portuguese word order. 'Frei Boaventura' and 'irmão' occur as the table states.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 1 minor. Leitura integral dos 68 parágrafos, metadados, diário e auditoria: um defeito de sentido e uma localização incorreta no diário.
- `pt-BR/text.md` [55]: “na acusação de teus pecados, a menos que porventura as reveles” → “na acusação de teus pecados. Também podes revelar essas coisas” — “Nisi forte ... revelares” abre outra exceção ao dever de esconder essas coisas de todos; não dispensa a manifestação obrigatória ao sacerdote quando se fala com um amigo. *(meaning)*
- `pt-BR/translation-journal.md`: “Fixed 'de profundis' mistranslated as 'Senhor das profundezas' in [6]” → “Fixed 'de profundis' mistranslated as 'Senhor das profundezas' in [8]” — A passagem está no parágrafo [8], como registra corretamente o item detalhado logo abaixo.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of pt-BR/text.md [54]–[56] and the journal fix: both round 2 changes are correct against the source, and no new defects were found.
- Rejected: pt-BR/text.md [55] — The round 2 fix turns 'nisi forte … revelares' into an independent sentence, 'Também podes revelar essas coisas'. — This follows the logic of the source: a second exception to the duty of hiding these things from everyone. 'Essas coisas' refers back unambiguously to 'ea' (the virtues, graces and tribulations), and the next sentence is unaffected.
- Rejected: mechanical audit, text.md [3]–[9], [33] and Key Terms rows 'bonaventura' and 'frater' — Emphasis counts differ, and the Key Terms rows are flagged. — The round 1 review log already rejected these with reasons, and nothing new appears in the paragraphs shown.
