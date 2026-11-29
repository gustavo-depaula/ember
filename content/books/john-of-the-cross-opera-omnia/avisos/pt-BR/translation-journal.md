# Diário de tradução — Avisos e sentenças (Ditos de luz e amor) (pt-BR)

Fonte: es-ES/, *Obras de San Juan de la Cruz*, ed. P. Silverio de Santa Teresa, C.D., t. IV, Burgos: El Monte Carmelo, 1931, *Avisos y sentencias*.
Destino: pt-BR.

## Termos

| Espanhol | Português | Notas |
|---|---|---|
| Avisos y sentencias | Avisos e sentenças | Título. |
| Dichos de luz y amor | Ditos de luz e amor | Expressão do prólogo. |
| Puntos de amor | Pontos de amor | |
| Doce estrellas | Doze estrelas | |
| M. Magdalena del Espíritu Santo | M. Madalena do Espírito Santo | Como nas *Cartas (Lewis)*. |
| P. Andrés de la Encarnación | P. André da Encarnação | Nomes de religião em português. |
| Fray Juan de la Cruz | Frei João da Cruz | |
| apetito | apetite | Como na *Subida*. |
| asimiento / asido | apego / preso | |
| desasimiento / desasirse | desapego / desprender-se | |
| desnudez | desnudez | |
| recogimiento | recolhimento | “santo recogimiento” = santo recolhimento. |
| advertencia (amorosa) | advertência (amorosa) | |
| arrimo | arrimo | Como nas *Poesias*. |
| potencias | potências | |
| sabor / gusto | sabor / gosto | |
| trabajos | trabalhos | Sentido de sofrimentos. |
| padecer | padecer | |
| Esposo / Amado / Esposa | Esposo / Amado / Esposa | Maiúsculas como na fonte. |
| Su Majestad | Sua Majestade | |
| siglo | século | O mundo. |
| amor propio | amor-próprio | |
| ángel custodio | anjo da guarda | |
| concupiscencia | concupiscência | |
| nonada | nonada | |
| actos anagógicos | atos anagógicos | Nota do tradutor em puntos-de-amor. |
| pájaro solitario | pássaro solitário | Nota do tradutor em puntos-de-amor. |
| liga | visgo | |
| Bg., B, Mss., edic. | Bg., B, Mss., edic. | Siglas e abreviaturas de Silverio mantidas. |
| tú (ao leitor, à alma, à religiosa) | tu | |
| tú (a Deus, a Cristo, ao Amado) | vós | Tratamento reverente do corpus. |

## Decisões

- Tratamento: o “tú” dirigido a Deus, a Cristo ou ao Amado (Prólogo, Oração da alma enamorada, avisos 2, 28, 30, 31, 36, 44, 45, 47, 50; Pontos 45 e 52) vai em *vós*, conforme a convenção do corpus; o “tú” dirigido à alma ou ao leitor fica *tu*. O “Ti/Tú” com maiúscula do Prólogo fica *vós* minúsculo. Em Pontos 31-32 (“Todo para mí, y nada para ti” / “Todo para ti, y nada para mí”), o destinatário é ambíguo e mantém-se *ti* nos dois para preservar o espelhamento.
- Números dos avisos em negrito inerte (`**8.**`), nunca como marcadores de lista, também quando aparecem no meio de um parágrafo.
- A fonte, vinda de OCR, traz texto deslocado entre páginas: o fim de avisos-1 [2] (“el carbón encendido...”) continua o aviso 7 de dichos, e o resto de dichos [13] continua a Oração da alma enamorada de avisos-1 [22]. Traduziu-se cada parágrafo no lugar em que a fonte o põe, sem reordenar.
- Erros evidentes de OCR corrigidos na tradução: dichos 57, 58, 59 (entre 36 e 40) passam a **37.**, **38.**, **39.**; Pontos “TA.” = **24.** e “1 1 .” = **11.**; outros-avisos “15.” (depois de 12) = **13.**; “Considerad” (dichos 70) lido como “Considera”, de acordo com “hazlo”; grafias como “biea”, “Dics”, “\encer”, “cu el”, “llagan”, “y=i” lidas como “bien”, “Dios”, “vencer”, “en el”, “hagan”, “ya”.
- Em puntos-de-amor [64], o “16” solto no fim da nota 2 é número de página da edição e foi omitido. Na nota 12, “fray Juan de la f.” é leitura de OCR da cruz e vai como “†”.
- A nota 8 de dichos está truncada na fonte (“las pala-”); mantém-se truncada (“as pala-”).
- Nas notas de aparato, as variantes e leituras dos manuscritos ficam em espanhol, em itálico, como o aparato latino do corpus; traduzem-se só as palavras do editor. Na nota 8 de dichos, a paráfrase de Silverio (“El alma que tiene virtud, sola sin maestro”) foi traduzida por ser explicação sua, e não variante.
- *Cornadillo* (dichos 7) fica em espanhol, em itálico, porque a nota 9 de Silverio explica a palavra.
- *Desancillar* (Pontos 54) fica como a fonte, em itálico; a leitura é obscura e provavelmente corrompida, e não se arriscou correção.
- “Venid a mí...” (avisos 18), as bem-aventuranças (Pontos 28) e “Mi secreto para mí” (Pontos 61) ficam sem referência, como na fonte.
- “dulzor” = doçura; “ofendículos” = obstáculos (registro moderno); “meajas” = migalhas; “fruta floja” = fruta mole; “esclarecido” (do cabelo) = lustroso.
- Notas do tradutor: puntos-de-amor [^17] (pássaro solitário e o Salmo 101:8 da Vulgata), [^18] (o gesto de Rute em Rute 3, alusão de Pontos 45) e [^19] (atos anagógicos).

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 0 minor. Full read of all six files: the translation is faithful and complete; one fix to book.json, whose pt-BR description omits the sentence on Silverio's critical text.
- `book.json`: “os avisos copiados pela M. Madalena do Espírito Santo e outros."” → “os avisos copiados pela M. Madalena do Espírito Santo e outros. Texto crítico do P. Silverio de Santa Teresa, com suas notas."” — es-ES and en-US descriptions end with 'Texto crítico del P. Silverio de Santa Teresa, con sus notas.'; the pt-BR description drops that sentence *(meaning)*
- Rejected: audit: emphasis markers differ (199) — pt-BR has more emphasis markers than the source — they are the bold aviso numbers and the italic manuscript readings in the notes, both prescribed in the journal
- Rejected: pt-BR/otros-avisos.md [9] — 'aunque los traslade todos' rendered 'embora eu os copiasse todos' — the imperfect subjunctive in a concessive clause correctly expresses the past copying
- Rejected: pt-BR/puntos-de-amor.md [62] — 'en cosas que no es preguntado' rendered with feminine 'perguntada' — the addressee is a nun ('ella', 'corrigida' throughout), so the feminine is right
- Rejected: pt-BR/puntos-de-amor.md [^17], [^18], [^19] — translator's notes checked as claims of fact — Vulgate Ps 101:8 'factus sum sicut passer solitarius in tecto' is correct; Ruth 3 is described accurately; the anagogical acts are recommended against temptations in counsels attributed to the saint
- Rejected: pt-BR/puntos-de-amor.md [11], [30] — source 'El' (God) rendered lowercase 'dele', 'ele' — lowercase is used consistently within the file, and the house rules forbid normalizing reverential capitalization

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Full read of all six files, book.json, and translation-journal.md against the Spanish source: no defects found.
