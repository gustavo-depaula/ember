# Diário de tradução — Tratado do Purgatório (pt-BR)

Fonte: it/, Santa Caterina da Genova, *Trattato del Purgatorio*, italiano modernizado em 19 capítulos, Documenta Catholica Omnia (edição impressa não indicada).
Destino: pt-BR.

## Termos

| Italiano | Português | Notas |
|---|---|---|
| Caterina da Genova | Catarina de Gênova | como no `book.json` |
| Purgatorio / Inferno / Paradiso | Purgatório / Inferno / Paraíso | maiúscula espelhada da fonte ("paradiso" minúsculo em c01 mantido) |
| Anime purganti | Almas purgantes | maiúscula da fonte nos títulos |
| dannati | condenados | |
| ordinazione (di Dio) | ordenação (de Deus) | termo-chave: a disposição de Deus |
| contento / contentezza | contentamento | |
| istinto (beatifico) | instinto (beatífico) | |
| impedimento / impaccio | impedimento / estorvo | |
| ruggine | ferrugem | imagem central dos cap. II e VI |
| corrispondere | corresponder | Deus "corresponde" à alma; a alma "corresponde" ao sol |
| influsso | influxo | |
| proprietà | propriedade | apropriação de si; ver Decisões |
| attuale / attualmente | atual / atualmente | pecado atual, merecer atualmente |
| mal contento (dei peccati) | descontente (dos pecados) | |
| affocato | abrasado | |
| annichilare | aniquilar | |
| unitivo sguardo | olhar unitivo | |
| vista | vista | mantido como termo da autora (visão interior) |
| far stima | fazer caso / estimar | |
| assedio / assediato | cerco / sitiado | "assédio" evitado: em pt-BR soa como importunação |
| bruscolo | cisco | |
| crogiuolo | crisol | |
| carati | quilates | |
| Indulgenza Plenaria | Indulgência Plenária | maiúsculas da fonte |
| Sua Maestà | Sua Majestade | |

## Decisões

- Números de parágrafo da autora (`2.`, `3.`…) convertidos em negrito inerte (`**2.**`), para não virarem listas em Markdown; o `1.` de c17 ¶3 também.
- Endereçamento: *tu* nas apóstrofes singulares (c12 "Vedi l'oro", c14 e c15 "Sappi", c17 ¶6-7); *vós* no grito aos homens (c17 ¶3-5) e em c03 ¶4 ("ve ne dirò").
- c01 ¶3 "di sé medesime non ne possono pensare con maggior loro pena" → "nem com a sua maior pena podem pensar em si mesmas", leitura que o contexto e a tradição inglesa confirmam.
- c04 ¶2: a fonte repete "sono senza colpa di peccato" duas vezes, ditografia da conversão do .doc; traduzido uma vez.
- c07 ¶3 "0 esempi" (zero por "o"), c03 ¶3 "Dell altra", proemio ¶3 "cos petto": erros de digitação da fonte, corrigidos sem marca.
- c11 ¶3 "affogando" → "abrasando", pelo contexto do fogo (variante gráfica de "affocando").
- c19 ¶13 "della sua proprietà" (de Deus) → "das suas propriedades", para não confundir com o termo técnico *proprietà* da alma.
- Aspas retas da fonte convertidas em “ ”.
- Notas do tradutor: c01 [^1] sobre *proprietà*, termo da autora; c04 [^1] sobre *Ubi te invenero… Ibi te judicabo*, sentença não bíblica nesses termos (latim mantido em itálico, tradução na nota); c15 [^1] eco de Mateus 5:26 no "menor centavo". Nenhuma referência acrescentada ao texto.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 0 minor. Full read of the Proemio and c01–c19, book.json and the journal: the translation is faithful and complete, the journal's locations and terms check out, and nothing needs fixing.
- Rejected: pt-BR/c01.md [2]-[7] and others (audit) — emphasis markers differ from the source — they are the author's paragraph numbers in bold (`**2.**`), as the journal's Decisões state; the counts match one number per paragraph
- Rejected: pt-BR/c04.md [^1] — claim that St. Justin cites the saying as Christ's — correct: Dialogue with Trypho 47 gives it as words of our Lord; the link to Ezekiel 33:20 is framed only as a likeness
- Rejected: pt-BR/c14.md [3] — "quanto a agentes principais" for "quanto come agenti principali" — it keeps the sense (as regards being principal agents); a style choice, not an error
- Rejected: pt-BR/proemio.md [3] — "cos petto" rendered "face" — "cospetto" means presence or sight; "diante da face" is faithful, and the journal records the source typo
- Rejected: book.json description.pt-BR — omits the edition sentence found in the it/en-US descriptions — the summary it gives is accurate and the edition is recorded in `sources`; a shorter description is not a defect

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral do Proêmio e dos capítulos I–XIX, com notas, book.json, diário e auditoria: nenhum defeito objetivo encontrado.
- Rejected: pt-BR/c10.md [3] — “do que por nenhuma outra pena” poderia parecer inverter a comparação. — Na construção comparativa, “nenhuma outra” tem valor de exclusão das demais: nenhuma outra pena supera a mencionada. O sentido da fonte permanece.
- Rejected: pt-BR/c16.md [3] — “não o poderia suportar” emprega pronome neutro onde a fonte traz “la”. — O pronome português retoma a situação descrita no parágrafo anterior, a apresentação da alma ainda não purificada; essa retomada preserva o sentido.
