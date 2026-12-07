# Diário de tradução — O governo da alma (pt-BR)

Fonte: la/, S. Bonaventurae Decem opuscula ad theologiam mysticam spectantia, ed. 2 (Ad Claras Aquas, Quaracchi: Collegium S. Bonaventurae, 1900), transcrição OCR sem as notas críticas dos editores.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Bonaventura | São Boaventura | Conforme as obras irmãs. |
| De regimine animae | O governo da alma | Título conforme book.json. |
| anima mea | minha alma | Destinatária feminina, tratada por tu. |
| optimus Deus | Deus sumamente bom | Conserva o superlativo. |
| Altissimus / Piissimus / Sanctissimus | Altíssimo / Piedosíssimo / Santíssimo | Conserva a tríade que estrutura os conselhos. |
| potentia / sapientia / iustitia | poder / sabedoria / justiça | Atributos divinos. |
| misericordia / pietas | misericórdia / piedade | Mantida a distinção. |
| Spiritus sanctus | Espírito Santo | Conforme as obras irmãs. |
| Sacramentum altaris | Sacramento do altar | |
| Seraphim | Serafins | Conforme as obras irmãs. |
| cor humile / devotum / illibatum | coração humilde / devoto / imaculado | |
| gratia / gloria | graça / glória | |
| poenitentia / compunctio / satisfactio | penitência / compunção / satisfação | |
| timor / dolor / ardor | temor / dor / ardor | Conservada a tríade. |
| modestia | moderação | Abrange a medida no uso das coisas, na disciplina e na conduta exterior. |
| honestas | decoro | No contexto da apresentação e da conduta exterior. |
| regularis observantia | observância regular | Conforme a obra irmã sobre as virtudes do superior religioso. |
| superiores / pares / inferiores | superiores / iguais / inferiores | |
| divina complacentia | agradar a Deus | Explicita a orientação do desejo para o agrado divino. |
| divina conformitas | conformidade com Deus | |
| divina comprehensio | posse de Deus | Fruição definitiva associada à visão do Pai; não compreensão exaustiva da essência divina. |
| horae canonicae | horas canônicas | |
| Crucifixus | Crucificado | |
| Apostolus / Psalmista / Propheta | Apóstolo / Salmista / Profeta | Conforme as convenções das obras irmãs. |
| in saecula saeculorum. Amen. | pelos séculos dos séculos. Amém. | Fórmula conclusiva. |
| Explicit | Fim | Rubrica de encerramento. |

## Decisões

- Conservados os 18 parágrafos da transcrição, inclusive as divisões que interrompem períodos. As palavras latinas partidas entre parágrafos foram traduzidas integralmente no primeiro deles, mantendo-se no seguinte a continuação sintática.
- A alma é a interlocutora em todo o tratado: mantidos tu e a concordância feminina. Nas citações dirigidas a Deus, empregado vós.
- Corrigidos na tradução os erros inequívocos de OCR, como “oplimo”, “AUissime”, “senlis”, “supporlantis”, “coyiiiHbulati”, “meinbrorum” e “Ve7ii”. No §2, o segmento corrompido “mmXdi.” foi entendido como “cuncta”, por paralelismo com as duas cláusulas anteriores; no §10, “dXiniQ” foi entendido como “attente”, na sequência “atenta, devota e reverentemente”.
- Os sinais isolados de apóstrofo, asterisco e barra invertida foram tratados como resíduos de OCR ou de chamadas do aparato suprimido, conforme a descrição da fonte. Não há notas definidas no trecho recebido; nenhuma foi reconstruída.
- As citações bíblicas seguem o teor do latim fornecido. Não foram acrescentadas referências ausentes da fonte.
- No §6, conservada a enumeração “naturezas, Escrituras, atos de justiça, misericórdias, dons gratuitos e prêmios prometidos”, sem reduzir seus elementos a uma paráfrase coletiva.
- No §7, “divina comprehensio” foi traduzido por “posse de Deus”, em relação à visão manifesta do Pai eterno.
- No §10, mantida a imagem dos “seios da tua mente” e do “pequeno feixe de mirra”, sem substituir a linguagem nupcial por explicação.
- Não foram acrescentadas notas do tradutor: as escolhas terminológicas que exigem registro foram reunidas neste diário.

## Review log

### Round 1 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Lidos integralmente os 18 parágrafos, os metadados, o diário e todos os alertas mecânicos; encontrado um defeito de tradução.
- `pt-BR/textus.md` [6]: “pela ação de múltiplas graças” → “pelas múltiplas ações de graças” — A expressão latina «actionem multiplicium gratiarum» designa o agradecimento a Deus; a tradução desfaz a expressão portuguesa «ação de graças» e passa a falar da ação de várias graças. *(meaning)*
- Rejected: pt-BR/textus.md [2–4, 6–8, 10–13, 15–16] — Divergências nos marcadores de ênfase. — Decorrem da aplicação de negrito aos números dos parágrafos e da remoção de asteriscos isolados do OCR ou do aparato suprimido. Não há perda de ênfase textual identificável.

### Round 2 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of the 18 paragraphs, book.json, the journal and the audit flags; no defects found.
- Rejected: pt-BR/textus.md [9] — “Traspassai” looks like a misspelling of “Trespassai”/“Transpassai”. — “traspassar” is a registered variant of the verb in the VOLP, so it is not a spelling error.
- Rejected: pt-BR/textus.md [7] — “spiritum virtutis” is rendered “espírito de fortaleza” and not “espírito de virtude”. — The Latin “virtus” here means strength for the work of reparation; “fortaleza” is a faithful rendering.
- Rejected: pt-BR/textus.md [16]–[17] — “quotidiana confitendo peccata et deplorando” is split across paragraphs as “dos pecados de cada dia, fazendo a confissão e deplorando-os”. — The sense is complete and the syntax carries across the transcription's own paragraph break, as the journal documents.
- Rejected: pt-BR/textus.md [2]–[16] — The emphasis markers differ from the source (mechanical audit). — The differences come from the bold paragraph numbers and from removing stray OCR asterisks. Round 1 already rejected this finding, and there is no new argument.
