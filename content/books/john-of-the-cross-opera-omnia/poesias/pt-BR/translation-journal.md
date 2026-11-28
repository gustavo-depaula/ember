# Diário de tradução — Poesias (pt-BR)

Fonte: es-ES/, *Obras de San Juan de la Cruz*, ed. P. Silverio de Santa Teresa, C.D., t. IV (Burgos: El Monte Carmelo, 1931), Poesías.
Destino: pt-BR.

## Termos

| Espanhol | Português | Notas |
|---|---|---|
| a lo divino | ao divino | Termo do gênero; nota do tradutor em poesia-6. |
| copla(s) / romance / glosa / cantar | copla(s) / romance / glosa / cantar | Nomes de forma poética mantidos. |
| Noche oscura / Cántico espiritual / Llama de amor viva | Noite escura / Cântico espiritual / Chama viva de amor | Títulos como na descrição do livro. |
| En una noche obscura / Con ansias en amores inflamada | Em uma noite escura / Com ânsias em amores inflamada | Como na *Noite*. |
| ¡Oh dichosa ventura! / Salí sin ser notada / Estando ya mi casa sosegada | Oh ditosa ventura! / Saí sem ser notada / Estando já minha casa sossegada | Como na *Noite*. |
| A escuras y segura / Por la secreta escala disfrazada / A escuras y en celada | Às escuras e segura / Pela secreta escada disfarçada / Às escuras e em celada | Como na *Noite*. |
| Amado / Esposa / Esposo / amada | Amado / Esposa / Esposo / amada | Maiúsculas como na fonte. |
| regalar / regalo / regalada | regalar / regalo / regalada | Como na *Subida*. |
| lumbre | lume | |
| arrimo | arrimo | |
| llagar / llaga / herir | chagar / chaga / ferir | |
| hermosura | formosura | |
| un no sé qué | um não sei quê | |
| Aunque es de noche | Ainda que é de noite | Refrão de poesia-8; mantém o indicativo do original. |
| fonte / fuente | fonte | |
| manida | guarida | |
| sciencia | ciência | Grafia antiga não imitada; a nota 1 de poesia-4 mantém *Tracendiendo* por tratar da grafia. |
| sotos / vega / majadas / otero | soutos / veiga / malhadas / outeiro | |
| bodega | adega | Como na *Subida*. |
| Cierzo / Austro | Aquilão / Austro | |
| tortolica / palomica | rolinha / pombinha | |
| Filomena | Filomena | O rouxinol; nota do tradutor. |
| adamar | adamar | Latinismo do Santo; nota do tradutor. |
| Carillo | Querido | Vocativo afetuoso. |
| Sión / Babilonia | Sião / Babilônia | |
| Simeón / Gabriel / Moisés | Simeão / Gabriel / Moisés | |
| pesebre | manjedoura | |
| S M / J / Jaén / Barrameda / Sanlúcar / C. de B. | siglas e nomes mantidos | Coleções manuscritas citadas por Silverio. |
| P. Esteban de San José | P. Estêvão de São José | |

## Decisões

- Números de estrofe (`1. `) passam a negrito inerte (`**1.**`), para não virarem listas em Markdown.
- Vocativos com “Ó” (Ó noite, Ó chama de amor viva, Ó bosques, Ó Sião); exclamação com “Oh” (Oh ditosa ventura!, Oh meu Deus!).
- As poesias são vertidas verso a verso, com o mesmo número de versos e a mesma pontuação de fim de verso; preserva-se a rima em -ia dos romances e as rimas onde o português o permite, sem acrescentar ideias. Em poesia-19, *desasida* → “desprendida” (em vez de “desapegada”) para rimar com “vida”.
- As variantes dos manuscritos nas notas de Silverio são traduzidas como o verso a que respondem, para que o leitor veja a diferença; as siglas ficam inalteradas.
- Erros de OCR corrigidos na tradução: “Ja negación” (poesia-1), “re¿ponuía”, “R la cual”, “ñ la cual”, “£!”, “]” por J, “poesía” por *poseía* (poesia-9), “eral” por *erat*, “Su per ilumina” por *Super flumina*, “Debe tur solí” por *Debetur soli*, estrofes “50.” e “31..” do Cântico → **30.** e **31.**; vírgula duplicada e apóstrofos soltos suprimidos.
- O número de página “21” no fim da nota 6 de poesia-5 foi omitido como resto de cabeçalho. O parágrafo “poesias 3£5” de poesia-8 (cabeçalho de página da fonte) foi mantido para conservar a correspondência de parágrafos; deve ser removido na fonte e na tradução.
- A fonte tem deslocamentos que foram mantidos como estão, um parágrafo por parágrafo: em poesia-8 o parágrafo 9 é o texto da nota 2; os versos “Bem sei que três numa só água viva…” em poesia-9 são a estrofe da nota 8 de poesia-8; as notas 1 e 2 de poesia-10 são variantes de poesia-8 (estrofes 9 e 11); em poesia-3 a estrofe final do Cântico (“Que ninguém o olhava…”) aparece dentro da canção 3, com nota do tradutor; no Cântico faltam os números das estrofes 20–26 e 33–40. Convém corrigir a fonte.
- Notas do tradutor: *adamar* e Filomena (poesia-2); Aminadab e a estrofe deslocada (poesia-3); “ao divino” (poesia-6); o verso latino final e o salmo 136/137 (poesia-18).
- O título de poesia-18 traduz *que va por* como “que vai pelo”, isto é, que segue o salmo.

## Review log

### Round 1 (claude, full read)
Verdict: 6 meaning-level, 2 minor. Full read of the 22 poems with notes, book.json and the journal: the pt-BR description drops a clause, one false friend, three calqued 'tem' + participle aspects, one lost italic, and one imprecise translator's note.
- `book.json`: “as glosas e as cantigas breves.” → “as glosas e os cantares breves, com as variantes dos manuscritos em notas.” — es-ES description ends 'los cantares breves, con las variantes de los manuscritos en notas'; the clause was dropped, and 'cantar' is kept as 'cantar' per the Key Terms table *(meaning)*
- `pt-BR/poesia-11.md` [3]: “E se congratule comigo” → “E se congrace comigo” — 'congraciarse' means to win favour or be reconciled, which is Portuguese 'congraçar-se'; 'congratular-se' (to rejoice, to congratulate) is a false friend *(meaning)*
- `pt-BR/poesia-2.md` [8]: “Dizei se por vós tem passado.” → “Dizei se por vós passou.” — 'ha pasado' is a single past act; Portuguese 'tem passado' means a repeated or continuing action *(meaning)*
- `pt-BR/poesia-2.md` [41]: “À Arca com o ramo tem tornado,” → “À Arca com o ramo já tornou,” — 'se ha tornado' is a completed act; 'tem tornado' means repeated returning *(meaning)*
- `pt-BR/poesia-2.md` [41]: “Nas ribeiras verdes tem achado.” → “Nas ribeiras verdes achou.” — 'ha hallado' is a completed act; 'tem achado' means repeated finding *(meaning)*
- `pt-BR/poesia-7.md` [8]: “se tem alçado” → “se alçou” — 'se ha encumbrado' is a completed act (he climbed the tree and died); 'se tem alçado' means a repeated action *(meaning)*
- `pt-BR/poesia-18.md` [2]: “*Outro do mesmo que vai pelo* Super flumina Babylonis.[^1]” → “*Outro do mesmo que vai pelo* *Super flumina Babylonis*.[^1]” — the source italicizes the Latin title; retained Latin stays in italics
- `pt-BR/poesia-2.md`: “segundo o mito grego da princesa ateniense transformada nesta ave.” → “segundo a versão latina do mito da princesa ateniense transformada nesta ave.” — in the Greek versions Philomela usually becomes the swallow and Procne the nightingale; only the Latin tradition makes her the nightingale, so the claim is cut back to what is certain
- Rejected: mechanical audit, emphasis markers — bold stanza numbers and italics differ from the source — journal decision (stanza numbers in bold) and italic Latin; not a defect
- Rejected: journal Key Terms, row S M / J … — 'siglas e nomes mantidos' does not occur in pt-BR — the row describes a policy, not a rendering; the sigla are in fact kept
- Rejected: pt-BR/poesia-18.md [3] — 'Encima de las corrientes' → 'Junto às correntes' — defensible rendering of the psalm's 'super flumina' (by the rivers)
- Rejected: pt-BR/poesia-20.md [12] — 'Sobre todo' → 'Sobretudo' — the source is ambiguous and the reading is defensible
- Rejected: pt-BR/poesia-3.md [^1], poesia-18.md [^7], poesia-2.md [^3], poesia-6.md [^4] — translator's notes checked as claims of fact — correct: Vulgate Song of Songs 6:11 (Aminadab), Psalm 136/137 and 1 Corinthians 10:4, the Saint's own gloss of 'adamar', and the 'a lo divino' genre

### Round 2 (codex, full read)
Verdict: 5 meaning-level, 1 minor. Leitura integral dos 22 poemas, notas, book.json, diário e auditoria: cinco defeitos de sentido e um de concordância.
- `pt-BR/poesia-18.md` [4]: “Perguntavam-me cantares” → “Pediam-me cantares” — Aqui, «preguntábanme cantares» significa que pediam ao cativo que cantasse, não que lhe faziam perguntas. *(meaning)*
- `pt-BR/poesia-20.md` [6]: “Enfastia o manjar que vê,” → “Se enfastia do manjar que vê,” — O enfermo sente aversão ao alimento; «enfastia o manjar» faz do alimento o objeto que recebe o fastio. *(meaning)*
- `pt-BR/poesia-20.md` [12]: “Que no que tem ganhado;” → “Que no que já ganhou;” — «Tiene ganado» indica o que já foi conquistado; «tem ganhado» sugere uma ação repetida ou continuada. *(meaning)*
- `pt-BR/poesia-3.md` [5]: “Calor e luz dão junto ao seu querido!” → “Calor e luz dão juntamente ao seu querido!” — «Junto» indica que as cavernas dão calor e luz conjuntamente ao querido; «junto ao» transforma essa relação em localização. *(meaning)*
- `pt-BR/poesia-5.md` [6]: “A maior que nunca vi?” → “A maior que jamais vi?” — Na construção superlativa espanhola, «nunca» significa aqui «jamais», no sentido de maior dentre as mortes já vistas, sem negar que as tenha visto. *(meaning)*
- `pt-BR/poesia-8.md` [15]: “Aqui se está chamando as criaturas,” → “Aqui se estão chamando as criaturas,” — Na construção passiva com «se», a locução verbal deve concordar com o sujeito plural «as criaturas».
- Rejected: pt-BR/poesia-9.md [5] — «Tem-no sempre concebido» poderia repetir o problema aspectual corrigido na rodada anterior. — Aqui «sempre» apresenta a geração eterna e contínua do Filho; não se trata de um ato passado pontual.

### Round 3 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos 22 poemas, notas, book.json, diário e apontamentos da auditoria; nenhum novo defeito objetivo encontrado.
