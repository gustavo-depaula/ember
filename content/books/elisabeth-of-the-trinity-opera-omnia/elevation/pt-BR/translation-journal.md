# Diário de tradução — Ó meu Deus, Trindade que adoro (pt-BR)

Fonte: fr-FR/, *Sœur Élisabeth de la Trinité, religieuse carmélite, 1880-1906 : Souvenirs*, Dijon, Imp. Jobard, 1913, apêndice (“Pieuse élévation”, p. 305).
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| Élisabeth de la Trinité | Elisabete da Trindade | como no `book.json` |
| Trinité | Trindade | |
| Vous / vous | Vós / vós | tratamento reverente a Deus; maiúscula espelhada da fonte |
| Verbe éternel / parole de mon Dieu | Verbo eterno / Palavra do meu Deus | |
| Feu consumant | Fogo consumidor | eco de Hebreus 12:29; sem referência no texto |
| Esprit d'amour | Espírito de amor | |
| survenez en moi | sobrevinde em mim | conserva o eco de Lucas 1:35 (*superveniet*) |
| Incarnation du Verbe | Encarnação do Verbo | |
| humanité de surcroît | humanidade de acréscimo | forma consagrada nas traduções portuguesas |
| tout enseignable | toda ensinável | idem |
| rayonnement | irradiação | |
| impuissance(s) | impotência(s) | |
| Adorateur / Réparateur / Sauveur | Adorador / Reparador / Salvador | |
| le Bien-Aimé / complaisances | o Bem-Amado / complacências | eco de Mateus 3:17 |
| mes « Trois » | meus “Três” | |
| Solitude / Immensité | Solidão / Imensidade | |

## Decisões

- Concordância feminina nas palavras da orante (“tranquila”, “toda inteira”, “toda desperta”), como no francês (“tout entière”, “toute livrée”).
- ¶2–7: o “O” da fonte vira “Ó” vocativo; o título “Ô” também.
- ¶4: “jusqu'à en mourir” → “até morrer”; “de vous substituer à moi” → “que me substituais”, evitando o galicismo “substituir-se a”.
- ¶5: “vous fixer” → “fitar-vos” (sentido de olhar fixamente). A nota [^1] que a versão inglesa repete no fim do parágrafo não existe no francês e não foi incluída.
- ¶6: o ponto após “O Feu consumant” é erro de OCR; usada vírgula. “II” (OCR) lido como “Il” → “Ele”.
- Nenhuma nota do tradutor: o texto é curto e os ecos bíblicos (Hebreus 12:29, Lucas 1:35, Mateus 3:17) ficam registrados só aqui.
- `book.json`: mantidas as entradas pt-BR já existentes de `name`, `author` e `description`; acrescentados o título do sumário e `pt-BR` em `languages`.

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 0 minor. Full read of elevation.md (9 paragraphs), the journal and book.json; one meaning fix in ¶4 (« Venez en moi »).
- `pt-BR/elevation.md` [4]: “Vinde a mim como Adorador” → “Vinde em mim como Adorador” — source says « Venez en moi » (come into me, indwelling, as in « survenez en moi » of ¶6); « vinde a mim » means only « come to me » *(meaning)*
- Rejected: pt-BR/translation-journal.md (Termos) — audit: row « mes « Trois » » → « meus “Três” » found ×0 in pt-BR — ¶7 has « Ó meus “Três” »; the audit searched the lowercased form without the quotation marks, so the row is correct
- Rejected: pt-BR/elevation.md [4] — « de vous substituer à moi » → « que me substituais » — « substituir alguém » means to take that person's place; the sense is kept without the gallicism « substituir-se a »
- Rejected: pt-BR/elevation.md [3], [7] — semicolon/comma swapped against the source — punctuation adapted to Portuguese; the sense is unchanged

### Round 2 (codex, full read)
Verdict: 0 meaning-level, 0 minor. Leitura integral dos nove parágrafos, do diário e do book.json concluída; nenhum defeito encontrado. O alerta da auditoria já foi corretamente rejeitado no diário.
