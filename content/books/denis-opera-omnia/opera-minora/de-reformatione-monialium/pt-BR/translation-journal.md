# Diário de tradução — Diálogo sobre a reforma das monjas (pt-BR)

Fonte: la/ — *Doctoris Ecstatici D. Dionysii Cartusiani Opera Omnia*, tom. XXXVIII (Monstrolii–Tornaci, 1896–1913).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dionysius Cartusianus | Dionísio, o Cartuxo | como no `book.json` |
| De reformatione monialium dialogus | Diálogo sobre a reforma das monjas | |
| Christus / Monialis / Sponsus / Sponsa | CRISTO / MONJA / ESPOSO / ESPOSA | rubricas dos interlocutores, em maiúsculas como na fonte |
| monialis / monachus | monja / monge | |
| claustrum / clausura / cœnobium / monasterium | claustro / clausura / cenóbio / mosteiro | |
| clausura perpetua | clausura perpétua | |
| claudere / clausæ | encerrar / encerradas | |
| professio / votum solenne | profissão / voto solene | |
| paupertas / castitas / obedientia / inobedientia | pobreza / castidade / obediência / desobediência | |
| proprium / proprietas / proprietaria | bens próprios, coisa própria / propriedade / proprietária | a religiosa que retém bens particulares contra o voto |
| peculium | pecúlio | |
| desponsatio / desponsata | desposório / desposada | |
| regulariter / irregulariter conversari | viver segundo a regra / fora da regra | |
| observantia regularis | observância regular | |
| conversatio | conduta, vida | |
| religio / religiosus | religião (Ordem, vida religiosa) / religioso | |
| dilectio / caritas | amor / caridade | |
| sæculum / sæcularis | século / secular | |
| abbatissa / priorissa / mater spiritualis | abadessa / prioresa / madre espiritual | |
| superior (fem.) | superiora | quando o contexto é a abadessa |
| prælatus / Visitator | prelado / Visitador | |
| summus Pontifex | sumo Pontífice | |
| Bonifacius VIII | Bonifácio VIII | nota do tradutor em c002 |
| Sextus Decretalium | Sexto das Decretais | |
| Sententiæ | Sentenças | |
| Regularissæ | cônegas regulares | nota do tradutor em c002 |
| Clarissæ / Cartusienses | clarissas / cartuxos | |
| Hieronymus / Regula B. Hieronymi | Jerônimo / Regra do bem-aventurado Jerônimo | nota do tradutor em c004 |
| Antonius, Pacomius, Basilius, Augustinus, Benedictus, Franciscus, Dominicus | Antão, Pacômio, Basílio, Agostinho, Bento, Francisco, Domingos | |
| Horæ canonicæ / divinum Officium / Matutinæ | Horas canônicas / Ofício divino / Matinas | |
| dies Palmarum / dies Cœnæ | Domingo de Ramos / Quinta-feira da Ceia do Senhor | |
| novissima | novíssimos | |
| Dina | Dina | Gênesis 34:1 |
| Joannes Soter / Joannes Birckmannus Junior | João Soter / João Birckmann, o Jovem | editores de Colônia |
| Cant. / Sap. / Eccle. / Eccl., Eccli. | Cântico dos Cânticos / Sabedoria / Eclesiastes / Eclesiástico | |
| I–III Reg. | 1 Samuel, 2 Samuel, 1 Reis | numeração da Vulgata convertida, como nos irmãos |

## Decisões

- Tratamento: o Esposo fala à monja com *tu*; a monja (Esposa) fala a Cristo com *vós*, reverente; em c004 (Regra de Jerônimo) e c012 a exortação às monjas usa *vós* plural.
- As letras marginais de seção da edição (o "A" no início de c002 [4] e c009 [10]) foram omitidas: são referências de página, não texto. Também o reclamo de página "intra" no fim de c002 [6].
- As quebras de parágrafo no meio da frase (c002 [3]–[4], c009 [9]–[10]) foram mantidas, uma por parágrafo da fonte.
- c001 [13] repete o título com o sinal "¹" do editor; a nota correspondente aparece como c002 [6]. Ambos mantidos no lugar da fonte.
- As referências marginais em itálico dentro do texto (c001 [10], *Ps. XLIV, 11*; [11], *Hebr. IV, 13*) foram postas entre parênteses junto à frase que acompanham.
- As notas do tradutor foram acrescentadas ao bloco final de notas de cada capítulo, e não como parágrafo próprio, para manter a contagem de parágrafos da fonte: c002 [^6] (decretal *Periculoso*, 1298), c002 [^7] (*Regularissæ*), c004 [^3] (Regra atribuída a Jerônimo, apócrifa).
- Erros evidentes de OCR nas notas, corrigidos: c007 [^8] "Philipp. v, 13" → Filipenses 4:13; c008 [^1] "Eccli. i, 40" → Eclesiástico 7:40; c012 [^1] "1 Cor. 1, 2" → 1 Coríntios 1:26 ("videte vocationem vestram").
- Notas mutiladas reconstruídas só onde o lugar é certo: c009 [^1] "r. x, 24, hilipp." → "1 Coríntios 10:24; Filipenses."; c010 [^1] "S. XL, 6" → Isaías 40:6; c010 [^2] "d. XII, 36" → Mateus 12:36. As demais notas truncadas de c010 e c012 ficam como na fonte, só com os nomes dos livros em português.
- c007 [^6] "Matth. 7, 8" → "Mateus 7:8", lido como capítulo e versículo.
- *Proprietaria* traduzido por "proprietária", termo técnico da vida religiosa para quem retém bens particulares; *peculium* por "pecúlio".
- c002 [3]: o itálico parcial da citação da decretal foi mantido no trecho correspondente.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of c001–c012, the journal and book.json; the audit flags are all explained by the journal; one concord fix in c003 [7].
- `pt-BR/c003.md` [7]: “quão necessário é às monjas essa clausura” → “quão necessária é às monjas essa clausura” — the predicate placed before a compound subject agrees with the nearest noun, here the feminine 'clausura'; 'necessário' is a concord slip
- Rejected: pt-BR/c002.md [7] — 'puta' is an imperative but is rendered as 'julgas' — the rhetorical question keeps the sense; this is a defensible style choice
- Rejected: pt-BR/c004.md [6] — 'hæc summa professio' rendered 'a suma da profissão' — 'summa' read as a noun ('the sum') is possible in this sentence and the sense is preserved
- Rejected: pt-BR/c002.md [13] — the translator's note on the Windesheim link of the Regularissæ may be an unconfirmed detail — the canonesses regular of the Low Countries in Denis's time were largely of the Windesheim reform; the claim is hedged ('muitas delas') and holds
- Rejected: pt-BR/c003.md [4] — 'non diu defunctus est' is historically odd, since Boniface VIII died in 1303 — it is the author's own claim and is rendered faithfully; the author is not corrected

### Round 2 (codex, full read)
Verdict: 3 meaning-level, 1 minor. Leitura integral de c001–c012, notas, diário, book.json e auditoria: três defeitos de sentido e um deslize gramatical.
- `pt-BR/c003.md` [3]: “suas Regras primeira e diretamente” → “suas Regras primeiro e diretamente” — Primo é advérbio; em português, «primeiro» permanece invariável nesse emprego.
- `pt-BR/c007.md` [4]: “não tenha, para com coisa alguma terrena, apego de propriedade, cuidado ou amor desordenado” → “não seja proprietária de coisa alguma terrena, nem tenha por ela cuidado ou amor desordenado” — Proprietatem designa a propriedade efetiva dos bens, não apenas o apego a eles; a tradução enfraquece a exigência expressa no latim. *(meaning)*
- `pt-BR/c009.md` [5]: “tanto mais desliza para crimes enormes e abomináveis” → “tanto mais enormes e abomináveis são os crimes em que cai” — Enormiora et abominabiliora qualifica comparativamente os crimes: quanto maior a obrigação, mais graves são os crimes em que se cai. *(meaning)*
- `pt-BR/c012.md` [5]: “que prometestes apresentar agradáveis ao Esposo celeste” → “vós que prometestes apresentar-vos agradáveis ao Esposo celeste” — Quæ refere-se às monjas, e vos é o objeto de exhibere: elas prometeram apresentar-se agradáveis ao Esposo, não apresentar as suas almas. *(meaning)*
- Rejected: pt-BR/c009.md [7] — «Crápula» poderia parecer uma tradução inadequada de crapula. — A palavra portuguesa também designa intemperança no comer e beber, sentido adequado nesta citação.

### Round 3 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral de c001–c012, notas, book.json, diário e auditoria: identificado um defeito de sentido.
- `pt-BR/c008.md` [6]: “por uma promessa celebérrima” → “por uma promessa soleníssima” — Celeberrimam qualifica aqui a solenidade da promessa de consagração, não sua fama; «celebérrima» introduz outro sentido em português. *(meaning)*
- Rejected: pt-BR/translation-journal.md — Termos — A auditoria não encontrou a forma exata «viver segundo a regra». — A tradução emprega corretamente formas flexionadas, como «vivem segundo a regra»; a ausência do infinitivo não contradiz a tabela.
- Rejected: pt-BR/c001.md [10–11]; pt-BR/c002.md [3, 13, 16]; pt-BR/c004.md [3, 10] — Diferenças de parênteses, marcadores de notas e ênfase. — Decorrem das referências marginais postas entre parênteses e das notas do tradutor registradas no diário; não indicam perda de conteúdo.

### Round 4 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c008 [5]–[7]: the round-3 fix «celebérrima» → «soleníssima» is correct and breaks nothing; no new defects.
- Rejected: pt-BR/c008.md [6] — Whether «soleníssima» is right for «celeberrimam promissionem». — In ecclesiastical Latin «celeberrimus» means solemn, as in a rite celebrated publicly. That fits a consecration made at Mass, which [5] describes as «solennissima promissio». The new reading matches the source and its context, and the sentence still reads correctly.
- Rejected: pt-BR/translation-journal.md — Termos — The audit counts «latim» ×1 in the source and «português» ×0 in pt-BR. — These words are the column headers of the Key Terms table, not a term row, so there is nothing to check. Round 3 already rejected the «regulariter» flag.
