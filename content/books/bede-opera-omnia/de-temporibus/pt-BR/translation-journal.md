# Diário de tradução — Sobre os Tempos (pt-BR)

Fonte: la/, *De temporibus* de Beda na Wikisource latina, a partir do TEI do Corpus Corporum da Patrologia Latina de Migne (PL 90, 1862, segundo Giles, 1843).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | "o venerável Beda" no argumento do prefácio |
| Caput / Praefatio | Capítulo / Prefácio | |
| momentum, punctum, minutum, pars | momento, ponto, minuto, parte | unidades da hora (c01) |
| feria | féria | ver nota em c04 |
| dies Dominicus / dies dominica | dia do Senhor / domingo | |
| hebdomada | semana | |
| Calendae, Nonae, Idus | calendas, nonas, idos | |
| bruma | solstício de inverno | |
| tempora (c08) | estações | |
| epactae | epactas | ver nota em c13 |
| concurrentes (septimanae dies) | concorrentes (dos dias da semana) | ver nota em c13 |
| saltus lunae | salto da lua | |
| incensio / accensio lunae | acendimento da lua | a lua nova |
| embolismus | (ano) embolísmico; embolismo | |
| cyclus / circulus decennovenalis | ciclo decenovenal | |
| ogdoas / hendecas | ogdóade / hendécade | |
| luna XIV paschalis | lua décima quarta pascal | |
| indictio | indicção | |
| ordo / linea (c13) | coluna | |
| argumenta (c14) | regras | |
| aetas | idade | as seis idades do mundo |
| Septuaginta interpretes | os Setenta intérpretes | |
| synodus / concilium | sínodo / concílio | distintos como na fonte; maiúscula no nome próprio (Sínodo de Niceia, Concílio de Calcedônia) |
| Dionysius | Dionísio | Dionísio, o Exíguo |
| Sylvester | São Silvestre | |
| Pythias Massiliensis / Thule | Píteas de Massília / Tule | |
| Britannia / Hispania | Bretanha / Hispânia | |
| Seth, Enos, Cainan, Malaleel, Jareth, Enoch, Mathusalem, Lamech | Set, Enós, Cainã, Malaleel, Jared, Henoc, Matusalém, Lamec | formas das Bíblias católicas |
| Arphaxat, Sale, Heber, Phalech, Reu, Seruch, Nachor, Thara | Arfaxad, Salé, Héber, Faleg, Reú, Sarug, Nacor, Taré | |
| Aoth, Abessa, Achialon, Labdon | Aod, Abesã, Aialon, Labdon | |
| Hieu, Joathan, Ochozias | Jeú, Joatão, Ocozias | |
| Antonius monachus | o monge Antão | |
| Cataphryges / Acephali | catafrígios / acéfalos | |

## Decisões

- Números: algarismos romanos da fonte passam a arábicos (`MDCLVI` → 1656); números escritos por extenso continuam por extenso ("annis quatuordecim" → "catorze anos").
- Datas romanas no formato tradicional português: "VIII Calend. Januarii" → "aos 8 das calendas de janeiro"; quando a fonte escreve a data em prosa ("septimo die ante Idus"), mantém-se a prosa.
- Rubricas em negrito como na fonte. A de c08, "De Temporibus", fica "Das estações", que é o sentido no capítulo; o título do livro continua "Sobre os Tempos".
- c03: as partes da noite levam a forma portuguesa dicionarizada (conticínio, galicínio, dilúculo) com o latim entre parênteses, porque o capítulo explica os nomes latinos.
- c02: "vespera sabbati, lucescebat in primam sabbati" (eco não citado de Mateus 28:1) traduzido da letra da fonte, sem referência acrescentada.
- c06, c20: faltam pontos finais na fonte ("instituit", "Josias annis XXXI Thales", "cepit Sedechias"); a tradução os acrescenta.
- c13: "addit verro aetatem" lido como *vero*.
- c14: "His quoque quatuor adde quinque concurrentes fuerunt" pontuado como "acrescenta também quatro: cinco foram os concorrentes…", a leitura que dá a regra correta.
- Erros e grafias da fonte espelhados nos dados: "Asa, rei de Israel" (c20), "pontífice Abimelec" (c20), "Moisés chama um dia o que vai de manhã a manhã" (c02), duração dos reinados, "Antônio Caracala", "Marciano", "Leão, o Maior", "Hermenegildo, rei dos godos". Formas corrompidas de nomes foram normalizadas: "Valentianus" → Valentiniano, "Nicapoli" → Nicópolis.
- c21: "Primus Philadelphus" → "Filadelfo, o primeiro", sem identificar o rei.
- Notas do tradutor: c01 (*hora*/*ora*), c04 (férias e os dias da semana em português), c07 (Píteas e Tule), c10 (etimologia de bissexto), c13 (epactas e concorrentes), c14 (Dionísio, o Exíguo; Tibério III e o ano de 703), c21 (Jesus, filho de Sirac), prefácio (o argumento é de um editor; Cosmografia = *De natura rerum*). Mais notas que a média, porque o texto se apoia em etimologias e termos técnicos do cômputo.

## Review log

### Round 1 (claude, full read)
Verdict: 2 meaning-level, 1 minor. Full read of the preface and c01–c22 against the Latin. Fixed the causal sense in c03, a crase that changes the object in c13, and an unconfirmed detail in the preface's translator's note; audit flags checked, none is a defect.
- `pt-BR/c03.md` [3]: “para que a humanidade, ávida de trabalho contínuo, não desfalecesse” → “para que a humanidade, ávida, não desfalecesse pelo trabalho contínuo” — source 'ne opere diutino avida deficeret humanitas': the ablative 'opere diutino' is the cause of the collapse ('avidus' takes the genitive, not the ablative), not the object of 'avida' *(meaning)*
- `pt-BR/c13.md` [3]: “mas acrescenta à idade que cresceu” → “mas acrescenta a idade que cresceu” — source 'addit vero aetatem, quae per omnem cyclum adolevit': 'aetatem' is the direct object (the leap adds the age that has accumulated); the crase makes it the indirect object *(meaning)*
- `pt-BR/praefatio.md` [3]: “mas de um editor antigo das suas obras” → “mas de um editor das suas obras” — the date of the editor who wrote the argument is not certain (the argumenta come from early printed editions); keep only what is certain
- Rejected: journal Key Terms, incensio — audit: 'acendimento da lua' ×0 in pt-BR — the term is rendered 'acendimento' ('seu acendimento', 'acendimento lunar') in c12 and c13, as the row states; the exact phrase is not required
- Rejected: c01/c03/c06/c16/praefatio [3] — emphasis and parentheses differ from the source — italics on retained Latin and the Latin glosses in parentheses, as the journal decides (c03)
- Rejected: c04, c06, c17 [3] — straight quotes — quotation style is consistent within each file; not to be normalized
- Rejected: c22 [3] — 'Tibério, depois dele, cumpre agora o quinto ano' adds 'agora' — matches the time of writing (703, the fifth year of Tiberius III); a defensible rendering of 'egit'
- Rejected: c04 footnote — the claim that Portuguese is the only major Romance language with numbered weekdays — true; correct as a statement of fact

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 0 minor. Leitura integral do prefácio e de c01–c22, com notas, book.json, diário e alertas da auditoria: encontrado um defeito de sentido.
- `pt-BR/c20.md` [3]: “Os tradutores dos Setenta acrescentam 12.” → “Os Setenta tradutores acrescentam 12.” — Em 'Translatores Septuaginta', os Setenta são os próprios tradutores, não aqueles cuja obra outros tradutores traduzem. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of c20 [2]–[3]: the Septuaginta fix is correct and the paragraph matches the source in every number, name and clause; no defects.
- Rejected: pt-BR/c20.md [3] — Previous round's change: 'Os Setenta tradutores acrescentam 12.' — Correct for 'Translatores Septuaginta XII adjiciunt': the Seventy are the translators. The sentence and its neighbours are intact.
- Rejected: pt-BR/c20.md [3] — 'Dividem-se o reino de Israel e o de Judá' for 'Regnum Israel et Judae dividitur' — A defensible rendering of the division into two kingdoms. The sense is kept.
- Rejected: pt-BR/translation-journal.md — Audit: 'acendimento da lua' ×0 in pt-BR — Already rejected in round 1. The term occurs as 'acendimento' in c12 and c13, as the row states.
