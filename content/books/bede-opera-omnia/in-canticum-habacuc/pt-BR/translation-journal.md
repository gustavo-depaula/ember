# Diário de tradução — Sobre o Cântico de Habacuc (pt-BR)

Fonte: la/, *Allegorica expositio in Canticum Habacuc* no Wikisource latino, a partir do TEI do Corpus Corporum da *Patrologia Latina* de Migne (PL 91-93).
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | como em `book.json` |
| Expositio | Exposição | título da única seção |
| Habacuc | Habacuc | “o que abraça” (*amplexans*), [39] |
| auditus (Domini) | anúncio | o que o Filho ouviu do Pai; ver Decisões |
| sacramentum / arcanum | mistério; sacramento (“fé e sacramentos de Cristo”, [19]) | como em *Sobre Tobias* |
| dispensatio | economia | da encarnação e da paixão |
| Mediator Dei et hominum | Mediador entre Deus e os homens | como em *Sobre Tobias* |
| perfidia / perfidi | descrença / descrentes | como em *Sobre Tobias* |
| infidelitas / infideles | incredulidade / infiéis | |
| gentes / nationes | nações | |
| doctores / praedicatores / praecones | doutores / pregadores / arautos | |
| charitas / dilectio | caridade / amor | |
| claritas | claridade | glória luminosa; [39] |
| virtus | força (lema de [36] e [39]); virtude; milagre (plural, “virtutes Jesu”) | |
| cornua | chifres | lenho da cruz, reinos, altivez; ver Decisões |
| Auster / Thaeman | Austro / Temã | |
| hebraica veritas | verdade hebraica | nota do tradutor 2 |
| phantasia | fantasia | nota do tradutor 3 |
| exstasis / alienatio / excessus mentis | êxtase / alienação / excesso de mente | |
| christi (os eleitos) | cristos | minúscula: ungidos |
| Libanus, Phoenix, Chaldaei | Líbano, Fenícia, caldeus | |
| Aethiopes, Madian, Madianitae, Cethura, Saraceni | etíopes, Madiã, madianitas, Cetura, sarracenos | |
| Candace, Philippus, Silas | Candace, Filipe, Silas | |
| Zorobabel, Jesus (filho de Josedec) | Zorobabel, Jesus | nota do tradutor 4 |
| Saulus, Matthaeus, Stephanus protomartyr | Saulo, Mateus, o protomártir Estêvão | |
| gehenna | geena | |
| Psalmista | o Salmista | |
| codices / editiones / alia translatio | códices / edições / outra tradução | variantes do texto bíblico |

## Decisões

- Os versículos comentados foram traduzidos do latim de Beda (antiga versão latina feita a partir dos Setenta), não aproximados da Vulgata nem das Bíblias portuguesas; nota do tradutor 1. Ficam sem itálico nem aspas, como na fonte.
- *Auditus tuus* ([3]): “o vosso anúncio”, porque Beda o lê como aquilo que o Filho ouviu do Pai; mantido em todo o livro.
- Deus (e o Cristo, nos versículos a ele dirigidos) é tratado por *vós*; a irmã destinatária, por *tu*.
- *Cornua*: “chifres”, para conservar as três leituras de Beda (lenho transversal da cruz, reinos, altivez) e o eco dos “chifres dos pecadores / do justo”.
- *Defluxerunt*: “se desfizeram”, para conservar a ligação com “desfez-se em lágrimas” (Pedro, [15]).
- *Praesepium*: “manjedoura”, por causa das “manjedouras das letras celestes” em [38].
- Erros evidentes da edição corrigidos em silêncio: *peisti* (= *petisti*), *felicitato*, *de erebant* (= *deserebant*), *excessus mensis*, *in Spiritus*, o ponto em “eo nato. concinebant”.
- [39], *vincam in charitate ipsius qua ero*: conservada a leitura da fonte, traduzida como “vencerei na sua caridade, na qual estarei”, sem introduzir a conjectura *in claritate ipsius quam quaero*.
- Referências como estão na fonte, inclusive a numeração dos Salmos; “Jó 15:21” mantido, com nota do tradutor 5 (é Jó 1:21). Citações sem referência na fonte ficaram sem referência.
- Notas do tradutor: 1 (versão latina comentada), 2 (*hebraica veritas*), 3 (*phantasia*), 4 (Jesus, filho de Josedec), 5 (referência de Jó).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of all 40 paragraphs, the 5 translator's notes, book.json and the journal: completeness, fidelity, references, terms and notes check out; no fixes.
- Rejected: pt-BR/u01.md [30] — The phrase *non solum Judaeorum, sed et omnium qui ... respuerunt* is attached to the following sentence (*Superbiam Dominus sternit*), against Migne's full stop. — The genitives have no clear head in Migne's punctuation. Reading them as dependent on *superbiam* is a defensible repunctuation and keeps all the content.
- Rejected: pt-BR/u01.md [35] — *majores beatorum Christi, et apostolorum ejus virtutes* is rendered as a list of three: "dos bem-aventurados, de Cristo e dos seus apóstolos". — The Latin genitive is ambiguous. The rendering is a possible reading and drops nothing.
- Rejected: pt-BR/u01.md [16] — *de hujus saeculi vel regno* is rendered as "pelo poder". — *Regnum* here means rule or royal power. "Poder" is a defensible choice and does not change the sense.
- Rejected: pt-BR/u01.md [22] — "a ameaça das penas eternas" for *comminationem ... perennium poenarum*, which reads oddly after *emissionem sagittarum*. — The translation follows the source as printed. Emending it would mean correcting the edition.
- Rejected: pt-BR/u01.md footnote [^1] — The note says the Vulgate reads "no meio dos anos". — This is correct: the Vulgate at Habakkuk 3:2 reads *in medio annorum*.

### Round 2 (codex, full read)
Verdict: 1 meaning-level, 2 minor. Leitura integral dos 40 blocos, das cinco notas, de book.json e do diário: uma duplicação, uma emenda conjectural indevida e a correspondente atualização do diário.
- `pt-BR/u01.md` [38]: “toda a Igreja que, reunida por todo o orbe, foi recolhida ou escolhida em Cristo” → “toda a Igreja que foi reunida ou escolhida em Cristo por todo o orbe” — O único collecta da fonte foi traduzido duas vezes, como “reunida” e “recolhida”.
- `pt-BR/u01.md` [39]: “vencerei na sua claridade, que é o que busco” → “vencerei na sua caridade, na qual estarei” — A fonte traz charitate ipsius qua ero. A tradução substitui essa leitura por claritate ipsius quam quaero, conjectura que ultrapassa a correção de um erro inequívoco de OCR. *(meaning)*
- `pt-BR/translation-journal.md`: “[39], *vincam in charitate ipsius qua ero*: texto corrompido; lido como *in claritate ipsius quam quaero*, conforme o lema e a glosa seguinte (“não busco a minha glória”): “vencerei na sua claridade, que é o que busco”.” → “[39], *vincam in charitate ipsius qua ero*: conservada a leitura da fonte, traduzida como “vencerei na sua caridade, na qual estarei”, sem introduzir a conjectura *in claritate ipsius quam quaero*.” — Atualiza a decisão para conservar o texto canônico; a reconstrução anterior não era uma correção inequívoca de OCR.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of u01 [37]-[40] and the journal entry: the three round-2 changes are correct, and no new defects were found.
- Rejected: pt-BR/u01.md [39] — The lemma reads *in claritate ipsius* (“na sua claridade”), but the gloss now reads “na sua caridade, na qual estarei”, so the two do not match. — The source prints *charitate ipsius qua ero*. Restoring *claritate … quam quaero* would be a conjecture that corrects the edition, not an unmistakable OCR slip, so the faithful rendering of the canonical text stands.
- Rejected: pt-BR/u01.md [38] — “há de ser excluído” is masculine, while the Latin *excludenda* agrees with the feminine *plebs*. — The Portuguese subject is “esse mesmo povo”, which is masculine, so the concord is correct.
