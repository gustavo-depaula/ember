# Diário de tradução — Cartas (pt-BR)

Fonte: es-ES/, *Obras de Sta. Teresa de Jesús*, ed. P. Silverio de Santa Teresa, C.D., t. II (Burgos, 1915), Apêndices IX–X.
Destino: pt-BR.

## Termos

| Espanhol | Português | Notas |
|---|---|---|
| San Pedro de Alcántara / Fray Pedro de Alcántara | São Pedro de Alcântara / Frei Pedro de Alcântara | |
| Santa Teresa / Teresa de Ahumada | Santa Teresa / Teresa de Ahumada | sobrenome mantido |
| vuestra merced | Vossa Mercê | tratamento em terceira pessoa, como no original |
| vuestra señoría | Vossa Senhoria | idem |
| Su Majestad (Deus) | Sua Majestade | |
| hinchar el alma | encher a alma | fórmula de saudação |
| consejos evangélicos / consejo de Cristo | conselhos evangélicos / conselho de Cristo | |
| letrados | letrados | homens de letras, teólogos e juristas |
| renta | renda | fundar "com renda" ou "sem renda" |
| pobres de espíritu | pobres de espírito | alusão a Mateus 5:3, sem referência na fonte |
| perfeción | perfeição | |
| primera Regla | primeira Regra | ver nota do tradutor |
| Ordinario | Ordinário | o bispo diocesano |
| perlado | prelado | |
| Breve | Breve | documento pontifício |
| capellán | capelão | na assinatura |
| sobrescrito | sobrescrito | endereço exterior da carta |
| Gonzalo de Aranda / Francisco de Salcedo / maestro Daza | Gonzalo de Aranda / Francisco de Salcedo / mestre Daza | nomes de leigos e clérigos de Ávila mantidos na forma espanhola |
| Luisa de la Cerda | Luisa de la Cerda | |
| San José de Ávila | São José de Ávila | |
| Carmelitas Descalzas | Carmelitas Descalças | |

## Decisões

- "creer a Cristo" / "creer más a Dios que a mi experiencia" (dar crédito à palavra) → "dou fé a Cristo" / "dou mais crédito a Deus do que à minha experiência", para não confundir com "crer em Cristo".
- "aunque no obliguen a pecado" → "embora não obriguem sob pena de pecado".
- "tén- golo visto": hifenização do OCR, lida como "téngolo visto" → "assim o tenho visto".
- Nota 1 da primeira carta diz "escrita el 11 de Abril", e a data da carta é 14 de abril: mantido como na fonte.
- Segunda carta, ¶2: a fonte tem "primera Regla; y Orden de Nuestra Señora del Monte Carmelo"; o ponto e vírgula, que corta a expressão, foi omitido.
- Nota do tradutor [^2] na segunda carta, sobre a "primeira Regra" (Inocêncio IV, 1247; mitigação de Eugênio IV, 1432) e o "Ordinário", porque o argumento da carta depende de ambos.
- Os textos dos sobrescritos nas notas de Silverio foram traduzidos, sem itálico, como na fonte.
- Alusões bíblicas sem referência (Mateus 5:3; Salmo 34[33]:9, "quão suave é o Senhor") ficam sem referência.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Full read of both letters, notes, journal and book.json. Fixed one ambiguous possessive that misattributes the letrados' competence to Teresa, and two minor verb choices.
- `pt-BR/a-teresa-1562.md` [2]: “o que não é da sua competência” → “o que não é da competência deles” — source: 'lo que no es de su facultad'. The faculty is the letrados' (the next clause contrasts lawsuits and cases of conscience with the perfection of life). 'da sua competência' reads as Vossa Mercê's competence. *(meaning)*
- `pt-BR/a-teresa-1562.md` [4]: “e tenho que os que são pobres” → “e tenho por certo que os que são pobres” — 'tenho que' followed by a clause reads first as 'I have to'. The source continues 'Tengo por bienaventurados… y que los que…', which states a conviction.
- `pt-BR/al-obispo-de-avila-1562.md` [3]: “ainda que eu fique bem satisfeito” → “ainda que eu esteja bem satisfeito” — source: 'aunque yo me satisfago bien', a present state. 'fique' suggests becoming satisfied.
- Rejected: pt-BR/a-teresa-1562.md [3] — 'como ha ido' rendered 'como foi' rather than 'como tem ido' — The sense is kept and the choice is defensible.
- Rejected: pt-BR/al-obispo-de-avila-1562.md [^2] — Translator's note facts — Innocent IV approved the Rule in 1247 and Eugene IV granted the mitigation in 1432. San José was placed under the bishop's jurisdiction. All three are correct.
- Rejected: pt-BR/al-obispo-de-avila-1562.md [2] — Semicolon in 'primera Regla; y Orden' dropped — Documented decision in the journal. The punctuation is a slip in the source.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral das duas cartas, notas, diário e book.json; nenhum defeito objetivo encontrado.
- Rejected: pt-BR/a-teresa-1562.md [3] — “por não poderem mais” poderia sugerir esgotamento — No contexto da pobreza involuntária, a expressão admite o sentido do original: não terem condições de agir de outro modo.
