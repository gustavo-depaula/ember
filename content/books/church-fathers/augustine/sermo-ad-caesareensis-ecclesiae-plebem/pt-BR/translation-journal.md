# Diário de tradução — Sermão ao povo da Igreja de Cesareia (pt-BR)

Fonte: la/, texto dos Maurinos (Migne, PL) em augustinus.it.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Sermo ad Caesareensis ecclesiae plebem | Sermão ao povo da Igreja de Cesareia | Título estabelecido nos metadados. |
| Aurelius Augustinus Hipponensis | Agostinho de Hipona | Conforme as obras irmãs. |
| Deus / Dominus / Salvator / Christus | Deus / Senhor / Salvador / Cristo | Conforme as obras irmãs. |
| Ecclesia catholica / Catholica | Igreja Católica | Conforme Atas com Emérito. |
| pars Donati | partido de Donato | Conforme Atas com Emérito; também “in parte” → “no partido”. |
| unitas / communio / pax / caritas / dilectio | unidade / comunhão / paz / caridade / amor | Vocabulário da reconciliação. |
| dissensio / schisma / haeresis / schismatici / haeretici | dissensão / cisma / heresia / cismáticos / hereges | Distinções da fonte conservadas. |
| Caritas vestra | vossa caridade | Fórmula de tratamento da assembleia. |
| Collatio | Conferência | Conferência de Cartago (411), com maiúscula. |
| gesta / prosecutiones | atas / intervenções | Registros da Conferência. |
| coepiscopus | coepíscopo | |
| Baptismus / Sacramentum / sacramenta | batismo / sacramento / sacramentos | Em 1 Coríntios 13, “sacramenta” mantido como “sacramentos”, pois o argumento depende disso. |
| character | caráter | Imagem militar; nota 1. |
| signum / signare | sinal / marcar | |
| desertor / imperator / miles / castra | desertor / imperador / soldado / acampamento | Alegoria militar do batismo; “Imperator” histórico (Constantino) com maiúscula. |
| titulus / titulus pacis | título / título da paz | Inscrição afixada à porta que indica o possuidor; conserva o sentido jurídico. |
| exsufflare | exsuflar | Nota 2. |
| haereditas / exhaeredare / Testamentum | herança / deserdar / Testamento | |
| maiores / parentes | antepassados / pais | |
| typhus | vaidade | |
| Emeritus / Deuterius / Donatus / Caecilianus / Petilianus | Emérito / Deutério / Donato / Ceciliano / Petiliano | |
| Paulus / Apollo / Cephas | Paulo / Apolo / Cefas | Nomes bíblicos. |
| Sara / Abraham / Ismael / Isaac / Iacob / Rachel / Israel | Sara / Abraão / Ismael / Isaac / Jacó / Raquel / Israel | Nomes bíblicos. |
| Caesarea / Carthago / Constantina / Ierusalem | Cesareia / Cartago / Constantina / Jerusalém | Topônimos. |
| Aut hic, aut nusquam | Ou aqui, ou em lugar nenhum | Aclamação do povo, retomada no § 9. |

## Decisões

- Os números de seção do autor (1.–9.) ficam em negrito inerte (`**1.**`), não como marcadores de lista.
- A fonte não dá referências bíblicas; nenhuma foi acrescentada. As citações traduzem a redação latina de Agostinho.
- Os suplementos editoriais entre sinais angulares (`<sic>`, `<si non sic>`) foram conservados no mesmo lugar e traduzidos (`<assim>`, `<se não for assim>`).
- Aspas da fonte convertidas em “ ”; as falas imaginárias do diálogo, sem aspas na fonte, seguem sem aspas (inclusive “Não oro contigo”, réplica do interlocutor no § 4).
- Endereço: vós à assembleia; tu ao irmão donatista interpelado (§§ 3–5 e 7); vós na oração a Cristo (§ 4).
- Nota 1 (§ 2): *character* como marca militar do recruta, origem do termo “caráter” batismal.
- Nota 2 (§ 5): exsuflação, rito de exorcismo pré-batismal, para esclarecer “não o exsuflo”.
- Nota 3 (§ 8): identificação de Petiliano, bispo donatista de Constantina e adversário de Agostinho.
- “Rapuit illa” (§ 8) tem por sujeito o partido de Donato; explicitado como “Aquele partido”.
- “Facie tenus” (§ 6) traduzido por “apenas no semblante”, em contraste com “encontrar o seu coração”.

## Review log

### Round 1 (claude, full read)
Verdict: 2 meaning-level, 0 minor. Full read of ch001 (§§ 1–9), journal and book.json: two meaning defects (an exhortation read as an observation in § 2; a negation reversed by Portuguese double negative in § 3); otherwise faithful.
- `pt-BR/ch001.md` [3]: “E os que são recolhidos não se ensoberbeçam: venham, serão acolhidos.” → “Sejam também eles recolhidos, e não se ensoberbeçam: venham, serão acolhidos.” — Source: “Et ipsi colligantur, non inflentur”. *Ipsi* are those not yet gathered, and *colligantur* is an exhortation. The PT dropped the call to be gathered and moved the warning onto those already gathered. *(meaning)*
- `pt-BR/ch001.md` [4]: “Aquelas coisas não são nada; mas,” → “Não é que aquelas coisas nada sejam; mas,” — Source: “Non illa nihil sunt” means “those things are not nothing”. In Portuguese, “não são nada” is read as “they are nothing”, which reverses the argument. *(meaning)*
- Rejected: mechanical audit, ch001.md [2]–[10] — pt-BR has more emphasis markers than the source — The extra markers are the `**n.**` bold section numbers (4 asterisks per paragraph) and split italic quotations; the italics match the source quotations.
- Rejected: pt-BR/ch001.md [3] — “já teríamos acolhido” for “iam susciperemus” — Defensible counterfactual; Emérito has not been received, so the sense is kept.
- Rejected: pt-BR/ch001.md [6] — “Ela deserdou Ismael”: unclear subject — The nearest feminine antecedent is “a soberba”, which matches the source's implied subject *superbia*.
- Rejected: pt-BR/ch001.md [7] — “padecer um inimigo de Cristo” — Transitive *padecer* (to endure someone) is literal but grammatical and clear in context.
- Rejected: pt-BR/ch001.md footnote 3 — Facts about Petiliano — Correct: Petiliano was the Donatist bishop of Constantina/Cirta, a leading Donatist speaker at the Conference of 411, and the target of *Contra litteras Petiliani*.

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral dos nove parágrafos, título, notas, diário e metadados; encontrados dois defeitos de sentido.
- `pt-BR/ch001.md` [2]: “a ponto de invejar a unidade” → “em detrimento da unidade” — “Unitati invideamus” significa aqui recusar ou prejudicar a unidade por apego à própria honra, não desejar possuir a unidade alheia. *(meaning)*
- `pt-BR/ch001.md` [3]: “cremos que há de acabar aquilo que odeiam” → “cremos que há de acabar o seu ódio” — “Quod odiunt” refere-se aqui ao fato de odiarem, retomado por “donec finiatur odium”; o que deve acabar é o ódio, não aquilo que eles odeiam. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [1]–[4]: both round-2 fixes are correct against the Latin, and no new defects were found in the paragraphs shown.
- Rejected: pt-BR/ch001.md [2] — “em detrimento da unidade” does not keep the “ita … ut” construction — “Invidere unitati” means to begrudge unity. “Nunca nos apegamos à nossa honra em detrimento da unidade” gives that sense faithfully, and the sentence reads well.
- Rejected: pt-BR/ch001.md [3] — “o seu ódio” against “quod odiunt” — “Quod odiunt” is taken up again by “donec finiatur odium”, so it refers to their hating. The singular “enquanto odeia” that follows matches the source's “odit”.
- Rejected: pt-BR/ch001.md [3] — “Deus e nosso Senhor Jesus Cristo busca” could be read as two subjects — The Latin “Deus et Dominus noster Iesus Christus” is open in the same way. The singular verb and “seu caráter” keep the sense, and earlier rounds did not flag it.
- Rejected: pt-BR/ch001.md [2] — “quis Deus que o ouvíssemos” has a loose antecedent for “o” — “O” refers to Emérito, as the source's “de ore ipsius” requires. The phrasing is defensible.
- Rejected: mechanical audit, ch001.md [2]–[4] — pt-BR has more emphasis markers than the source — The extra markers are the bold paragraph numbers, as round 1 already explained.
