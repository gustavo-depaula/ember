# Diário de tradução — Da oração pelo rei (pt-BR)

Fonte: fr-FR/, *De la prière pour le roi*, Mémorial catholique, outubro-novembro de 1830 (transcrição HTML de domgueranger.net).
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| prière pour le roi | oração pelo rei | título e passim |
| l’Église / l’Église comme Église | a Igreja / a Igreja, enquanto Igreja | |
| liberté de l’Église | liberdade da Igreja | |
| gouvernements / puissances | governos / potências; potestades | “potestades” no vocabulário paulino e litúrgico |
| salut (des rois, des Césars) | salvação | eco de *salvum fac*, *pro salute* |
| Souverain / prince | Soberano / príncipe | maiúscula da fonte |
| Pontifes romains | Pontífices romanos | |
| Pasteurs / ministres de l’Église | Pastores / ministros da Igreja | |
| droit public gallican | direito público galicano | |
| gallicanisme / Église gallicane | galicanismo / Igreja galicana | |
| Églises nationales | Igrejas nacionais | |
| légitimité | legitimidade | alusão aos legitimistas (nota 27, art. I) |
| évêque du dehors | bispo de fora | nota do tradutor, art. II |
| constitution civile du clergé | Constituição Civil do Clero | |
| Mémoires du Clergé | Memórias do Clero | nota do tradutor, art. II |
| jurisconsultes parlementaires | jurisconsultos dos Parlamentos | cortes do Antigo Regime |
| mandements | cartas pastorais | |
| porter la main sur l’encensoir | pôr a mão no turíbulo | |
| charte | carta | a Carta de 1830 |
| la paix de Babylone | a paz de Babilônia | |
| saint Hilaire de Poitiers | Santo Hilário de Poitiers | |
| Tertullien / Athénagore / saint Justin | Tertuliano / Atenágoras / São Justino | |
| Marc Aurèle / Antonius | Marco Aurélio / Antonino | |
| saint Jean Chrysostome / Théodoret | São João Crisóstomo / Teodoreto | |
| Basile / Chrysostome | Basílio / Crisóstomo | |
| Beda | Beda | |
| saint Thomas d’Aquin, docteur angélique | Santo Tomás de Aquino, doutor angélico | |
| évêque d’Hippone / de Nazianze | bispo de Hipona / de Nazianzo | |
| Charlemagne / saint Louis / Cyrus | Carlos Magno / São Luís / Ciro | |
| Joseph (Josèphe) | Josefo | |
| liturgies romaine, gothique, gallicane, mozarabique, ambrosienne | liturgias romana, gótica, galicana, moçárabe, ambrosiana | |
| Tim. / Deut. / Psalm. / Matth. / Rom. / I Cor. | 1 Timóteo / Deuteronômio / Salmo / Mateus / Romanos / 1 Coríntios | `capítulo:versículo`; Salmos na numeração da fonte |
| I Esdr. / Jerem. / Baruch. / Machab. | 1 Esdras / Jeremias / Baruc / Macabeus | |

## Decisões

- Tratamento: São Paulo a Timóteo em *tu*; Tertuliano e Atenágoras aos imperadores, Hilário aos adversários e a Igreja aos governos (art. II ¶19) em *vós*; os imperativos do autor aos leitores (“Consultez”, “Ouvrez”, “Écoutez”) em *vós*.
- Erros de OCR corrigidos sem nota: no latim de 1 Timóteo (*aftiones* → *actiones*, *regibits* → *regibus*); *fetia* → *feria*; “chaises” → “cadeias” (art. II ¶15); “anions de grâces” → “ações de graças”; “Prie” (Tertuliano) lido como “Priez” → “Orai”; “Antonius” → “Antonino” (Antonino Pio); “Apol. Pr” → “Apol. I”; “Legatio pro Christian” completado.
- “l’oraison sainte” (art. II ¶4) lido como “l’onction sainte” → “unção santa”, pelo contexto da sagração régia.
- Aspas: normalizadas onde a fonte as abre ou fecha só de um lado (Agostinho, Crisóstomo, Justino); a citação de Santo Hilário, sem aspas na fonte, segue sem aspas. Retiradas as aspas de abertura de linha herdadas da paginação impressa.
- Notas de referência patrística e litúrgica mantidas nas abreviaturas latinas da fonte; traduzidas só as palavras do editor (“edit. Bened.” → “ed. beneditina”, “lib.” → “liv.”). Referências bíblicas com nomes portugueses e dois-pontos; Baruc 1:2 e “Dom. IV. 2 quadr.” conservados como na fonte, por incerteza da leitura.
- *Nota do tradutor* [^27] (art. I ¶7): os legitimistas e a Revolução de Julho, contexto imediato da questão.
- *Nota do tradutor* [^9] (art. II ¶3): “bispo de fora”, título que Eusébio atribui a Constantino.
- *Nota do tradutor* [^10] (art. II ¶9): o *Domine, salvum fac Regem* como Salmo 19 da Vulgata e seu uso nas igrejas da França.
- *Nota do tradutor* [^11] (art. II ¶13): as *Memórias do Clero*.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 3 minor. Leitura completa dos dois artigos e das notas; um erro de sentido (concessiva lida como causal em 02 [16]), dois desvios menores e uma data incerta cortada numa nota do tradutor.
- `pt-BR/02.md` [16]: “e que, por ser o ministro de Deus[^4] na sociedade, nada tem” → “e que, embora seja o ministro de Deus[^4] na sociedade, nada tem” — “pour être le ministre de Dieu … il n’a rien de commun” é concessivo (embora seja); “por ser” em português lê-se como causal e inverte a lógica *(meaning)*
- `pt-BR/01.md` [8]: “por quem reinam os soberanos” → “por quem reinam os Soberanos” — fonte “les Souverains” com maiúscula; a tabela de termos manda manter a maiúscula da fonte
- `pt-BR/02.md` [5]: “e muitas vezes a Igreja” → “e com demasiada frequência a Igreja” — fonte “trop souvent”; o qualificador “demasiado” caiu, e o texto o traduz assim nas outras ocorrências
- `pt-BR/02.md` [13]: “e publicada em vários volumes no século XVIII;” → “e publicada em vários volumes;” — a coleção teve edições já no século XVII antes da de 1716-1750; a data precisa não é certa, então fica só o que é seguro
- Rejected: pt-BR/02.md [24] — auditoria: ênfase acrescentada na nota [^2] — latim retido em itálico é regra da casa
- Rejected: pt-BR/translation-journal.md — auditoria: “francês” ×11 / “português” ×0 — são os cabeçalhos das colunas da tabela, não um termo
- Rejected: pt-BR/02.md [6] — “la lutte qui entraîna un ordre de choses” vertido com a ordem de coisas como sujeito — a leitura literal (a luta produziu a ordem funesta) contradiz o contexto, em que os papas combatem essa ordem; a interpretação do tradutor é defensável
- Rejected: pt-BR/01.md [15] — pergunta indireta de Hilário terminada em “!” em vez de “?” — interrogativa indireta introduzida por “Que nos digam”; pontuação defensável
- Rejected: pt-BR/01.md [5] — “je vous conjure” vertido em tu (“Exorto-te”) — decisão registrada no diário (Paulo a Timóteo em tu)

### Round 2 (codex, full read)
Verdict: 2 meaning-level, 1 minor. Leitura integral dos dois artigos, das notas, do book.json e do diário, com avaliação da auditoria: dois defeitos de sentido e um defeito menor de sintaxe.
- `pt-BR/02.md` [6]: “quem quer que fosse, de qualquer violência de que se tornasse culpado” → “quem quer que fosse, qualquer que fosse a violência de que se tornasse culpado” — A construção concessiva francesa ficou sintaticamente incompleta em português, com duas preposições «de» sem articulação.
- `pt-BR/02.md` [12]: “Foi lícito ao soberano fazer” → “O soberano teve liberdade para fazer” — «Il fut libre au souverain» descreve a liberdade de ação de que o soberano passou a dispor; «foi lícito» atribui legitimidade às práticas que o autor denuncia como usurpações. *(meaning)*
- `pt-BR/02.md` [14]: “com os seus despojos benévolos” → “com os despojos que a Igreja voluntariamente lhe cedia” — «Dépouilles bénévoles» designa aqui o que a Igreja entregava voluntariamente à monarquia; «benévolos» não exprime o caráter voluntário dessas concessões. *(meaning)*

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of 02.md [5]–[7], [11]–[15] and footnotes [^9]–[^11]: the three previous fixes are correct and no new defects were found.
- Rejected: pt-BR/02.md [14] — “despojos que a Igreja voluntariamente lhe cedia” expands the two words «dépouilles bénévoles» — This keeps the voluntary sense and the possessive «ses» (spoils of the Gallican Church). The referent of “lhe” (a monarquia) is clear, so the expansion is defensible.
- Rejected: pt-BR/02.md [6] — “quem quer que fosse, qualquer que fosse a violência” repeats “fosse” — The two parallel concessive clauses follow the source («quel qu’il fut, de quelque violence qu’il se rendît coupable»). The construction is grammatical.
- Rejected: pt-BR/02.md [12] — «entreprises» rendered “usurpações” here but “empresa” earlier in the paragraph — In «à l’affût de toutes les entreprises» the word means encroachments. “Usurpações” renders that sense correctly.
- Rejected: pt-BR/02.md [15] — «il lui fallut encore» rendered “já lhe foi preciso” — The «à peine … que» construction is rendered with “mal … e já”. The sense of renewed subjection is kept by “novas ordens”, so nothing is lost.
