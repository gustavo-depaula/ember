# Diário de tradução — As cinco festas do Menino Jesus (pt-BR)

Fonte: la/, S. Bonaventurae Decem opuscula ad theologiam mysticam spectantia, 2ª edição, Quaracchi, Collegium S. Bonaventurae, 1900; transcrição OCR indicada em book.json.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Bonaventura | São Boaventura | Conforme as obras irmãs. |
| De quinque festivitatibus pueri Iesu | As cinco festas do Menino Jesus | Título de book.json. |
| Verbum incarnatum | Verbo encarnado | Conforme a terminologia das obras irmãs. |
| anima devota / mens devota | alma devota / mente devota | Distinção conservada. |
| anima | alma | Destinatária feminina, tratada por tu; suas forças, no plural, recebem vós. |
| Spiritus sanctus | Espírito Santo | Conforme as obras irmãs. |
| Pater luminum | Pai das luzes | |
| Altissimus | Altíssimo | Conforme as obras irmãs. |
| conceptio / conceptus | concepção / concepção, o que foi concebido | Segundo o contexto da maternidade espiritual. |
| propositum | propósito | Resolução espiritual que deve realizar-se por obras. |
| affectus / affectio | afeto | Conforme o contexto, também desejo ou disposição afetiva. |
| contritio / poenitentia | contrição / penitência | Conservada a distinção. |
| gratia / gloria | graça / glória | Conforme as obras irmãs. |
| pietas / devotio | piedade / devoção | Conservada a distinção. |
| conversatio | conduta, convivência | Segundo o contexto. |
| complexio | compleição | Constituição corporal na medicina antiga. |
| religio | observância religiosa | No fragmento sobre alimentação e enfermidades. |
| Maria / Elisabeth | Maria / Isabel | |
| Maria Magdalena / Aegyptiaca | Maria Madalena / Maria Egipcíaca | O nome elíptico da segunda é explicitado. |
| Catharina / Caecilia | Catarina / Cecília | |
| Gregorius / Isidorus / Bernardus | Gregório / Isidoro / Bernardo | Sem acrescentar títulos ausentes da fonte. |
| Bethlehem / Iuda / Ierusalem | Belém / Judá / Jerusalém | |
| mundi machina | máquina do mundo | Conforme o Breviloquium. |
| virtus | poder, força, virtude | Poder nos efeitos do nome de Jesus; força nas faculdades; virtude no sentido moral. |
| aurum / thus / myrrha | ouro / incenso / mirra | |
| passibilitas | passibilidade | Capacidade de sofrer. |
| remunerator | remunerador | Aquele que concede a recompensa. |
| fruitio | fruição | |
| in saecula saeculorum. Amen. | pelos séculos dos séculos. Amém. | Conforme as obras irmãs. |
| Explicit | Fim | Conforme as obras irmãs. |

## Decisões

- Conservados os 58 parágrafos recebidos, inclusive divisões no meio de frases, palavras partidas, subtítulos separados e cabeçalhos de página. Quando necessário à sintaxe portuguesa, a palavra repartida foi concluída no primeiro dos dois parágrafos.
- O prólogo termina abruptamente em “cogitatio-”; a tradução conserva o truncamento em “pensa-”, sem reconstruir o trecho ausente.
- Os cabeçalhos intrusivos dos parágrafos 4 e 19 foram traduzidos; os resíduos de paginação “22o” e “'los” foram conservados, pois sua leitura numérica não é segura.
- Corrigidos erros inequívocos de OCR, como “Lesus”, “igilur”, “noQien” e “Claraa”. Na numeração autoral, “0.”, “8.” e “k.” foram lidos como 5, 3 e 4, respectivamente, pela sequência imediata.
- O parágrafo 15 começa com um fragmento incompleto e contém o final de uma citação cujo início não foi fornecido. Traduzido o conteúdo recuperável, sem inventar sujeito, abertura ou atribuição.
- Os parágrafos 18 e 44 são notas editoriais inseridas no corpo, ambas identificadas por “2”, sem marcadores Markdown correspondentes. Foram integralmente traduzidos e mantidos em seus lugares, sem criar vínculos conjecturais.
- No parágrafo 18, “12, 24” foi interpretado como 12:2–4, coerente com o trecho paulino mencionado. No parágrafo 44, manteve-se Romanos 1:2 e seguintes conforme a leitura recebida, sem substituição conjectural por outra referência.
- No trecho muito corrompido do parágrafo 44, a frase entre a citação de Romanos 10:10 e “Est enim iustitia panis” foi entendida como “Iustitia quidem in corde, panis in domo”, pela sequência legível e pelo paralelismo imediato.
- Conservadas as interpretações tradicionais dos nomes Maria, Belém e Judá como argumentos do autor, sem apresentá-las como conclusões filológicas modernas.
- As falas dirigidas a Deus recebem vós; as exortações à alma recebem tu. A súplica coletiva dos três reis conserva a primeira pessoa do plural.
- Na oração final, o feminino de “indignam” e “ingratam” foi mantido, pois quem fala é a alma.
- Conservada a remissão a “outro tratado, na primeira meditação”, sem identificar uma obra não nomeada na fonte.
- Nenhuma nota do tradutor foi acrescentada; os problemas materiais da transcrição ficam documentados neste diário.
- Preservadas as entradas pt-BR já existentes em book.json; acrescentados pt-BR a languages e o título português ao sumário.

## Review log

### Round 1 (codex, full read)
Verdict: 2 meaning-level, 1 minor. Lidos integralmente os 58 parágrafos, os metadados, o diário e todos os alertas mecânicos; encontrados dois defeitos de sentido e um de regência.
- `pt-BR/textus.md` [44]: “A justiça, de fato, no coração, é pão na casa.” → “A justiça, de fato, no coração; o pão, na casa.” — Mesmo segundo a reconstrução registrada no diário, são duas expressões paralelas de localização: justiça no coração e pão na casa. A tradução as fundiu numa identificação. *(meaning)*
- `pt-BR/textus.md` [53]: “agora às moradas da Jerusalém celeste, aos palácios da cidade do alto, além das montanhas.” → “já não às montanhas, mas às moradas da Jerusalém celeste, aos palácios da cidade do alto.” — “Non iam in montana sed” significa “já não às montanhas, mas”; “além das montanhas” elimina a oposição expressa pelo autor. *(meaning)*
- `pt-BR/textus.md` [57]: “indigna e ingrata por todos os vossos dons que por vós me foram concedidos” → “indigna de todos os vossos dons que por vós me foram concedidos e ingrata por eles” — Corrige a regência de “indigna”, que exige “de”, conservando os dois qualificativos do latim.
- Rejected: pt-BR/textus.md [15] — Aspas de fechamento sem abertura. — O próprio fragmento latino conserva apenas o fechamento da citação; o diário documenta a ausência de seu início.
- Rejected: pt-BR/textus.md [7–57] — Marcadores de ênfase adicionais nos parágrafos numerados. — Correspondem à formatação dos números autorais em negrito, conforme a regra editorial fornecida.
- Rejected: pt-BR/textus.md [44] — Parênteses divergentes e referência aparentemente incorreta a Romanos 1:2. — Os parênteses apontados pertencem ao trecho corrompido do OCR; a referência reproduz a fonte e não deve ser corrigida conjecturalmente.
- Rejected: pt-BR/translation-journal.md — Ausência de “português” como tradução de “latim”. — “Latim” e “Português” são cabeçalhos das colunas, não um par terminológico.

### Round 2 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Leitura integral dos 58 parágrafos, do book.json, do diário e dos alertas mecânicos; um desvio de sentido em [8], uma troca de modo em [44] e um superlativo perdido em [57].
- `pt-BR/textus.md` [8]: “e tomada pelo anseio das meditações celestes” → “e angustiada por meditações celestes” — “meditationibus caelestibus anxiatur”: as meditações são a causa da inquietação (ablativo), não o objeto de um anseio; a tradução inverte a relação *(meaning)*
- `pt-BR/textus.md` [44]: “e já podes acolher com confiança aquele” → “e, seguro, acolhe já aquele” — “et securus iam suscipe”: imperativo, não permissão; o modo foi trocado
- NOT APPLIED (old text not found exactly once (0)): - `pt-BR/textus.md` [57]: “da doçura da jubilosa e deliciosíssima fruição” → “da doçura da jucundíssima e deliciosíssima fruição” — “iucundissimae et deliciosissimae”: o primeiro superlativo foi reduzido ao grau normal
- Rejected: pt-BR/textus.md [44] — “cfr. Rom. i, 2” talvez seja OCR de Rom 4:2 — Já rejeitado na rodada 1; a leitura não é um erro de OCR inequívoco e a regra proíbe correção conjectural
- Rejected: pt-BR/textus.md [44] — “plenamente digna” no feminino contra o latim “factus es dignus” — Pode concordar com “Belém”; leitura defensável
- Rejected: pt-BR/textus.md [57] — “Spiritus alme” traduzido por “vivificante” — “almus” (de “alo”, nutrir) admite o sentido de que dá e sustenta a vida; escolha defensável
- Rejected: pt-BR/textus.md [55] — “eu vos refarei” para “reficiam vos” — Mantém o jogo com “refecta”/“refeita” em [56]; sentido de restaurar é atestado

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of textus.md [7]–[9] and [43]–[45]: both previous fixes, [8] “angustiada por meditações celestes” and [44] imperative “acolhe”, are right; no new defects.
- Rejected: pt-BR/textus.md [44] — “seguro” (masculino) ao lado de “plenamente digna” (feminino) no mesmo período — “seguro” concorda com o destinatário masculino de Bernardo (“securus”, “oblitus sis”); “digna” concorda com “Belém”, leitura já aceita na rodada 2
- Rejected: pt-BR/textus.md [8] — “vindo do Pai das luzes” pode parecer deslocado de “a Patre luminum … fecundatur” — o particípio concorda com “espírito da graça” e conserva a origem no Pai; o sentido do latim se mantém
