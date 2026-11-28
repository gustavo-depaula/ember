# Diário de tradução — Sermão nas Exéquias de Henrique VII (pt-BR)

Fonte: en-US/, transcrição EEBO-TCP A00779 (Londres: W. de Worde, 1509), ortografia original.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Henry the VII | Henrique VII | |
| our late kynge and souerayne | nosso falecido rei e soberano | "late" = falecido; "há pouco nosso rei" no ¶2 inicial |
| almyghty god | Deus todo-poderoso | |
| our sauyour cryst Jhesu | nosso Salvador Cristo Jesus | ordem da fonte mantida |
| dirige | *Dirige* | Ofício dos Defuntos; nota do tradutor |
| lent | Quaresma | "mydlent" → "meio da Quaresma" |
| sacrament of penaunce / of ye auter / of anelynge | sacramento da penitência / do altar / da unção | |
| monstraunt | custódia | |
| closet | oratório | capela privada do rei |
| suffrages | preces | respostas da unção |
| collecte | coleta | |
| Jugement | juízo | |
| ryghtwyse / Juste | justo | |
| repentaunce | arrependimento | |
| tournynge / conuersyon | conversão | |
| custody / tuicyon | guarda / proteção | |
| my lordes & maysters | meus senhores e mestres | tratamento por *vós* |
| pater noster | *pater noster* | latim mantido |
| marke / li. | marco / libra | nota do tradutor sobre o marco |
| Solon / Cresus / Senec / Arystotle / Crysostome / Cietro (Cicero) | Sólon / Creso / Sêneca / Aristóteles / Crisóstomo / Cícero | |
| saynt Austyn / saynt Anthony / Arsenius / abbot Hely | Santo Agostinho / Santo Antão / Arsênio / abade Elias | |
| Manasses / Achab / Hely (prophet) / Ethay / Absolon / Abner | Manassés / Acab / Elias / Itai / Absalão / Abner | |
| Hanyball | Aníbal | |
| boke of the kynges / paralipomenon | livro dos Reis / Paralipômenos | numeração da Vulgata, como na fonte |
| ecclesiasticus / eccliastes | Eclesiástico / Eclesiastes | atribuições da fonte mantidas |

## Decisões

- **Latim.** As citações latinas ficam como a transcrição as dá, com abreviaturas, tis e separações (`dn̄s`, `quacū que`, `aurein`, `Canitas`), em itálico. Só a tradução vem da fonte; onde Fisher não traduz, nada se acrescenta no texto.
- **Barras (/).** As virgulas da edição de 1509 são pontuação e viram vírgula, ponto e vírgula ou ponto, conforme a sintaxe portuguesa.
- **Lacunas […].** As cinco lacunas caem em palavras de leitura inequívoca ("h[…]s lyf", "[…]orde", "go[…]", "[…]o", "[…]eioysynge") e são traduzidas pelo sentido, sem marcador.
- **Erros de transcrição em nomes.** "Cietro … be oratore" → "Cícero … *De oratore*"; "depnīa" → *De poenitentia*. Nas citações latinas, os erros ficam.
- **"x. M. l. masses"** → "dez mil missas"; o "l." é lido como parte da abreviatura.
- **"wolde pretende a full grete pyte"** → "manifestariam": "pretend" ainda significava "professar, mostrar".
- **Tratamento.** Deus em oração ("O my lorde delyuer my soule") → *vós* ("livrai"). Henrique VII na apóstrofe, Davi na fala de Itai e Elias na fala de Deus sobre Acab → *tu*. A alma no Salmo 114 → *tu*.
- **Notas do tradutor:** 1, *Dirige*; 2, a citação atribuída ao Eclesiástico está em Provérbios 20:9; 3, o marco; 4, eco de Eclesiastes 9:1; 5, o abade Elias e os Padres do deserto; 6, os seis nomes da lista de Aníbal designam três generais romanos.
- **book.json.** O nome em pt-BR passou de "Exequias" para "Exéquias". Na descrição, "em São Paulo" foi trocado por "na Catedral de São Paulo, em Londres", porque o leitor brasileiro entenderia a cidade.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Leitura completa de chapter-01 [1]-[4], das notas, do diário e do book.json; nenhum defeito encontrado.
- Rejected: pt-BR/chapter-01.md [2]-[4] — Auditoria mecânica: marcadores de ênfase diferem (fonte 0, pt-BR 42/44/50) — O itálico marca as citações latinas mantidas, como manda a regra da casa e a decisão do diário; não é um defeito.
- Rejected: pt-BR/chapter-01.md [3] — "lembrando aqui a proximidade da sua morte" para "where here remembrynge" — O "here" da fonte é provavelmente "he", mas "aqui" (neste mundo) não altera o sentido; não há defeito objetivo.
- Rejected: pt-BR/chapter-01.md [2] — "compassyon & flowe of teres" traduzido por "compunção" — No inglês da época "compassion" podia significar dor ou sofrimento interior; "compunção" é defensável no contexto da penitência.
- Rejected: pt-BR/chapter-01.md footnotes — Notas 1-6 verificadas como afirmações de fato — Estão corretas: o Dirige e o Salmo 114 nas Vésperas dos defuntos; Pr 20,9; o marco de 13s 4d; Ecl 9,1; Elias, Arsênio e Antão nas Vidas dos Padres; Paulo, Graco e Marcelo e as honras que Aníbal prestou aos seus corpos.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral dos quatro parágrafos, das seis notas, do diário e do book.json; encontrada apenas uma identificação incorreta no diário.
- `pt-BR/translation-journal.md`: “e Acab na fala de Deus a Elias → *tu*” → “e Elias na fala de Deus sobre Acab → *tu*” — O destinatário do tratamento por tu é Elias; Acab é mencionado em terceira pessoa.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Leitura delta: verificada a única correção do diário (Elias como destinatário do tu), que está correta; nenhum defeito novo.
- Rejected: pt-BR/translation-journal.md — Correção que muda o destinatário do *tu* de Acab para Elias — Está correta: em 1 Rs 21,29 Deus se dirige a Elias e menciona Acab em terceira pessoa.
- Rejected: pt-BR/chapter-01.md [2]-[4] — Auditoria mecânica: marcadores de ênfase diferem (fonte 0, pt-BR 42/44/50) — Já rejeitado na rodada 1: o itálico marca as citações latinas mantidas, conforme a regra da casa.
