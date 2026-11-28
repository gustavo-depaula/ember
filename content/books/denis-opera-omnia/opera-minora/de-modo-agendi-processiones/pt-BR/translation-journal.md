# Diário de tradução — Sobre o modo de fazer procissões e venerar os santos (pt-BR)

Fonte: la/, *Doctoris Ecstatici D. Dionysii Cartusiani Opera Omnia*, tom. XXXVI (Monstrolii–Tornaci, 1896–1913), lido das digitalizações (research/denis-carthusian).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dionysius Cartusianus | Dionísio, o Cartuxo | como no `book.json` |
| processio / processionaliter circumferre | procissão / levar em procissão | |
| deportatio sacrorum / reliquiarum | trasladação dos objetos sagrados / das relíquias | termo tradicional para o transporte solene de relíquias |
| sacra | objetos sagrados / coisas sagradas / ritos sagrados | conforme o contexto (ritos, no caso dos gentios) |
| reliquiæ Sanctorum | relíquias dos Santos | maiúscula da fonte em *Sanctus* |
| patronus | padroeiro | |
| insolentiæ | insolências | |
| potationes | bebedeiras | |
| dissolutiones | dissoluções | |
| abusiones | abusos | |
| curiositates / curiosi ornatus | curiosidades vãs / adornos rebuscados | |
| pompositates / pompatici apparatus | ostentações / aparatos pomposos | |
| fabulationes / loquacitates | conversas fiadas / tagarelices | |
| crapula | crápula | |
| religio / latria / superstitio | religião / latria / superstição | |
| zelus domus Dei | zelo da casa de Deus | |
| consulatus (urbis) | conselho (da cidade) | |
| politia / commune bonum politiæ | comunidade, governo civil / bem comum da vida civil | |
| consuetudo prava / mala | mau costume | |
| Christifidelis | fiel de Cristo | como em *De sacra communione frequentanda* |
| prælati et præsules | prelados e pastores | |
| Decretum / Decretales / Sextus | Decreto / Decretais / Sexto das Decretais | |
| secunda secundæ | Segunda da Segunda Parte | |
| Summa Durandi / Summa confessorum | Suma de Durando / Suma dos Confessores | |
| Aurea legenda | Legenda Áurea | |
| Petrus de Aliaco | Pedro de Ailly | |
| Henricus de Gandavo | Henrique de Gand | |
| Guillelmus Parisiensis | Guilherme de Paris | |
| Eunomius / Vigilantius / Dormitantius | Eunômio / Vigilâncio / Dormitâncio | |
| Damascenus | o Damasceno | |
| Raimundus | Raimundo | |
| Amandus | Amando | destinatário; tratamento com *tu* |
| Obededom / Gabaa / Bethsamitæ / Oza | Obed-Edom / Gabaá / os bet-samitas / Oza | |
| Paralipomenon | Crônicas | |
| I–IV Reg. | 1–2 Samuel, 1–2 Reis | numeração da Vulgata convertida, como no livro irmão |
| Eccl. / Eccle. | Eclesiástico / Eclesiastes | |

## Decisões

- Títulos dos santos seguem a fonte: “S. Thomas” → Santo Tomás; “Thomas” sem título → Tomás; o mesmo para Agostinho, Jerônimo e Gregório.
- Numeração dos Salmos mantida como na fonte (Vulgata).
- As citações bíblicas no texto seguem o latim do autor, sem aspas, como na fonte; as não referenciadas (p. ex., Mateus 16:26 em c001) ficam sem referência.
- As notas de rodapé da edição estão frequentemente deslocadas ou corrompidas pela leitura OCR (p. ex., c005 nn. 1–7 pertencem ao art. 3; c003 n. 10 “Lucas 13:50” por 24:50; c009 n. 6 bloco de três referências). Foram mantidas como estão na fonte, só com os nomes dos livros em português e o formato capítulo:versículo; “1b.” (c009 n. 1) lido como “Ibid.”, “lit.” (c008 n. 3) como “tít.”.
- A nota “¹ Ex editione Coloniensi…” (c003 [4]) e o título repetido com “¹” (c001 [8]) ficam no lugar em que a fonte os põe.
- Notas do tradutor: c001 n. 5 (jogo *o amande Amande*); c005 n. 8 (*Vigilantius/Dormitantius*, trocadilho de Jerônimo); c005 n. 9 (Tertuliano é anterior a Eunômio; a atribuição é do autor).
- *intimorati* (c001) → “sem temor de Deus”; *monarchia* (c011) → “o império do mundo”; *in profestis* (c010) → “nas vésperas das festas”.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos capítulos c001 a c011, do book.json e do diário: nenhum defeito encontrado; as duas sinalizações da auditoria são falsos positivos.
- Rejected: pt-BR/c009.md [3] — Auditoria: parênteses de *(inquit)* ausentes no PT — O *inquit* foi vertido como verbo de dicção na oração principal ("E Cristo, alegando esta autoridade…, diz: Hipócritas…"); nada se perdeu.
- Rejected: pt-BR/translation-journal.md (Termos) — Auditoria: “latim”/“português” e “fiel de cristo” com 0 ocorrências — “Latim | Português” é o cabeçalho da tabela, não um termo; *Christifideles* ocorre só no plural (c005 [3]) e está vertido como “fiéis de Cristo”, conforme a tabela.
- Rejected: pt-BR/c001.md [5] — *incomprehensibilis altitudo* vertido como “profundidade” — *Altitudo* aqui ecoa Rm 11,33 (*O altitudo divitiarum*), tradicionalmente “profundidade” em português; não há erro de sentido.
- Rejected: pt-BR/c011.md [5] — A condicional *si urbs illa experitur, putat aut dicit* foi desdobrada em afirmação seguida de “Se é assim” — O “Se é assim” devolve à frase o valor hipotético, e a apódose segue fiel ao latim; é reestruturação defensável.
- Rejected: pt-BR/c009.md [10] n. 5 — “Eccl. 11, 15” vertido como “Eclesiástico 2:15” — “11” é leitura OCR de “ii”; o verso citado, *Væ dissolutis corde*, é Eclo 2, conforme a política do diário para as notas.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral de c001–c011, notas, book.json e diário; encontrado um defeito menor de formatação, sem defeitos de sentido.
- `pt-BR/c007.md` [3]: “no Decreto, De Consecratione, distinção 3” → “no Decreto, *De Consecratione*, distinção 3” — O título conservado em latim deve estar em itálico, conforme a regra de formatação.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Leitura delta de c007 [2]–[4]: a correção do itálico em *De Consecratione* está certa e não há defeitos nos parágrafos mostrados.
- Rejected: pt-BR/c007.md [3] — Auditoria: 2 marcadores de ênfase no PT e 0 na fonte — São o itálico de *De Consecratione*, título conservado em latim, acrescentado pela correção da rodada 2; está correto.
- Rejected: pt-BR/c007.md [3] — A frase *Quum ergo … constat quod …* foi dividida em duas (“Ora, … Consta, pois, …”) — O valor causal e a conclusão são mantidos; é uma reestruturação defensável, sem perda de conteúdo.
- Rejected: pt-BR/c007.md [4] — *constat eas … esse eliminandas* vertido por “estes devem ser … eliminados” — O antecedente é uma enumeração de gêneros mistos; a concordância no masculino plural é regular em português. O *præfatis* está vertido em “as referidas”.
- Rejected: pt-BR/translation-journal.md (Termos) — Auditoria: “latim”/“português” e “fiel de cristo” com 0 ocorrências — Já rejeitado na rodada 1: “Latim | Português” é o cabeçalho da tabela, e *Christifideles* aparece só no plural, vertido como “fiéis de Cristo”.
