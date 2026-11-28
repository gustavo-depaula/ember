# Diário de tradução — Niceia I (325): textos originais (pt-BR)

Fonte: la/, Conciliorum Oecumenicorum Decreta (Bolonha 1962), antigas versões latinas, via Wikisource latina / Documenta Catholica Omnia.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Concilium Nicaenum I | Primeiro Concílio de Niceia | Título do capítulo, no padrão de Latrão I. |
| magna synodus / sancta et magna synodus | o grande Sínodo / o santo e grande Sínodo | Convenção dos concílios irmãos; maiúscula em Sínodo e Concílio quando designam Niceia. |
| sanctum et magnum concilium | o santo e grande Concílio | |
| substantia / unius substantiae cum patre | substância / de uma só substância com o Pai | |
| homousion / exuconton | *homousion* / *exuconton* | Grego transliterado conservado em itálico. |
| natum non factum | nascido, não feito | |
| mutabilem et convertibilem | mutável e alterável | |
| anathematizare / anathema | anatematizar / anátema | |
| clerus / clericatus | clero / clericatura | |
| regula | regra | Os cânones; *sub regula constituti*: “constituídos (inscritos) sob a regra”. |
| episcopus / metropolitanus / corepiscopus | bispo / metropolita / corepíscopo | |
| presbyter / presbyterium / diaconus / diaconissa | presbítero / presbiterado / diácono / diaconisa | |
| ordinare / ordinatio / promovere | ordenar / ordenação / promover | |
| subintroducta mulier | mulher subintroduzida | Nota 2. |
| abstineri / communione privari / excommunicatus | ser afastado / ser privado da comunhão / excomungado | |
| neophytus / catechumenus / catecizari | neófito / catecúmeno / ser catequizado | |
| lavacrum spiritale | banho espiritual | |
| audientes / auditio | ouvintes / audição | Classe de penitentes. |
| oblatio / sine oblatione | oblação / sem a oblação | |
| viaticum | viático | |
| lapsi | caídos | |
| militiae cingulum | cinturão da milícia | |
| usura / centesimae / himolia, sescupla | usura / centésimas / *himolia*, uma vez e meia | Nota 5. |
| turpe lucrum | lucro torpe | |
| paroecia / parocia | circunscrição | Convenção de Latrão I e Niceia II. |
| conminister | coministro | |
| catholica et apostolica ecclesia | Igreja católica e apostólica | |
| cathari / paulianistae | cátaros / paulianistas | |
| Arrius / Meletius / Alexander | Ário / Melécio / Alexandre | |
| Theonas de Marmarica / Secundus de Ptolemaide | Teonas da Marmárica / Segundo de Ptolemaida | |
| Constantinus / Licinius | Constantino / Licínio | |
| Aegyptus / Libya / Pentapolis | Egito / Líbia / Pentápole | |
| Alexandria / Antiochia / Roma / Nicaea / Helia | Alexandria / Antioquia / Roma / Niceia / Élia | Élia: nota 3. |
| quadragesima / dies pentecostes | Quaresma / dias de Pentecostes | |

## Decisões

- A digitalização tem *deus*, *dominus* etc. em minúsculas e pontuação reduzida; a tradução segue a norma portuguesa (Deus, Senhor, Filho, Espírito Santo, Igreja) e pontua pelo sentido.
- *Erat quando non erat*: “Houve um tempo em que não existia”, fórmula ariana consagrada, mantida igual no símbolo (§5) e na carta (§66).
- *Glorificatio* (§66, 67, 70) traduz mal o grego *doxa* (“opinião”); vertido por “opinião”, que dá o sentido do original sem nota.
- *Beneficiis militiam separarent* (§37) é texto corrompido; vertido pelo sentido do grego (“por meio de favores recuperarem a milícia”).
- *Archana ordinatione* (§72): “ordenação mais sagrada”, segundo o grego *mystikotera*.
- *Socius sactitarum* (§77), forma corrompida, vertido por “participante do que se fez”.
- *Humanitate indigni* (§35): “indignos de clemência”.
- Notas do tradutor: 1 (1 Timóteo 3:6-7, citação não referenciada na fonte); 2 (*subintroducta*); 3 (Élia = Jerusalém); 4 (Salmo 15:5, citação não referenciada); 5 (centésimas e *hemiolia*).

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 1 minor. Full read of ch001 (77 paragraphs, 5 notes), book.json and the journal. The translation is accurate and complete; one minor fix to a false claim in the journal.
- `pt-BR/translation-journal.md`: “Grego transliterado conservado em itálico, como na fonte.” → “Grego transliterado conservado em itálico.” — The source has no italics (the audit counts 0 emphasis markers in [3], [5] and [49]). The italics follow the house rule for retained Greek, not the source.
- Rejected: pt-BR/ch001.md [3], [5], [49] — The audit flags emphasis markers that the source does not have. — *homousion*, *exuconton* and *himolia* are retained Greek words, and the house rule puts retained Latin and Greek in italics.
- Rejected: pt-BR/translation-journal.md (abstineri) — The audit finds 0 occurrences of “ser afastado”. — The table gives the lemma. The text uses the conjugated forms “seja afastado” [7] and “seja tal pessoa afastada” [12], which agree with the table.
- Rejected: pt-BR/ch001.md [49] and [^5] — The text has *himolia* and the note has *hemiolia*. — The text keeps the source's spelling. The note gives the correct Greek form, and the gloss “uma vez e meia” links the two.
- Rejected: pt-BR/ch001.md [36] — “por seis anos”, where the Greek canon has seven years. — The canonical source is the Latin, and the Latin reads *sex annis*.
- Rejected: pt-BR/ch001.md [49] — “a usura” without crase. — Without the article the phrase is read as indefinite (“a juros”), which is defensible.

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 1 minor. Leitura integral dos 77 parágrafos, cinco notas, book.json, diário e alertas mecânicos; encontrado um defeito menor de referência gramatical.
- `pt-BR/ch001.md` [74]: “contanto somente que pareça digno e o povo o queira” → “contanto somente que o candidato pareça digno e o povo o queira” — O latim passa ao candidato individual em «si quis dignus videatur». É preciso explicitar esse sujeito singular após «os agora recebidos ascendam», também para dar antecedente a «o queira».
- Rejected: pt-BR/ch001.md [6] — «Mutilado» seria menos específico que a castração tratada pelo cânone. — O termo comporta essa mutilação e seu sentido fica determinado pelo contexto imediato; não exige correção.

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of ch001 [73]-[75] and the footnotes: the change in [74] is faithful to «si quis dignus videatur» and grammatically sound, and no new defect was found.
- Rejected: pt-BR/ch001.md [74] — The fix adds “o candidato”, a subject the Latin does not state. — «si quis dignus videatur» moves from the plural «nunc susceptos» to one individual. The added subject renders that singular and gives «o queira» an antecedent. Concord with «ascendam» and «do falecido» is intact.
- Rejected: pt-BR/ch001.md [3], [5], [49]; journal (abstineri) — The audit again flags emphasis markers and a Key Terms count. — The Round 1 log already rejected both, and there is no new argument: retained Greek goes in italics, and the text uses conjugated forms of “ser afastado”.
