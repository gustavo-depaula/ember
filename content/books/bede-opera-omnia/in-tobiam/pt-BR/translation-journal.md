# Diário de tradução — Sobre Tobias (pt-BR)

Fonte: la/ — *Allegorica interpretatio in Tobiam*, Latin Wikisource, a partir do TEI do Corpus Corporum da Patrologia Latina de Migne (PL 91-93), segundo Giles.
Destino: pt-BR.

## Termos

| Latim | Português | Notas |
|---|---|---|
| Beda Venerabilis | São Beda, o Venerável | como em *Sobre os Tempos* |
| Expositio | Exposição | título da única seção |
| Tobias (senior / junior) | Tobias (o velho / o jovem) | |
| Anna, Sara, Raguel, Gabelus | Ana, Sara, Raguel, Gabelo | formas da Vulgata |
| Raphael, Azarias, Annanias | Rafael, Azarias, Ananias | |
| Rages Medorum | Rages dos medos | |
| Ninive, Tigris | Nínive, Tigre | |
| Jeroboam, Cornelius, Machabaei | Jeroboão, Cornélio, Macabeus | |
| sacramentum | mistério; sacramento (no contexto batismal, [34]) | |
| Mediator Dei et hominum | Mediador entre Deus e os homens | 1 Timóteo 2:5 |
| doctores | doutores | |
| praedicatores | pregadores | |
| gentes / nationes / gentilitas | nações / nações / gentilidade | "plebs gentilium": gente dos gentios |
| perfidia | descrença | |
| infidelitas / infideles | incredulidade / infiéis | |
| chirographum | recibo | o documento da dívida de Gabelo |
| substantia | bens; cabedal | |
| conversatio | procedimento; modo de vida | |
| Conditor | Criador | |
| LXX Interpretes / translatores | os Setenta intérpretes / tradutores | como em *Sobre os Tempos* |
| branchia | guelra | |
| albugo | belida | |
| pullorum cantus | canto dos galos | |
| in fine saeculi / in fine temporum | no fim do mundo / no fim dos tempos | |

## Decisões

- As remissões bíblicas da edição, em algarismos romanos sem versículo, passam a nome português e algarismo arábico: "(Tob. I.)" → "(Tobias 1)", "(Psal. CXXXI)" → "(Salmo 131)". Os Salmos conservam a numeração da Vulgata dada pela fonte. Remissões erradas da edição são mantidas no texto e corrigidas em nota.
- Os lemas de Tobias e as citações bíblicas ficam sem aspas nem itálico, como na fonte.
- Tratamento: a Deus nas orações e salmos, *vós* ("Eu vos bendigo", "iluminai", "Levantai-vos, ó Deus"); o Pai ao Filho, *tu* ("Pede-me"); o anjo ao velho Tobias, *tu*; o apelo ao leitor ([13]), *tu*.
- Em [18], "qui salutavit eum" traduzido "e o anjo o saudou", segundo Tobias 5 da Vulgata, para evitar a ambiguidade do relativo.
- Em [47], "illuminator pater" traduzido literalmente ("o pai iluminador"), em minúscula como na fonte; o texto parece corrompido, e não se arrisca correção.
- Em [61], a conjectura do editor "[longe a]" é mantida entre colchetes e traduzida ("[longe das]").
- Em [63], "fidem totius mundi" traduzido literalmente ("a fé do mundo inteiro"), embora *finem* pareça a leitura provável.
- Notas do tradutor: [^1] em [2], sobre o texto de Tobias segundo a Vulgata; [^2] em [16], Lucas 5:31 (a edição dá Lucas 4); [^3] em [24], Marcos 14:35-36 (a edição dá Marcos 12 e Lucas 22); [^4] em [31], Salmo 22 da Vulgata (a edição dá 32); [^5] em [35], *pacis* lido como *piscis*; [^6] em [40], identificação de Isaías 66:2, não citado por Beda; [^7] em [53], Romanos 8:25 (a edição dá Lucas 11); [^8] em [65], Salmo 26 da Vulgata (a edição dá 25).

## Review log

### Round 1 (claude, full read)
Verdict: 1 meaning-level, 1 minor. Full read of u01 [1]-[65], the footnotes, the journal and book.json; one pronoun that misattributes the referent in [62] and one Key Terms drift in [32].
- `pt-BR/u01.md` [62]: “fechando o olhar do seu coração ao deleite” → “fechando o olhar do coração deles ao deleite” — source says "intuitum cordis eorum", the heart of the faithful; "seu" reads as the Lord's own heart *(meaning)*
- `pt-BR/u01.md` [32]: “Toda a sua fortuna te é devida.” → “Todos os seus bens te são devidos.” — "substantia" is rendered "bens; cabedal" in the Key Terms table and elsewhere in the text
- Rejected: pt-BR/u01.md [4], [13] — audit flag: space before punctuation in ". . ." — the elision marks are the source's own abridgement of the lemma, kept as in the source
- Rejected: pt-BR/translation-journal.md, Key Terms — audit flag: "latim" / "português" counts — these are the table's column headings, not terms of the text
- Rejected: pt-BR/u01.md [11] — relative "qui ... claruit" rendered impersonally ("como muito se evidenciou") — the sense is kept: the enemy's violence was shown in the Maccabean struggles
- Rejected: pt-BR/u01.md [7] — lowercase "pater" rendered "o Pai" — the speaker of Psalm 88 is God the Father, so the capital is correct

### Round 2 (gemini, full read)
Verdict: 1 meaning-level, 0 minor. Full read of pt-BR/u01.md [1]-[65], footnotes, translation-journal.md and book.json: 1 meaning fix in [39].
- `pt-BR/u01.md` [39]: “mostrou que eram tais os da sua estirpe que tinham vindo à fé” → “ensinou os da sua estirpe que tinham vindo à fé a serem tais” — source says 'tale[s] eos qui de sua stirpe ad fidem venerant, esse docuit, quos...'; parallel to 'quos carnem suam... crucifigere docuit' in the next sentence, Raguel (the Gentile people) caused them to be killed as martyrs by teaching them to live with such virtue that the enemy attacked them *(meaning)*
- Rejected: pt-BR/u01.md [27] — 'calore ac virtute jecoris occulta cibi excoquantur comesti' rendered with adverbial 'ocultamente' instead of 'força oculta' — the sense of hidden digestive action by the liver's power is unchanged
- Rejected: pt-BR/u01.md [53] — 'sed separatur a volucre' rendered literally ('fica separado da ave') rather than emending to 'speratur' — Migne's canonical source text reads 'separatur', and the literal rendering makes sense in context

### Round 3 (claude, delta read)
Verdict: 0 meaning-level, 0 minor. Delta read of u01 [38]-[40] and the footnotes: the round-2 fix in [39] is correct and causes no new defects; no fixes.
- Rejected: pt-BR/u01.md [39] — Round-2 change “ensinou os da sua estirpe que tinham vindo à fé a serem tais que…” — Matches 'tale[s] eos … esse docuit, quos …' and parallels 'quos … crucifigere docuit'; the regency 'ensinar alguém a ser' is correct and the sentence's consecutive clauses still agree.
- Rejected: pt-BR/u01.md [39] — “só podia torná-los mártires vitoriosos” adds “só” — It renders the contrast of 'nec … vinceret, sed … posset facere'; the sense is unchanged.
- Rejected: pt-BR/u01.md [40] [^6] — The note says Isaiah 66:2 is cited in a non-Vulgate form — Correct: the Vulgate reads 'ad quem autem respiciam, nisi ad pauperculum…'; Bede's 'super quem requiescet spiritus meus' is a different Latin form, and the source gives no reference.
