# Diário de tradução — Máximas e ditos de são Filipe Néri (pt-BR)

Fonte: en-US/, *The Maxims and Sayings of St. Philip Neri*, tradução de F. W. Faber dos *Ricordi e detti di San Filippo Neri* (Turim), Londres 1847; transcrição do Wikisource inglês.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| St. Philip Neri | são Filipe Néri | como em `book.json` e nos *Sonetos* |
| Our Blessed Lady | Nossa Senhora | |
| the Blessed Virgin | a Santíssima Virgem | |
| Saints | santos | minúscula; títulos em minúscula (“são Pedro”, “são Bernardo”, “santa Luzia”), como nos *Sonetos* |
| ejaculation | jaculatória | |
| spiritual father | pai espiritual | |
| confessor / director | confessor / diretor | |
| penitent | penitente | |
| obedience / under obedience | obediência / sob obediência, por obediência | |
| mortification | mortificação | |
| self-love | amor-próprio | |
| self-will | vontade própria | |
| vain-glory | vanglória | |
| pride | soberba | |
| cheerfulness | alegria | |
| buffoonery / buffooning spirit | chocarrice / espírito de chocarrice | |
| sweetnesses | doçuras | |
| sensible devotion / consolations | devoção sensível / consolações sensíveis | |
| dryness | secura | |
| attachment / detached | apego / desapegado | |
| scruples / scrupulous | escrúpulos / escrupulosos | |
| occasion of sin | ocasião de pecado | |
| the Four Last Things | os quatro novíssimos | |
| Communion / communicate | comunhão / comungar | |
| Our Fathers and Hail Maries | Pai-nossos e Ave-marias | |
| rosary | terço | o *rosario* do tempo de Filipe era de cinco dezenas |
| tribulations | tribulações | |
| the Divine Will | a vontade divina | |
| the Eternal Father | o Pai eterno | |
| the Word (Incarnate) | o Verbo (encarnado) | |
| Paradise | Paraíso | maiúscula quando a fonte a tem |
| the devil | o demônio | |
| seculars / persons in the world | seculares / pessoas do mundo | |
| the Madonna | Nossa Senhora | Setembro 24 |
| ghostly father | pai espiritual | Setembro 16 |
| the discipline | a disciplina | instrumento de penitência, Setembro 11 |
| daily spiritual repast | alimento espiritual cotidiano | Prefácio |

## Decisões

- Os números dos ditos (“1.”, “2.” …) passam a texto negrito inerte (`**1.**`), não marcadores de lista.
- Julho, parágrafo 30: a fonte numera “20.” por erro tipográfico; corrigido para **29.**, pois a sequência vai de 28 a 30.
- Deus tratado por *vós* nas orações citadas (“não ponhais confiança alguma em mim”, “Senhor, se me quereis”, “deixai-me sossegar”); *tu* nos imperativos genéricos do santo ao leitor (“Nunca digas”, “Evita toda espécie de singularidade”).
- Pronomes referentes a Deus e a Cristo em minúscula (“ele”, “seu”), segundo o uso editorial moderno; mantêm-se as maiúsculas de “Lado”, “Chagas”, “Sangue”, como na fonte.
- Agosto 28 (“autores cujo nome começa por S”): aqui, e só aqui, “Santo Agostinho, São Bernardo” em maiúscula, para que o jogo com a letra S fique visível.
- Março 3: “Sede perfeitos, como vosso Pai celeste é perfeito” traduzido da redação de Faber, sem aspas nem referência, como na fonte. Dezembro 7 e Maio 7 também ficam sem referência.
- Março 16: *dinner* (refeição do meio-dia no século XVI) traduzido por “almoço”, para que a ligação com o “demônio do meio-dia” se mantenha.
- Novembro 13: *“Lord! let me be quiet!”* → “Senhor, deixai-me sossegar!”, que corresponde ao sentido do célebre pedido do santo para que Deus contivesse as consolações.
- O latim citado (*Deus in adjutorium…*, *Nulla dies sine linea*, *in mirabilibus super se*, *Vanitas vanitatum*, *Secretum meum mihi*, *Sitientes*, *Pater Noster*) fica em itálico, sem tradução no corpo do texto, como na fonte. A tradução e a identificação vão em nota.
- Notas do tradutor: Abril [^1] (Salmos 69:2 e 50:12 da Vulgata; Cassiano); Janeiro [^1] (*Nulla dies sine linea*, Plínio e Apeles) e [^2] (Salmo 130:1 da Vulgata); Fevereiro [^1] (Eclesiastes 1:2); Março [^1] (demônio do meio-dia, Salmo 90:6 da Vulgata); Junho [^1] (Isaías 55:1 da Vulgata); Julho [^1] (Isaías 24:16 da Vulgata). Os salmos seguem a numeração da Vulgata, a do latim citado.
- Maio 21: a vírgula final da fonte, erro tipográfico, foi substituída por ponto.
- Outubro 4: *sixpence* → “um tostão”, moeda miúda equivalente para o leitor brasileiro.
- Setembro 7: *after the fashion of a Rosary* → “à maneira de um terço”, conforme a tabela; a oração em *vós* (“rogai a Jesus por mim”). Setembro 8: “MARIA” e “JESUS” em versal, como na fonte.
- Setembro 3: *fingit se longius ire* fica em itálico com a glosa de Faber; nota do tradutor [^1] (Lucas 24:28, Vulgata). Setembro 29: *Sanctus* em itálico; nota [^2] (Isaías 6:3; Apocalipse 4:8; o Sanctus da missa).
- Prefácio: título italiano em itálico; “St. Wilfrid’s” mantido como nome próprio, com nota [^1] sobre a comunidade de Faber em Cotton e sua entrada no Oratório. “Feast of St. Bridget” → “festa de santa Brígida”, sem precisar qual das santas, pois a fonte não o diz.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of the preface and the 12 months against en-US; one minor defect fixed (punctuation copied from the source in Maio 31); notes, references and Key Terms checked and correct.
- `pt-BR/may.md` [32]: “mantenhamo-nos embaixo: — Obediência!” → “mantenhamo-nos embaixo: Obediência!” — the source's ':-' is copied as ': —'; house rules say not to transplant source punctuation such as ':—'
- Rejected: pt-BR/august.md [28], pt-BR/october.md [29] — repeated word “nos nos” — an enclitic followed by a contraction ('confessar-nos nos dias', 'Lancemo-nos nos braços'); correct Portuguese
- Rejected: journal Key Terms — 'a santíssima virgem' and 'a vontade divina' not found — both occur as contractions: 'à Santíssima Virgem' (Fevereiro 2), 'à vontade divina' (Abril 18, Novembro 16)
- Rejected: all chapters — emphasis markers differ — the bold paragraph numbers **n.** adopted in the journal, plus italics for retained Latin
- Rejected: pt-BR/july.md [30] — number 29 against source '20.' — the source has a typo in the sequence 28–30; the correction is recorded in the journal
- Rejected: pt-BR/october.md [7] — 'the confession of praise' rendered 'o louvor' — in this context 'confession of praise' means praise; a defensible rendering that does not change the sense

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral do prefácio, dos doze meses, das notas do tradutor, do diário de tradução e de book.json cotejados com en-US: nenhum defeito encontrado.
