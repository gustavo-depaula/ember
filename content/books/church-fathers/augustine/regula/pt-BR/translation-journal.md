# Diário de tradução — A Regra (pt-BR)

Fonte: la/, texto dos Maurinos (Beneditinos de Saint-Maur, 1679-1700) impresso na Patrologia Latina de Migne, em augustinus.it.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Regula (Praeceptum) | Regra (Preceito) | Título do capítulo; o livro mantém “A Regra” dos metadados. |
| Aurelius Augustinus Hipponensis / Augustinus | Agostinho de Hipona / Agostinho | Conforme os metadados e as obras irmãs. |
| Deus / Dominus / Christus | Deus / Senhor / Cristo | Conforme as obras irmãs. |
| monasterium / oratorium / ecclesia | mosteiro / oratório / igreja | “Igreja” em minúscula: o edifício (4.6). |
| praepositus / qui vobis praeest | superior / aquele que vos preside | Responsável imediato da comunidade, distinto do presbítero. |
| presbyter | presbítero | Sacerdote com autoridade maior sobre a comunidade (4.9; 7.1-2). |
| frater / famulus Dei / servus Dei | irmão / servo de Deus | Conforme o contexto. |
| saeculum / foris | mundo / lá fora | A vida anterior à entrada no mosteiro. |
| societas | sociedade | Mantido em 1.7 e 4.9 para conservar o vínculo lexical. |
| unianimes / unanimiter et concorditer | unânimes / em unanimidade e concórdia | Ideal de 1.2 e 1.8. |
| anima una et cor unum in Deum | uma só alma e um só coração voltados para Deus | “In Deum” com sentido de direção. |
| victus et tegumentum | alimento e vestuário | Fórmula repetida em 1.3 e 1.5. |
| consuetudo | costume | Mantido em todo o cap. 3 (costume anterior, costume mais feliz). |
| infirmitas / infirmi / imbecillitas | fraqueza / fracos / fraqueza | Distinto de aegrotare / aegritudo (doente / doença). |
| habitus | hábito | Mantido para conservar o jogo entre hábito do corpo e hábito do coração (4.1; 5.1). |
| cellarium / vestiarium / codices | despensa / vestiário / livros | Ofícios da casa (5.1; 5.9-10). |
| caritas / dilectio | caridade / amor | “Dilectio hominum” = amor aos homens (4.10). |
| convincere / convictus | convencer / convencido | Sentido jurídico de provar a culpa (4.8-11). |
| emendatoria vindicta | pena corretiva | 4.9. |
| murmur | murmuração | Conforme o uso monástico. |
| balneae | banhos | Banhos públicos; nota 2. |
| fullones | lavadeiros | 5.4. |

## Decisões

- Os números de seção (1.1, 1.2 …) ficam como texto simples, como na fonte; não formam marcadores de lista.
- Tratamento por *vós* em todo o texto, por ser dirigido à comunidade; em 4.8 a fonte passa ao singular (*frater tuus*, *abs te*, *debes*), e a tradução segue com *tu*.
- Citações bíblicas sem referência na fonte (Atos 4:32.35; 1 João 3:15; 1 Coríntios 13:5; Provérbios 27:20 dos Setenta) ficam sem referência no texto. Traduzidas segundo a redação latina; em 5.2, “*não busca o que é seu*” conserva o jogo entre *sua* e *propria*.
- Nota 1 (4.5): a citação “Abominatio est Domino defigens oculum” provém de um acréscimo dos Setenta em Provérbios 27:20, conservado nas antigas versões latinas, ausente das Bíblias modernas.
- Nota 2 (5.7): os *balneae* são os banhos públicos romanos.
- *Minores* (6.3) traduzido por “subordinados”, em correspondência com *subiectos* na mesma frase.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 2 minor. Leitura completa de A Regra (49 parágrafos, 2 notas, diário e book.json). A tradução está fiel; a única correção de sentido é a falsa atribuição do acréscimo de Pr 27:20 à Vulgata, na nota 1 e no diário.
- `pt-BR/ch001.md` [23]: “conservado nas antigas versões latinas e na Vulgata; falta no texto hebraico” → “conservado nas antigas versões latinas; falta no texto hebraico e na Vulgata” — A Vulgata de Jerônimo traz em Pr 27:20 só “Infernus et perditio numquam implentur…”, sem o acréscimo; Agostinho cita a Vetus Latina. *(meaning)*
- `pt-BR/translation-journal.md`: “provém de um acréscimo dos Setenta e da Vulgata em Provérbios 27:20” → “provém de um acréscimo dos Setenta em Provérbios 27:20, conservado nas antigas versões latinas” — O acréscimo não está na Vulgata.
- `pt-BR/translation-journal.md`: “Provérbios 27:20 da Vulgata” → “Provérbios 27:20 dos Setenta” — A citação vem do acréscimo dos Setenta, ausente da Vulgata.
- Rejected: pt-BR/ch001.md [27] — “nescienti” traduzido por “sem que ele o saiba” — É uma leitura corrente e defensável. Lawless, por exemplo, traduz por “without his knowledge”.
- Rejected: pt-BR/ch001.md [34] — “infirmitatis” traduzido por “enfermidade”, quando a tabela de termos dá “fraqueza” — Ali o contexto é médico (banho por conselho médico, para a saúde), e “enfermidade” não muda o sentido. Não justifica forçar “fraqueza”.
- Rejected: pt-BR/ch001.md [37] — “uni alicui” traduzido por “a algum irmão”, com acréscimo de “irmão” — Explicitação neutra do referente. Não altera o sentido.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura completa dos 49 parágrafos, das duas notas, do diário e de book.json; encontrado um defeito menor de sintaxe.
- `pt-BR/ch001.md` [45]: “caberá principalmente ao superior” → “esse cuidado caberá principalmente ao superior” — Falta o sujeito de «caberá»: a oração iniciada por «Para que» expressa finalidade. «Esse cuidado» retoma a tarefa descrita e corresponde ao sentido do latim.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read de ch001 [44]-[46]: a correção de [45] está certa e não quebrou a frase nem os vizinhos; nenhum defeito encontrado.
- Rejected: pt-BR/ch001.md [45] — «Para que… esse cuidado caberá» lê como finalidade, enquanto no latim a oração com «ut» é o sujeito de «pertinebit». — Com «esse cuidado» retomando a oração, o português transmite o mesmo sentido: cabe ao superior zelar pela observância e pela correção. A frase está gramatical e fiel.
- Rejected: pt-BR/ch001.md [45] — «a sua medida ou as suas forças» poderia referir-se ao presbítero. — O sujeito implícito de «leve» é o superior, e o possessivo se lê naturalmente como dele, como o «eius» latino. Não há ambiguidade real.
