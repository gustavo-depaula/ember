# Diário de tradução — Primeiro Concílio de Latrão (1123) (pt-BR)

Fonte: la/, Latin Wikisource, Concilium Lateranum I, texto de *Conciliorum Oecumenicorum Decreta* (Bolonha 1962) conforme circulado pela Documenta Catholica Omnia.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Concilium Lateranum I | Primeiro Concílio de Latrão | Título português já existente nos metadados. |
| synodus Nicaena | Sínodo de Niceia | Convenção dos concílios irmãos. |
| Apostolica Sedes | Sé Apostólica | Convenção herdada. |
| Romana ecclesia / sancta Romana ecclesia | Igreja Romana / santa Igreja Romana | Convenção herdada. |
| Romani pontifices | Romanos Pontífices | Convenção herdada. |
| sancti patres / patres nostri | santos Padres / nossos pais | “Pais” onde a fonte diz apenas *patres nostros*. |
| episcopus / metropolitanus | bispo / metropolita | Convenções herdadas. |
| presbyter / diaconus / subdiaconus | presbítero / diácono / subdiácono | Convenções herdadas. |
| archidiaconus / archipresbyter / praepositus / decanus | arquidiácono / arcipreste / preboste / deão | Ofícios eclesiásticos. |
| abbas / monachus / conversi | abade / monge / conversos | Convenções herdadas. |
| cura animarum | cura de almas | Convenção herdada. |
| praebenda / beneficium ecclesiasticum | prebenda / benefício eclesiástico | Convenção herdada. |
| parochia / ecclesia parochialis | circunscrição / igreja paroquial | *Parochia* segue a convenção de Niceia II. |
| simonia | simonia | Termo técnico. |
| ordinatio / promotio / consecratio | ordenação / promoção / consagração | Vocabulário disciplinar. |
| deponere | depor | Convenção herdada. |
| excommunicatio / anathema | excomunhão / anátema | Censuras distintas. |
| sub (anathematis) districtione | sob a severidade do anátema | Fórmula recorrente. |
| a liminibus ecclesiae arceri | ser afastado dos umbrais da igreja | Fórmula recorrente. |
| canonica ultio | pena canônica | Fórmula recorrente. |
| irritus | nulo | Também para *irratas* da digitalização (erro por *irritas*). |
| alienatio / alienare | alienação / alienar | Termo jurídico. |
| tricennalis | por prescrição trintenária | Posse de trinta anos que gera direito. |
| infamia / infamis | infâmia / infame | Termo jurídico. |
| pax et trevia (treuga) dei | paz e trégua de Deus | Instituição medieval. |
| romipetae / peregrini / oratores | romeiros / peregrinos / peregrinos | *Oratores* (c. 44) também traduzido por “peregrinos”. |
| telonea / pedatica | portagens / pedágios | Tributos de trânsito. |
| iter Hierosolymitanum / Hispanicum | viagem de Jerusalém / da Espanha | Cruzadas no Oriente e na Península Ibérica. |
| Porticani | porticanos / habitantes do Pórtico | Nota 2. |
| Burdinus | Burdino | Nota 1. |
| Stephanus / Urbanus / Gregorius VII | Estêvão / Urbano / Gregório VII | Sem numeração acrescentada onde a fonte não a dá. |
| Otto / Hieremias / Philippus | Otão / Jeremias / Filipe | Sem identificação adicional. |
| sancta Maria rotunda / sanctus Nicolaus Barensis / sanctus Egidius | Santa Maria Rotonda / São Nicolau de Bari / Santo Egídio | Igrejas e santuários mencionados. |
| Beneventum / exarchatus Ravennas | Benevento / exarcado de Ravena | Formas portuguesas. |

## Decisões

- A digitalização não tem pontuação nem maiúsculas; a tradução usa pontuação e maiúsculas normais do português. Não se acrescentam números de cânones, pois o texto latino não os traz.
- Nota do tradutor 1 (c. 10): identificação de Burdino como o antipapa Gregório VIII.
- Nota do tradutor 2 (c. 23): os *Porticani* como habitantes do Pórtico de São Pedro, em Roma.
- *Praesumere* traduzido por “ousar” nas proibições (“se alguém ousar…”), em vez do decalque “presumir”.
- *Interdicimus et prohibemus* (c. 25) e *praecipimus et … interdicimus* (c. 38) mantidos como dois verbos: “interditamos … e proibimos”, “ordenamos, e … proibimos”.
- A descrição pt-BR do book.json dizia “contra … a cruzada”, o que invertia o sentido; foi corrigida para registrar a indulgência da cruzada e as uniões entre consanguíneos, como na descrição inglesa.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 2 minor. Full read of 50 paragraphs and 2 notes. The text is faithful and complete. Fixed an unconfirmed 'deposto' in note 1 and a wrong source pair cited in the journal.
- `pt-BR/ch001.md`: “foi capturado e deposto em 1121, no pontificado de Calisto II.” → “foi capturado em 1121, no pontificado de Calisto II.” — Burdino was captured at Sutri in 1121 and imprisoned; there was no formal deposition then. The note is cut back to the certain fact.
- `pt-BR/translation-journal.md`: “*Interdicimus et prohibemus* (c. 25, 38) mantidos como dois verbos” → “*Interdicimus et prohibemus* (c. 25) e *praecipimus et … interdicimus* (c. 38) mantidos como dois verbos” — Para 38 reads 'praecipimus et … interdicimus', not 'interdicimus et prohibemus'. The journal misstates the source pair.
- Rejected: pt-BR/ch001.md [22] — 'morientium poenitentias' (plural) rendered as 'a penitência dos moribundos' (singular) — The generic singular gives the same sense in Portuguese.
- Rejected: pt-BR/ch001.md [47] — 'seu forte Philippum' rendered 'e porventura Filipe' — The rendering keeps the hedge 'forte' and the list sense; it is a defensible choice.
- Rejected: pt-BR/ch001.md [35] — 'desprezar dar satisfação' reads awkwardly — It is grammatical and faithful to 'contempserit satisfacere'. This is a style matter.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Lidos os 50 parágrafos, as duas notas, os metadados e o diário; encontrada uma inversão de sentido.
- `pt-BR/ch001.md` [33]: “que se sabe estarem a seu serviço” → “nas quais se sabe que exercem o ministério” — O latim diz que os monges prestam serviço nas igrejas; a tradução inverte a relação, colocando as igrejas a serviço dos monges. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [32]-[34] and notes 1-2: the round 2 fix in [33] is correct, and no new defects were found.
- Rejected: pt-BR/ch001.md [33] — Check of the round 2 fix 'nas quais se sabe que exercem o ministério' — It renders 'quibus ministrare noscuntur' correctly: the monks minister in the churches. The implicit subject carries over from the previous paragraphs, and concord with 'não tenham presbíteros' and 'os quais lhe respondam' is intact.
- Rejected: pt-BR/ch001.md [34] — 'usque tertio' rendered 'até três vezes' — This is the standard sense of the canonical triple admonition, so it is faithful.
