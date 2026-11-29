# Diário de tradução — As máximas espirituais do irmão Lourenço (pt-BR)

Fonte: en-US/, The Spiritual Maxims of Brother Lawrence, together with The Character by the chronicler of the Conversations, and Gathered Thoughts; newly translated into English, London: H. R. Allenson, Ltd. [1907] (Internet Archive, texto OCR).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Brother Lawrence (of the Resurrection) | irmão Lourenço (da Ressurreição) | "irmão" em minúscula, como no `name` do book.json; autor "Frei Lourenço da Ressurreição" |
| the good Brother / our good Brother | o bom irmão / o nosso bom irmão | |
| lay-brother | irmão leigo | |
| the Community / the brethren | a comunidade / os irmãos | |
| Presence of God | Presença de Deus | maiúscula espelhada da fonte; minúscula onde a fonte tem "presence" |
| practice of the Presence of God | prática da Presença de Deus | |
| commune / communion / intercourse with God | trato com Deus; "comunhão do nosso coração" onde a fonte tem "communion of our heart"; "pequenos atos de comunhão com Deus" em maxims ¶10 | |
| Faith / faith | Fé / fé | maiúscula da fonte |
| Way of Faith | Caminho da Fé | |
| love of God / for the love of God | amor de Deus / por amor de Deus | |
| business (my only business) | afazer (o meu único afazer) | |
| station | estado / posto | "estado de vida" no sentido canônico |
| director / confessor | “diretor” / “confessor” | aspas da fonte |
| the Conversations / the Life / the Letters | as “Conversas” / a “Vida” / as “Cartas” | |
| The Character | O caráter | |
| Carmelite Monastery at Paris | convento carmelita de Paris | |
| Blessed Sacrament | Santíssimo Sacramento | |
| the Blessed | os bem-aventurados | |
| Sun of Righteousness | Sol de Justiça | |
| Loving-Kindness | Bondade | |
| St Augustine | Santo Agostinho | |
| S. Clement of Alexandria / Stromata | São Clemente de Alexandria / “Stromata” | |
| S. Gregory of Nazianzus / Orat. | São Gregório de Nazianzo / Orat. | |
| S. Paul | São Paulo | |
| Fénélon, Archbishop of Cambrai | Fénelon, arcebispo de Cambrai | |
| Thou / Thee (a Deus) | vós | |
| Spiritual Maxims | “Máximas espirituais” | |
| Gathered Thoughts | “Pensamentos reunidos” | |
| Means for Attaining to the Presence of God | Meios de alcançar a Presença de Deus | |
| general / virtual / actual union | união geral / virtual / atual | |
| actual Presence | Presença atual | |
| Unclouded Vision | Visão sem nuvens | maiúscula da fonte |
| in spirit and in truth | em espírito e em verdade | |
| realization of God as present | percepção de Deus como presente | |
| M. Beaufort / M. de Chalons | o Sr. Beaufort / o Sr. de Châlons | |

## Decisões

- O texto é OCR com quebras de página no meio das frases. Cada fragmento da fonte é um parágrafo do pt-BR, e a frase portuguesa foi cortada no mesmo ponto (character ¶2/3, 4/5, 11/12, 23/24, 26/28, 33/35, 40/42, 44/45, 48/50, 59/60, 61/62, 64/65; gathered-thoughts ¶16/17).
- Parágrafos inteiramente de resíduo de OCR (character ¶6 "a)", ¶7 "a oon", ¶49 "40 mr)") ficam como estão, para manter a contagem. Devem ser removidos nas duas línguas numa limpeza da fonte.
- Resíduos dentro dos parágrafos (números de página "Cc 33", "43", rabiscos "~—~", "‘ ~~ ns") foram omitidos. Palavras deturpadas foram lidas pelo sentido: "Haw" → "widely", "ee am Tt is my firm belief that I can dono 7 / Hecate service" → "man. It is my firm belief that I can do no better service" (¶4/5), "sfed" → "sped" (¶50), "Tetter L." → "Letter I" (¶80).
- As notas de rodapé da fonte sobrevivem como fragmentos. Ficam como texto simples: chamada "¹" no texto (¶25, 33, 38, 56, 78) e o parágrafo da nota começando por "¹" (¶27, 34, 41, 60, 80). No ¶60 a nota vem seguida, no mesmo parágrafo, da continuação do texto, como na fonte. Uma reestruturação em `[^N]` deve ser feita nas duas línguas.
- O ¶79 do caráter termina em vírgula na fonte (texto provavelmente perdido); a vírgula foi mantida.
- Versaletes da fonte (JESUS CHRIST, OUR LORD, FATHER, INFINITE BEING) em caixa normal: Jesus Cristo, Nosso Senhor, Pai, Ser Infinito.
- Pronomes de Deus em minúscula; "Aquele que" com maiúscula quando o demonstrativo designa Deus sozinho.
- Tratamento: os leitores do cronista e os visitantes do irmão em *vós*; o irmão a quem se fala individualmente em *tu* (character ¶55, ¶56); Deus em *vós*.
- character ¶26 "the cake that is frying on the pan" → "o bolinho que está fritando na frigideira", seguindo o inglês (o francês tem *omelette*).
- gathered-thoughts ¶4 "the great Preservative from Sin" → "a grande Salvaguarda contra o pecado", porque "preservativo" tem em português o sentido corrente de contraceptivo.
- O salmo do ¶56 fica "quinquagésimo primeiro", como na fonte, sem referência acrescentada.
- Notas do tradutor: gathered-thoughts [^1] (¶10, eco de *Confissões* I,1) e [^2] (¶18, eco de *Confissões* X,27), porque o leitor perde a alusão agostiniana sem elas.
- maxims: a numeração dos parágrafos ("1.", "2." …) ficou como texto em negrito inerte (`**1.**`), para não virar lista em Markdown. O ¶35, que traz "2" na fonte, ficou "**3.**"; "I." (¶25) ficou "**1.**"; "3-" (¶51) ficou "**3.**".
- maxims: palavras deturpadas pelo OCR, provavelmente itálicos do impresso, foram lidas pelo sentido sem restaurar o itálico: "/oves" → loves, "fai." → faith, "Jove" → love, "tts … Compamonship" → its … Companionship, "a wew" → a view, "a wasting on God" → a waiting on God, "the fe and peace" → the life and peace, "hfe" → life, "Fazth" → Faith, "OD." → GOD (¶31).
- maxims ¶6: a nota "“Conversation IV.” p. 23." vem no início do parágrafo, seguida da continuação da frase do ¶5, como na fonte. Ficou "¹ “Conversa IV”, p. 23." sem chamada no ¶5, porque a fonte não a mostra. Resíduos ("13", "B 17", "°") foram omitidos.
- maxims ¶47 termina em vírgula na fonte (texto provavelmente perdido); a vírgula foi mantida.
- maxims e preface: o leitor a quem o autor se dirige fica em *vós*.
- preface: nota ¹ (¶3 → ¶4) segue o padrão de texto simples; resíduo "Q2ORTEN" (¶9) omitido; assinatura "H. ¢C." lida como "H. C.". "BROTHER LAWRENCE" em versaletes ficou em caixa normal.
- Citações bíblicas sem referência na fonte (João 4:24, Atos 17:28, Hebreus 12:29, Salmo 16:11, 2 Coríntios 11:3) ficaram sem referência e foram traduzidas a partir da redação inglesa.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of preface, maxims, character and gathered-thoughts against en-US. The translation is complete and faithful; one minor fix adds a missing exception to the journal's communion row.
- `pt-BR/translation-journal.md`: “"comunhão do nosso coração" onde a fonte tem "communion of our heart"” → “"comunhão do nosso coração" onde a fonte tem "communion of our heart"; "pequenos atos de comunhão com Deus" em maxims ¶10” — maxims ¶10 renders "acts of communion with God" as "atos de comunhão com Deus", which the row does not list as an exception; the row should record it.
- Rejected: book.json description pt-BR — Omits the en-US sentence that this is the only public-domain English of the Maxims and that the Conversations and Letters are in the separate 1906 Allenson book. — The sentence is about English editions and is aimed at English readers. Leaving it out of the pt-BR blurb is a reasonable adaptation and does not misinform.
- Rejected: pt-BR/character.md [29], [43], [56] — "sua/vossa presença" is lowercase where the source has "Presence". — The house rule is not to normalize reverential capitalization. character.md is consistent within the file: "Presença de Deus" is capitalized and the possessive form is lowercase.
- Rejected: pt-BR/character.md [25] vs maxims.md [29] — The OCR italic "Jove" is restored as *amor* in character.md but not in maxims.md. — The journal's decision not to restore italics covers maxims.md only. Each file is consistent within itself.
- Rejected: pt-BR/gathered-thoughts.md [^1], [^2] — Check the translator's notes on the Augustine echoes. — Confessions I,1 and X,27 are cited correctly, and the quotations are accurate.
- Rejected: audit: unbalanced quotes, character.md [14], [23], [24], [26] — The opening and closing quote marks do not match in these paragraphs. — Each quotation runs across a paragraph or page break, as it does in the source. The quotes balance across the joined fragments.

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Full read of preface.md, maxims.md, character.md, gathered-thoughts.md, book.json, and translation-journal.md against en-US: 0 defects found.
