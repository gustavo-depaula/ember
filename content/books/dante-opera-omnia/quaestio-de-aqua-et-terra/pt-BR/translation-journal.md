# Diário de tradução — Questão sobre a água e a terra (pt-BR)

Fonte: la/, Quaestio de aqua et terra on La Wikisource.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Dantes Alagherii | Dante Alighieri | forma usual, como no book.json |
| Phylosophus | o Filósofo | Aristóteles |
| Commentator / Comentator | o Comentador | Averróis |
| determinare / determinatio | determinar / determinação | termo técnico da disputa escolástica: a resolução do mestre |
| instantia / instare | objeção / fazer uma objeção | |
| questio | questão | |
| maior / minor | a maior / a menor | premissas do silogismo |
| consequentia / consequens | consequência / consequente | |
| locus a sufficienti divisione | tópico da divisão suficiente | lugar dialético |
| demonstratio potissima | demonstração potíssima | demonstração em sentido estrito |
| per impossibile | por redução ao impossível | |
| fallit secundum quid et simpliciter | comete a falácia do relativo e do absoluto | |
| ecentricus / concentricus | excêntrico / concêntrico | |
| gibbus / gibbosus | gibosidade / giboso | |
| circumferentia centralis sive regularis | circunferência central ou regular | |
| terra emergens / detecta | terra emersa / descoberta | |
| quarta habitabilis | quarta habitável | nota do tradutor |
| grave / leve | grave / leve | como substantivos da física aristotélica |
| gravitas | gravidade | |
| passiones | propriedades | |
| virtus (celi) / virtuatus | virtude (do céu) / dotado de virtude | potência ativa; *virtus ponderis* = força do peso |
| potissime petit centrum | busca o centro com a máxima força | |
| Natura universalis / particularis | Natureza universal / natureza particular | maiúscula como na fonte |
| Motor celi | Motor do céu | |
| mixtio / miscibilia / complexionatum | mistura / miscíveis / dotado de compleição | |
| primum mobile / spera nona | primeiro móvel / nona esfera | |
| celum stellatum / octava spera | céu estrelado / oitava esfera | |
| circulus equinoctialis | círculo equinocial | |
| astrologi | astrônomos | |
| Amphitrite | Anfitrite | o oceano; nota do tradutor |
| Gades / Ganges / Orosius / Ptolomeus | Cádis / Ganges / Orósio / Ptolomeu | |
| Mantua / Verona | Mântua / Verona | |
| Canis Grandis de Scala | Cangrande della Scala | |
| Predicamenta / Antepredicamenta | *Predicamentos* / *Antepredicamentos* | Categorias de Aristóteles |
| De Anima / Physica / Ad Nicomacum / Ethica | *Da alma* / *Física* / *A Nicômaco* / *Ética* | |
| Metaura | *Meteorológicos* | |
| De Celo et Mundo / De Celo | *Do céu e do mundo* / *Do céu* | |
| De Generatione Animalium | *Da geração dos animais* | |
| De Substantia Orbis | *Da substância do orbe* | Averróis |
| Priora | *Primeiros analíticos* | |

## Decisões

- Títulos de obras citadas vertidos ao português, em itálico; “livro I”, “livro II” para *primo*, *secundo*.
- *Astrologi* traduzido por “astrônomos”, pois Dante se refere a medições astronômicas (climas, eclipses).
- Os numerais romanos dos graus (CLXXX, XXIII, LXVII) mantidos como na fonte.
- *investigabiles vie eius* (Romanos 11:33) vertido por “insondáveis”, sentido da Vulgata; *altitudo* por “altura”, para manter o vocabulário de altura do tratado.
- *dilatrata* (literalmente “ladrada”) vertido por “debatida”, sem tentar reproduzir a imagem.
- *etiam mulieribus* e a ironia final sobre o clero ausente (“pobres do Espírito Santo”) mantidos literalmente.
- As citações bíblicas de 23 e 24, sem referência na fonte, ficam sem referência no texto; identificadas em notas do tradutor.
- Notas do tradutor: [^1] quarta habitável; [^2] figuras ausentes da transcrição; [^3] Anfitrite como o oceano; [^4] Gênesis 1:9; [^5] loci das citações de 24; [^6] Cangrande, igreja de Santa Helena e a data de 20 de janeiro de 1320.
- Aspas da fonte (« ») convertidas em “ ”.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of 27 paragraphs, footnotes, book.json and journal; translation complete and faithful, no defects found.
- Rejected: pt-BR/quaestio.md [4]–[25] — audit: emphasis markers differ from source — Italics mark the cited works' titles (*Predicamentos*, *Física*, *Da alma*, etc.), as the journal decides; the source has no markup for them.
- Rejected: pt-BR/quaestio.md [20] — audit: parentheses added — They replace the source's dashes around 'sunt homogenea ut aurum… ut ignis et terra'; the content is complete and the punctuation is not transplanted.
- Rejected: pt-BR/quaestio.md [16] — 'coequam' rendered 'uniforme' — The text glosses it at once as 'igualmente distante… em todas as partes'; the rendering is defensible.
- Rejected: pt-BR/quaestio.md [22] — 'illa declinatio non potuit esse propter magis appropinquare terre' rendered 'aquela declinação não pôde produzir isso por causa da maior aproximação' — This is an interpretive rendering of a compressed Latin sentence. It keeps the argument that the moon's closer approach would have favoured the other side.
- Rejected: pt-BR/quaestio.md [27] and [^6] — date reckoning 'sétimo depois dos idos de janeiro' — Both counts give 20 January (13 days before the Kalends of February). 20 January 1320 was a Sunday, so the note is correct.
- Rejected: [^5] — Scripture loci of the quotations — Jó 11:7 (Sofar), Sl 138:6 Vulgata, Is 55:9 (free), Rm 11:33 and Jo 8:21 / 13:33 all match the Vulgate.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral dos 27 parágrafos, das seis notas, de book.json e do diário, com conferência dos alertas mecânicos: um defeito menor de gramática.
- `pt-BR/quaestio.md` [25]: “E assim fica respondido aos argumentos.” → “E assim se responde aos argumentos.” — A construção passiva «fica respondido» não se ajusta ao complemento indireto «aos argumentos». A construção com «se» corrige a regência e preserva o encerramento das respostas: «Et sic ad argumenta».

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of [24]–[26] and the footnotes: the round-2 fix in [25] is correct and nothing else needs changing.
- Rejected: pt-BR/quaestio.md [25] — Check of the round-2 fix “E assim se responde aos argumentos.” — It renders «Et sic ad argumenta» faithfully, the regency with «aos argumentos» is correct, and it fits the next paragraph without repetition or concord problems.
- Rejected: pt-BR/quaestio.md [25] — audit: emphasis markers differ — The italics mark the title *Meteorológicos*, as the journal decides; round 1 already rejected this.
