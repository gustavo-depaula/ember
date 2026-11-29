# Diário de tradução — Da paz interior, ou O caminho do Paraíso (pt-BR)

Fonte: en-US/, *The Spiritual Combat, a new translation*, Library of Spiritual Works for English Catholics, Londres/Oxford/Cambridge: Rivingtons, 1875 (transcrição do English Wikisource).
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| peace / inward peace / interior peace | paz / paz interior | |
| quietness / quiet / repose | sossego / repouso | "quietness" → "sossego"; "repose" → "repouso" |
| disquiet / disquietude | inquietação / inquietar-se | |
| tranquillity / calmness | tranquilidade / calma | |
| sentinel of peace | sentinela da paz | c02 |
| solitude / inward solitude | solidão / solidão interior | |
| detached / detachment | desapegado / desapego | |
| liberty / freedom of spirit | liberdade de espírito | |
| dryness (of spirit) | secura (de espírito) | |
| indevotion / indevout | indevoção / sem devoção | |
| consolation(s) | consolação(ões) | |
| lowliness / humility | humildade | |
| pride / self-esteem | soberba / estima de si mesmo | |
| self-love | amor-próprio | |
| free-will | livre-arbítrio | |
| the Will of God / Divine Will | a Vontade de Deus / Vontade Divina | maiúscula da fonte |
| GoodPleasure | Beneplácito | c07 |
| spiritual father | pai espiritual | |
| exercises (spiritual) | exercícios (espirituais) | |
| meditation / points | meditação / pontos | |
| the devil / our adversary / the enemy | o demônio / o nosso adversário / o inimigo | |
| the Garden | o Horto | Getsêmani |
| the Most Holy Sacrament | o Santíssimo Sacramento | |
| Confession / Communion | Confissão / Comunhão | maiúscula da fonte |
| venial / mortal sin | pecado venial / mortal | |
| contrition | contrição | |
| evil of the pain / evil of the fault | mal da pena / mal da culpa | *malum poenae* / *malum culpae*, c13 |
| advertency | advertência | termo moral: ato com advertência |
| warfare | guerra | eco de Jó 7:1 |
| St. Peter / St. Paul | São Pedro / São Paulo | |

## Decisões

- O id do `book.json` (`scupoli-pace-interiore-en`) difere do nome da chamada (`sentiero-del-paradiso-en`); mantido como está no arquivo.
- `name`, `author` e `description` já tinham `pt-BR`; mantidos. Acrescentados `pt-BR` a cada título do toc e a `languages`.
- Tratamento: o autor fala a uma só alma, "tu" do começo ao fim. As orações a Deus (c10, c15) e as palavras de Cristo ao Pai (c10) usam "vós".
- Pronomes referidos a Deus com maiúscula como na fonte (Ele, Lhe, O, Sua, Nele, Dele, Si); relativos ("que", "quem") em minúscula. As maiúsculas de substantivos da fonte (Vontade, Bondade, Misericórdia, Mão) são mantidas.
- A primeira palavra de cada capítulo vai em maiúsculas, como na fonte.
- Citações da Escritura sem referência ficam sem referência no texto. As citações que a fonte marca com aspas simples no primeiro nível (c07 "All ye that are athirst…", c10 "See and act according to this pattern") vão com “ ”.
- Notas do tradutor: c02 [^1], identifica Mateus 26:46 / Marcos 14:42; c05 [^1], identifica as alusões entretecidas (Êxodo 3:3-5; Lucas 10:4; Mateus 8:22 / Lucas 9:60).
- c14 ¶3: a frase da fonte está truncada ("a heart and a spirit, broken and distrustful, which the higher graces, which one after another God has prepared for them"). O verbo que falta foi suprido pelo sentido: "que lhes fecham as graças mais altas".
- c15 "morose bitterness" → "amargura remoída", porque "morosa" em português sugere lentidão.
- Erros tipográficos da fonte corrigidos sem marca: c01 vírgula em "particular, circumstances"; c07 "GoodPleasure"; c09 "should- be", "every. thing"; c11 "preception".

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 5 minor. Full read of c01–c15, book.json and the journal: translation faithful and complete; five minor fixes (four transplanted ': —' dashes, one reverential capital in c10, one doubled 'próprio').
- `pt-BR/c02.md` [3]: “saindo assim ao seu encontro: — “Levantai-vos” → “saindo assim ao seu encontro: “Levantai-vos” — source punctuation ':—' transplanted; house rule forbids it
- `pt-BR/c07.md` [2]: “dizendo: — “Vinde” → “dizendo: “Vinde” — source punctuation ':—' transplanted; house rule forbids it
- `pt-BR/c10.md` [2]: “dize: — “Eis” → “dize: “Eis” — source dash before the quotation transplanted as ': —'
- `pt-BR/c10.md` [4]: “humildade: — “Contudo, não a minha vontade” → “humildade: “Contudo, não a Minha vontade” — source ',—' transplanted as ': —'; source capitalizes 'My', and the same paragraph writes 'Mim' for Christ
- `pt-BR/c10.md` [4]: “o teu próprio amor-próprio te perturbar” → “o teu amor-próprio te perturbar” — 'próprio amor-próprio' repeats the word; 'amor-próprio' already renders 'own love of self'
- Rejected: pt-BR/c14.md [3] — audit: 'pecado venial' ×0 in pt-BR — the source has the plural 'venial and ordinary sins', rendered 'pecados veniais e ordinários'; this matches the Key Terms row
- Rejected: pt-BR/c10.md [2], c15.md [2] — lowercase vós forms (vosso, vossa, vos) where the source capitalizes Thy/Thee — the files use lowercase for vós address to God throughout; this is a convention, not a defect
- Rejected: pt-BR/c04.md [2] — 'para que fiques livre para sofrer' adds 'livre' — renders 'that you may be left to suffer … and have no one to hinder you' without changing the sense
- Rejected: pt-BR/c10.md [5] — 'offenceless' rendered 'sem dano' — a defensible reading of an ambiguous archaic word

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Full read of c01–c15, translator's notes, book.json, and translation-journal.md: 0 defects found; the translation is complete, faithful, and idiomatic.
- Rejected: pt-BR/c05.md [2] — 'where only He will give audience' rendered 'onde só Ele dá audiência' — Although 'only' in the 1875 English ('where only', Italian 'dove solo') can modify 'where' ('only there', parallel to 'in it alone' in the next sentence), the English syntax 'where only He will give audience' also admits 'onde só Ele dá audiência' without distorting the meaning.
