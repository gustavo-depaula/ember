# Diário de tradução — Carta contra Frith (pt-BR)

Fonte: en-US/, *A letter of syr Tho. More knyght impugnynge the erronyouse writyng of Johan Fryth*, EEBO-TCP A07704 (Londres: William Rastell, 1533).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Thomas More | São Tomás More | como no `book.json`; no título original, “Sir Tomás More, cavaleiro” |
| John Frith | John Frith | |
| blessed sacrament of the altar | bendito sacramento do altar | |
| very body / very blood | verdadeiro corpo / verdadeiro sangue | |
| in deed | de fato | |
| letter / literal sense | letra / sentido literal | |
| allegory / similitude | alegoria / semelhança | |
| cavillation | cavilação | |
| repugnance / repugnant | contradição / contraditório | termo escolástico; “repugnância” seria lido como nojo |
| maundy | Ceia | a Última Ceia |
| glorified / unglorified | glorificado / não glorificado | |
| must / *oportet* / it behoveth | tem de / *oportet* / convém | as palavras inglesas discutidas por More ficam em itálico com a glosa |
| transmuted | transmudada | |
| damnation | condenação | |
| doom's day | dia do juízo | |
| canker | cancro | |
| brethren | irmãos | nome que os evangélicos davam a si mesmos |
| this young man | este jovem | |
| the king's grace / highness | Sua Graça, o rei / a alteza do rei | Henrique VIII |
| *ergo* | *ergo* | latim mantido em itálico |
| Luther / Babylonica | Lutero / *Babylonica* | |
| Wyclif / Huyskyn / Oecolampadius | Wycliffe / Huyskyn / Ecolampádio | Huyskyn = Ecolampádio; nota |
| Tyndale / Zwinglius | Tyndale / Zuínglio | |
| Arians | arianos | |
| Saint Austin | Santo Agostinho | |
| Saint Hierom | São Jerônimo | |
| Saint Paul | São Paulo | |
| Esay / Moses / Jacob / Pharaoh | Isaías / Moisés / Jacó / Faraó | |
| Saint Chrysostome | São João Crisóstomo | |
| Berengarius | Berengário | Berengário de Tours; nota |
| frere Barns | frei Barnes | Robert Barnes; nota |
| Bohemys | boêmios | os hussitas; nota |
| Galathyes | gálatas | |
| howsell | comunhão | |
| pater noster | Pai-Nosso | |
| Chelchith | Chelsea | residência de More |
| *Cronica cronicarum* | *Chronica chronicarum* | título mantido em itálico, sem nota (identificação incerta) |

## Decisões

- Destinatário da carta (um só amigo): *tu*. Na fala imaginada de Frith dirigida a More (cap. 2, § 26) e na fala do rei a Lutero (§ 40), também *tu*. O “you” com que Frith interpela os católicos (§ 32) vira *vós*.
- Citações bíblicas sem aspas, após dois-pontos, como na fonte; as referências estão nas notas da fonte ([^1]–[^22]).
- As 22 lacunas ilegíveis da transcrição ficam como `[…]`. Em palavras truncadas, a parte legível vai traduzida e o marcador fica no mesmo lugar (“[…]azão”, “fun[…]das”).
- As notas do tradutor deste capítulo começam em [^101], porque este trecho não mostra quantas notas a fonte tem e números baixos poderiam colidir com elas: [^101] Huyskyn = Ecolampádio (§ 3); [^102] as disputas do *parvis* em Oxford (§ 35); [^103] a *Assertio septem sacramentorum* de Henrique VIII contra o *De captivitate Babylonica* (§ 40).
- “more then naturall folys” (§ 35): “tolos mais do que naturais”. O trocadilho com *natural fool* (“idiota de nascença”) fica sem nota.
- “a camel or a great cable rope” (§ 25): “um camelo, ou uma grossa corda de amarra”, mantendo a dupla leitura de More.
- Períodos longos foram divididos em frases mais curtas dentro do mesmo parágrafo. Nenhum parágrafo foi fundido ou separado.
- Notas do tradutor do fim do capítulo 2: [^104] Berengário de Tours (§ 41); [^105] Robert Barnes (§ 41); [^106] o cisma dos boêmios, isto é, os hussitas (§ 44).
- Definições das notas da fonte ([^1]–[^22]): nomes dos livros bíblicos por extenso em português (“Salmos 81”, “Gálatas 3”). Onde a transcrição tem lacuna no número ou no nome, fica `[…]` e traduz-se só a parte legível (“Jo[…] […]”, “Marcos 1[…]”). “Cor. 11”, sem número do livro na fonte, fica “Coríntios 11”, sem número acrescentado.
- “I praye god blesse these poysened errours out of hys blynd harte” (§ 45): “que, com a sua bênção, expulse do coração cego dele esses erros envenenados”, para manter o jogo com *bless*, que no parágrafo se refere também à consagração.
- “I wold not gyue ye paryng of a pere” (§ 44): “não daria por ela a casca de uma pera”, conservando a imagem.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of both chapters, the notes, the journal and book.json; found the missing definition of translator note [^103] and a wrong note range in the journal.
- `pt-BR/chapter-02.md`: “daí a menção ao “jovem sofista”.” → “daí a menção ao “jovem sofista”.

[^103]: *Nota do tradutor:* A *Assertio septem sacramentorum* (1521), de Henrique VIII, escrita contra o *De captivitate Babylonica ecclesiae* (1520), de Lutero.” — the [^103] marker in § 40 has no definition, although the journal lists that note; added the missing definition between [^102] and [^104] *(meaning)*
- `pt-BR/translation-journal.md`: “as referências estão nas notas da fonte ([^1]–[^19] neste trecho).” → “as referências estão nas notas da fonte ([^1]–[^22]).” — chapter 2 has source notes [^1]–[^22], as the journal itself states further down
- Rejected: pt-BR/chapter-02.md [22], [32], [35], [40], [41], [58] — audit: emphasis markers differ — italics mark retained Latin/English words and titles (oportet, must, ergo, parvis, Babylonica, Chronica chronicarum), as the journal specifies
- Rejected: pt-BR/chapter-02.md [63] — Romanos 10 for 'O altitude' (actually Rm 11,33) — the source note itself says Roma. 10; the edition is not corrected
- Rejected: pt-BR/chapter-02.md [44] — 'not very well at ease' rendered as 'não estivesse muito bem de saúde' — defensible reading; More was ill at the time
- Rejected: pt-BR/chapter-02.md [16] — 'antigos santos e doutos doutores e santos' repeats 'santos' — renders the source's 'old holy cunnyng doctours and sayntes'; it reads awkwardly but is faithful

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Full read of chapters 1 and 2, all source and translator footnotes, book.json, and the translation journal; no defects found.
- Rejected: pt-BR/chapter-02.md [35] — 'não dizem que por nenhum poder possível da sua divindade pudesse ele estar' for 'saye not that by no possyble power of his god hed it coulde not be' — Tudor negative concord ('by no ... coulde not'); in Portuguese, preposing 'por nenhum poder' before the verb 'pudesse' expresses the negation without an additional 'não'
- Rejected: pt-BR/chapter-02.md [32], [61] — 20 '[…]' markers in pt-BR vs. 22 in the source ('[…]t can not be' in [32] and 'Esai[…]. […].' in [61]) — in [32] the truncated pronoun 'it' corresponds to a null subject in Portuguese, and in [61] 'Esai[ae]' has a truncated Latin genitive ending that disappears in the uninflected Portuguese name 'Isaías'
