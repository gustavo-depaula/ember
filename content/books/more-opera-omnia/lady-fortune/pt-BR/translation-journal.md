# Diário de tradução — O Livro da Bela Dama em Quem Ninguém Deve Confiar (Dona Fortuna) (pt-BR)

Fonte: en-US/, The boke of the fayre gentylwoman, EEBO-TCP A07691 (Londres, 1557), grafia original.
Destino: pt-BR.

## Termos

| Inglês | Português | Notas |
|---|---|---|
| Lady Fortune / Fortune | Dona Fortuna / Fortuna | maiúscula quando personificada |
| double Fortune | a Fortuna dúplice | |
| slipper | escorregadio | |
| wheel | roda | a roda da Fortuna |
| Poverty / poverty | Pobreza / pobreza | maiúscula quando personificada (cap. 7) |
| knave | patife | |
| wight | criatura | |
| ꝙ. / quod | *Quod* | fórmula de atribuição de autoria, mantida em itálico; nota no prólogo |
| Finis Prologus / Finis | *Finis Prologus* / *Finis* | latim mantido em itálico |
| Iulius / Darius / Alexandre | Júlio / Dario / Alexandre | |
| Venus / Cupyde | Vênus / Cupido | |
| Socrates / Aristippus / Pithagoras / Diogenes | Sócrates / Aristipo / Pitágoras / Diógenes | |
| Bias / Heraclitus / Democrytus | Bias / Heráclito / Demócrito | |
| Astronomye | Astronomia | no sentido da época, incluindo a astrologia; nota |

## Decisões

- Versos traduzidos linha por linha, sem rima nem metro, com a ordem das linhas preservada e maiúscula inicial em cada uma; quebras de linha com dois espaços finais.
- Lacunas `[…]` da transcrição: onde a palavra se reconstitui com segurança pelo contexto, traduz-se o sentido sem marca; o texto francês do cap. 3 é mantido tal como a fonte, com as lacunas.
- Cap. 3: as duas estrofes francesas ficam no original; a tradução portuguesa vai em nota do tradutor.
- Leituras duvidosas resolvidas: cap. 4 ¶3 “[…] keth” → “a quem acolhe”; cap. 6 ¶5 “The nedy wryteth” lido como “wretch” (o necessitado); cap. 7 ¶5 “loueth” lido como “hoveth” (assenta-se); cap. 7 ¶22 “encompasse to forfare” → “maquinar a ruína”.
- Barras “/” da pontuação Tudor (cap. 7 ¶2) vertidas em vírgula.
- Cap. 6 ¶4 termina em vírgula, como na fonte.
- Personificações do cap. 7 ¶6 (Trabalho, Medo, Tristeza…) todas com maiúscula, embora a fonte só capitalize parte delas.
- Tratamento: *vós* onde a fonte tem “ye/you” (plural), *tu* onde tem “thou/thee”, seguindo as mudanças de destinatário estrofe a estrofe.
- Notas do tradutor: cap. 2 [^1] Bucéfalo (“asno cabeçudo de Alexandre”), [^2] *Finis Prologus* e *quod*; cap. 3 [^1] tradução do francês; cap. 7 [^1] Bias de Priene, [^2] o livro de sortes e “Astronomia”.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 0 minor. Leitura completa dos 7 capítulos, das notas, do book.json e do diário. Há uma correção de sentido na tradução francesa da nota do cap. 3. O restante está fiel.
- `pt-BR/chapter-03.md` [3]: “e aos hospitais / levas tanta gente.” → “e aos hospitais / levam tanta gente.” — No francês, “Me[…]ent” (mènent) está na 3ª pessoa do plural; o sujeito são os males, guerras e infortúnios, não a Fortuna. Ela é tratada por “tu”, e “levas” atribui a ação a ela. *(meaning)*
- Rejected: book.json description — pt-BR omite “written in the Tudor household of Cardinal Morton” — A afirmação contradiz a data de composição (1504): Morton morreu em 1500. Omiti-la não desinforma o leitor, e a descrição continua correta.
- Rejected: pt-BR/chapter-04.md [3] — “julga contra toda boa razão” acrescenta “contra” — A linha da fonte está lacunar e é elíptica. No contexto (“no difference”), o sentido é julgar sem razão; a leitura é defensável.
- Rejected: pt-BR/chapter-07.md [22] — “Ou maquinar a ruína de todo este mundo” — É uma leitura duvidosa já resolvida e registrada no diário, e não há argumento novo contra ela.
- Rejected: pt-BR/chapter-02.md [^1] — Nota sobre Bucéfalo — A nota está marcada como “provável”, e a etimologia “cabeça de boi” é correta.

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 2 minor. Leitura integral dos sete capítulos, notas, book.json e diário: dois defeitos de sentido e duas imprecisões menores no diário.
- `pt-BR/chapter-02.md`: “é a fórmula latina com que os autores ingleses da época assinavam os seus versos.” → “é uma fórmula usada na época para atribuir os versos ao autor.” — Quod funciona aqui como o inglês quoth, “disse”; não é uma palavra latina com esse significado. *(meaning)*
- `pt-BR/chapter-07.md` [25]: “Ninguém cai de longe senão quem sobe alto;” → “Ninguém cai de grande altura senão quem sobe alto;” — Falleth farre indica a extensão da queda, não uma queda proveniente de um lugar distante. *(meaning)*
- `pt-BR/translation-journal.md`: “fórmula latina de assinatura” → “fórmula de atribuição de autoria” — A classificação como latina repete a identificação incorreta da nota sobre quod.
- `pt-BR/translation-journal.md`: “com a ordem das linhas e a maiúscula inicial de cada uma como na fonte” → “com a ordem das linhas preservada e maiúscula inicial em cada uma” — A tradução regulariza as iniciais; a fonte contém linhas iniciadas por minúsculas, como when no prólogo.
- Rejected: pt-BR/chapter-02.md [5]; pt-BR/chapter-04.md [4]; pt-BR/chapter-06.md [1] — Os três alertas mecânicos de diferença nos marcadores de ênfase. — Os itálicos identificam as fórmulas latinas de encerramento e a fórmula de atribuição Quod, conforme a convenção registrada no diário.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read do cap. 7 [24]–[26], das notas, da nota do cap. 2 e do diário: as quatro correções estão certas e não há defeitos novos.
- Rejected: pt-BR/chapter-07.md [26] — Mudança de “tu” (estrofes 24–25) para “vós” (estrofe 26) — A fonte faz a mesma mudança, de thou/the para ye; a tradução a acompanha.
- Rejected: pt-BR/chapter-07.md [24] — “fortune” minúsculo na fonte e “Fortuna” maiúscula no PT — A Fortuna está personificada (“sua mão”, “ela”); a tabela de termos prevê maiúscula nesse caso.
- Rejected: pt-BR/chapter-02.md (nota sobre Quod) — Correção da nota: quod como fórmula de atribuição, não latina — Em inglês médio, quod é variante de quoth, “disse”; a nova redação está correta.
- Rejected: pt-BR/chapter-07.md [25] — “Ninguém cai de grande altura senão quem sobe alto” — Corresponde a “None falleth farre, but he that clynbeth hye”; a frase continua íntegra e concorda com a vizinhança.
- Rejected: pt-BR/translation-journal.md — Nova afirmação de que a fonte tem linhas com inicial minúscula — É confirmada nos trechos mostrados (“wherfore”, “who so”); o PT regulariza as iniciais, como o diário agora diz.
