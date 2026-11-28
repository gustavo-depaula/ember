# Diário de tradução — Apêndice sobre o culto das imagens (pt-BR)

Fonte: la/, *Roberti Bellarmini Opera omnia*, ed. Justin Fèvre, tom. 7 (Paris: Vivès, 1870-74), OCR do Archive.org.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| libellus | opúsculo | o *Libellus synodalis* parisiense de 825; “livrinho” só em c05 ¶6 (*libellus divinae Scripturae*) |
| collectores | compiladores | minúscula sempre, também onde a fonte escreve *Collectorum* |
| adorare / adoratio | adorar / adoração | mantido, pois o argumento depende da palavra |
| colere / cultus | cultuar / culto | |
| venerari / veneratio | venerar / veneração | |
| honorare / honor | honrar / honra | |
| cultus latriae | culto de latria | |
| injuria afficere | ultrajar | |
| Iconomachi / Iconomachia | iconômacos / iconomaquia | minúscula, como “os maniqueus” |
| imago / prototypum / prima forma | imagem / protótipo / primeiro modelo | |
| vivifica Crux | Cruz vivificante | |
| Summus Pontifex / Pontifex Maximus | Sumo Pontífice / Pontífice Máximo | |
| Apostolica Sedes / praesul Apostolicus | Sé Apostólica / prelado Apostólico | |
| synodus / Concilium | sínodo / Concílio | maiúscula da fonte |
| Episcopi | Bispos | maiúscula da fonte |
| Synodus Nicaena secunda | segundo sínodo de Niceia / II Concílio de Niceia | |
| Michael Balbus | Miguel Balbo | cognome mantido; ver Decisões |
| Ludovicus Pius / Carolus Magnus | Luís, o Piedoso / Carlos Magno | |
| Eugenius / Adrianus / Adrianus II / Joannes VIII | Eugênio / Adriano / Adriano II / João VIII | |
| Constantinus et Irene | Constantino e Irene | |
| Constantinus Copronymus | Constantino Coprônimo | |
| Leo imperator / Theophilus | o imperador Leão / Teófilo | |
| Hieremias, Jonas | Jeremias, Jonas | |
| Euthymius / Methodius | Santo Eutímio / São Metódio | |
| Joannes Zonaras / Georgius Cedrenus | João Zonaras / Jorge Cedreno | |
| Anastasius Bibliothecarius | Anastácio Bibliotecário | |
| Simon Magus / Helena / Dioscorus / Amphilochius / Julianus / Januarius | Simão Mago / Helena / Dióscoro / Anfilóquio / Juliano / Januário | |
| Germanus / Leontius | Germano / Leôncio | |
| Lutherus, Calvinus, Heshusius, Kemnitius | Lutero, Calvino, Hesshus, Chemnitz | formas usuais dos nomes alemães |
| dispensatio (Filii incarnati) | economia | |
| Almitas vestra | Vossa Benignidade | |

## Decisões

- **Artefatos do OCR preservados como parágrafos.** A paginação da fonte parte frases e até palavras entre parágrafos, e às vezes entre capítulos (c03 ¶2 → c04 ¶2; título de c05 → c05 ¶2). Cada parágrafo foi mantido, e o corte foi posto no ponto correspondente da frase portuguesa. As palavras partidas por hífen (*e-/jusdem*, *ima-/gines*, *di-/cuntur*) foram cortadas em limite de palavra. Os cabeçalhos correntes extraviados (c02 ¶4 “APPENDIX de cultu imaginum.”, c04 ¶12) foram traduzidos como parágrafos (“APÊNDICE sobre o culto das imagens.”). O parêntese do título de c05 fica aberto, como na fonte.
- **Erros evidentes de OCR lidos pela palavra certa:** *exstantannales*, *supeistitioni*, *Garoli* → *Caroli*, *Papee* → *Papae*, *Nicseno 11.* → *Niceno II*, *Romani* → *Romam* (c01 ¶5), *alternum* → *aeternum*, *Graicum*, *perliciendo*, *lide* → *fide*. Também foi omitido o apóstrofo solto no fim de c04 ¶5.
- **c02 ¶7:** o itálico partido da fonte (*ut Deos quosdam a* dorent) foi mantido como “*como se fossem deuses*”.
- **c04 ¶18:** a palavra “(adoramos)” fica entre parênteses, como na fonte.
- **c04 ¶19:** fica a referência “cap. 17” da fonte para o *De Spiritu Sancto*, sem correção.
- **Citações sem referência** (Ambrósio, Crisóstomo, as alusões a Mateus 7:15 e Gálatas 2:11) ficam sem referência.
- **c01 ¶6:** a expressão *oleum et operam perdere* foi traduzida como “gastar em vão o azeite e o trabalho”, para manter a imagem.
- **Notas do tradutor:**
  - c02 [^1] explica o trocadilho com *Balbus*, “gago”.
  - c02 [^2] explica o apelido *Coprônimo*.
  - c03 [^1] identifica o livro “em nome de Carlos Magno” como os *Libri Carolini*.
  - c06 [^1] indica que c06 ¶5 é o proêmio do tratado sobre as indulgências, unido ao apêndice pela extração do texto.
- **book.json:** foi mantida a descrição pt-BR já existente. Nos títulos do sumário, “Caput” passou a “Capítulo”. O título de c05 foi traduzido com o corte da fonte.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of c01–c06, journal and book.json: one clause in c04 ¶15 corrected for meaning, one conjunction in c04 ¶3 corrected; the audit flags are false positives and the translator's notes are accurate.
- `pt-BR/c04.md` [15]: “com o culto de latria, só a ele próprio.” → “com o culto de latria, próprio só dele.” — source: cultu latriae sibi uni proprio, 'the worship of latria, proper to him alone'; 'só a ele próprio' does not say that the worship belongs to God alone *(meaning)*
- `pt-BR/c04.md` [3]: “Quanto o assunto se tornou claro” → “Tanto quanto o assunto se tornou claro” — quantum nostrae parvitati res patuit is a restrictive clause ('insofar as'); a bare 'Quanto' at the head of the sentence lacks its correlative
- Rejected: audit: adorar / honrar ×0 — Key Terms rows apparently unused — the pt-BR uses the inflected forms (adoradas, adoro, adoramos, adoração; honra, honro, honradas), which agree with the table
- Rejected: pt-BR/c02.md [7] — 'ser recebidos por elas na sagrada fonte' and the reading of the communion clause — it follows the Latin construction (ab eis ... suscipi); the source is itself loose here, and the rendering does not misinform
- Rejected: pt-BR/c04.md [5] — 'nec nihil ad rem faciant' rendered as 'nada fazem ao caso' — the double negative is an evident slip in the source; the sense of the argument requires 'nihil'
- Rejected: pt-BR/c03.md [2] — the parenthesis about Frankfurt is moved to after the clause — no content is lost; the reordering is a defensible syntactic choice

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral de c01–c06, notas do tradutor, book.json, diário e auditoria: encontrado um erro de sentido em c05 ¶3.
- `pt-BR/c05.md` [3]: “a Igreja de Deus, que deve ser governada pelo próprio Deus, foi entregue ao Imperador” → “a Igreja de Deus foi entregue pelo próprio Deus ao Imperador para que este a governasse” — Em «ab ipso Deo gubernanda Imperatori tradita est», Deus entrega a Igreja ao imperador para este governá-la. A tradução atribui indevidamente a Deus o governo expresso por «gubernanda», desfazendo o argumento sobre a função dos Bispos. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c05 [2]–[4]: round 2's fix to «gubernanda» in [3] is correct and sits well in its sentence; no new defects.
- Rejected: pt-BR/c05.md [3] — Round 2's fix of «ab ipso Deo gubernanda Imperatori tradita est» — Bellarmine's objection concerns the emperor's governing the Church (quid faciunt Episcopi?), so making God the giver and the emperor the governor is right. The sentence still reads well and agrees with the rhetorical question that follows.
- Rejected: pt-BR/c05.md [3] — 'a epístola carece de princípio' could be read as 'lacks principle' — 'princípio' means 'beginning' in Portuguese, and the next clause blames whoever published the opúsculo for the loss, which settles the sense.
- Rejected: pt-BR/c05.md [4] — 'reino eterno' where the source reads «alternum» — «alternum» is an OCR slip for «aeternum»; the translation follows the evident reading.
- Rejected: audit: adorar / honrar ×0 — Key Terms rows look unused — Round 1 already rejected this: the inflected forms occur and agree with the table.
