# Diário de tradução — Vida de São Félix, Confessor (pt-BR)

Fonte: la/, *Vita Felicis confessoris* (Beda) na Wikisource latina, a partir do TEI do Corpus Corporum de Migne, PL 94.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | como em `book.json` |
| Felix | Félix | jogo com *felix*, "feliz"; ver nota do tradutor 2 |
| Paulinus | Paulino | Paulino de Nola, "o venerável Pai Paulino" |
| Nola Campaniae civitas | Nola, cidade da Campânia | |
| Hermias | Hérmias | pai e irmão de Félix |
| Maximus | Máximo | bispo de Nola |
| Quintus | Quinto | compresbítero de Félix |
| Cassianus / Prudentius | Cassiano / Prudêncio | |
| confessor | confessor | |
| beatus / beatissimus | bem-aventurado / beatíssimo | |
| antistes / episcopus | bispo | ambos "bispo"; o português não tem um par natural |
| presbyter / presbyterium / compresbyter | presbítero / presbiterado / compresbítero | |
| lector / exorcista | leitor / exorcista | graus menores |
| Pater (Máximo) | pai | minúscula, para não confundir com Deus Pai no mesmo parágrafo |
| Psalmista | o Salmista | |
| lignum dominicae crucis | lenho da cruz do Senhor | |
| rusticus | camponês / rústico | "rústico" onde Beda joga com *rustice* |
| persecutionis turbo | turbilhão da perseguição | |

## Decisões

- As citações bíblicas que Beda não referencia (Mateus 10:23, Salmo 22:4, Salmo 30:21, 1 Coríntios 6:12, Mateus 5:3, Salmo 54:23, Mateus 7:8, Salmo 9:38, Tiago 1:12) ficam sem referência no texto, traduzidas da redação de Beda.
- ¶2: nota do tradutor 1 sobre Cassiano de Ímola e Prudêncio, sem locus preciso.
- ¶4: nota do tradutor 2 sobre o jogo com o nome *Felix*, que percorre toda a obra.
- ¶14: nota do tradutor 3 sobre a alusão ao velo de Gedeão (Juízes 6).
- ¶13: o dístico de Paulino ("aranea murus / murus aranea") vai em prosa, com a inversão mantida. Os pontos de omissão antes do dístico ficam como na fonte. *tremulis aranearum casibus* lido como *cassibus*, "teias".
- ¶14: a fonte traz *mata*, erro tipográfico de *mala*; traduzido "males".
- ¶14: a fonte termina sem ponto final ("ministravit"); acrescentado.
- ¶16: a fonte não fecha as aspas do discurso de Félix; fechadas depois de "enutriet".
- ¶19: *ipse lignum addendo restinxit* traduzido "acrescentando um lenho", para manter o jogo entre a lenha que o fogo consome e o lenho da cruz.
- ¶19: o marcador da Wikisource "Categoria:Patrologiae Cursus Completus", no fim do parágrafo, não é texto de Beda e foi omitido.
- As aspas « » da fonte passam a “ ”.

## Review log

### Round 1 (claude, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral dos 19 parágrafos, das notas, do diário e do book.json; dois erros de fidelidade corrigidos (¶12 nec prorsus fefellit, ¶14 scienter).
- `pt-BR/vita-felicis.md` [12]: “E não mentiu de todo:” → “E de modo algum mentiu:” — a fonte diz "Nec prorsus fefellit", isto é, não enganou em nada; "não mentiu de todo" sugere que mentiu em parte *(meaning)*
- `pt-BR/vita-felicis.md` [14]: “se servia sabiamente o próprio Senhor” → “se servia conscientemente o próprio Senhor” — a fonte diz "nescientis scienter": *scienter* é "conscientemente", em contraste com a ignorância da mulher, não "sabiamente" *(meaning)*
- Rejected: pt-BR/vita-felicis.md [13] — audit: espaço antes de pontuação em ". . . . . ." — são os pontos de omissão da fonte antes do dístico, mantidos como decidido no diário
- Rejected: pt-BR/translation-journal.md (Termos) — audit: linha “latim”/“português” — é o cabeçalho da tabela, não um termo traduzido
- Rejected: pt-BR/vita-felicis.md [7] — "vel ad mortem usque coegit" traduzido "até à beira da morte" — *vel* tem aqui valor de "quase", e o bispo não morre; a leitura é defensável
- Rejected: [^3] — velo de Gedeão: molhado ou seco? — Beda alude à primeira prova (Juízes 6,37-38), em que o velo fica molhado e o chão seco; a nota está correta

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 0 minor. Leitura integral dos 19 parágrafos, das três notas, do diário, dos metadados e das indicações da auditoria: dois defeitos de sentido.
- `pt-BR/vita-felicis.md` [9]: “desfazendo assim a uva na sua boca, derramou-lhe” → “espremendo assim a uva, derramou-lhe na boca” — No latim, a uva é desfeita e o suco é derramado na boca do bispo; a tradução situa o desfazer da uva dentro da boca. *(meaning)*
- `book.json`: “escondido por uma teia de aranha e alimentado por um anjo.” → “escondido por uma teia de aranha e alimentado pela providência divina.” — O anjo liberta e guia Félix; quem lhe leva alimento é uma mulher, por ação divina, conforme o parágrafo 14. *(meaning)*
- Rejected: pt-BR/vita-felicis.md [13] — A posição de “com as trêmulas teias das aranhas” pode sugerir ligação com “perseguiam”. — O complemento também pode ligar-se a “escondeu”, conforme o latim; o contexto permite recuperar essa leitura, sem erro objetivo.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read: ¶8–10 e book.json verificados contra o latim; as duas correções da rodada 2 estão certas e não há outros defeitos nos trechos mostrados.
- Rejected: pt-BR/vita-felicis.md [9] — Correção da rodada 2: “espremendo assim a uva, derramou-lhe na boca” — Está correta. Em “sic ori ejus resoluta uva … infudit”, *ori ejus* é dativo de *infudit* e *resoluta uva* é ablativo absoluto. A frase corrigida tem regência e concordância certas.
- Rejected: book.json description.pt-BR — Correção da rodada 2: “alimentado pela providência divina” — Está correta. O anjo liberta e guia Félix; quem o alimenta é a mulher, movida por Deus. O “fed by an angel” do campo en-US fica fora do escopo da revisão pt-BR.
- Rejected: pt-BR/vita-felicis.md [8] — “a porta do cárcere estava aberta para eles”, traduzindo *sibi* — Aqui *sibi* abrange Félix e o anjo, em oposição a *caeteris*; o plural é fiel.
