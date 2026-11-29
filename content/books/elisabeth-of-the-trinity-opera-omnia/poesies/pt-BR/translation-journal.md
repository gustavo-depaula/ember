# Diário de tradução — Poesias (seleção) (pt-BR)

Fonte: fr-FR/, *Sœur Élisabeth de la Trinité, religieuse carmélite, 1880-1906 : Souvenirs*, Dijon, Imp. Jobard, 1913, apêndice “Poésies”, pp. 335-357 (texto OCR do exemplar da Universidade de Ottawa).
Destino: pt-BR.

## Termos

| Francês | Português | Notas |
|---|---|---|
| Élisabeth de la Trinité / Sœur Élisabeth | Elisabete da Trindade / a Irmã Elisabete | como no `book.json` e nas obras irmãs |
| Laudem gloriæ / Laudem Gloriæ | *Laudem gloriæ* / *Laudem Gloriæ* | latim em itálico no verso; maiúscula como na fonte; nota do tradutor em p08 |
| louange de gloire / louange de sa gloire | louvor de glória / louvor da sua glória | como em *Último retiro* |
| Air : … | *Melodia: “…”.* | título da melodia mantido em francês |
| le Maître / le divin Maître | o Mestre / o divino Mestre | |
| l'Époux / épouse | o Esposo / esposa | |
| Lui / Il (Deus) | Ele / nele / dele | maiúscula só no pronome reto |
| tu / toi (a Deus, a Maria, à priora) | tu | espelha o tratamento da fonte |
| vous (a Deus, à Virgem) | vós | p04, p05 [11], p07 [8] |
| vous (às almas da terra) | vós (plural) | p06 |
| demeurer / séjour / demeure | permanecer / morada | |
| foyer (d'amour) | lar (do amor) | |
| clarté(s) | claridade(s) | |
| anéantissement / s'anéantir | aniquilamento / aniquilar-se | |
| abaissement | rebaixamento | |
| recueillement / se recueillir | recolhimento / recolher-se | |
| double abîme | duplo abismo | |
| trop grand amour | amor grande demais | |
| divin adorant / adorante / communiante | divino Adorador / adorante / comungante | |
| rayonner / rayonnement | irradiar / irradiação | |
| dilection | dileção | |
| jalouse | ciosa | |
| Mère / Mère Prieure | Mãe / Madre Priora | “Mãe” no vocativo do poema |
| sainte Térèse / Thérèse (de Lisieux) | Santa Teresa / Teresa | |
| l'Ange de Lisieux | o Anjo de Lisieux | nota do tradutor |
| le grand Voyant | o grande Vidente | Elias; nota do tradutor |
| nos seize Bienheureuses | as nossas dezesseis Bem-aventuradas | carmelitas de Compiègne; nota do tradutor |
| Michel | Miguel | |
| Madeleine | Madalena | |
| Amo Christum / Veni / Sanctus / Gloria in excelsis Deo | *Amo Christum* / *Veni* / *Sanctus* / *Gloria in excelsis Deo* | latim em itálico |

## Decisões

- Tradução em verso livre, linha por linha: conserva-se o número e a ordem dos versos e o sentido de cada um; não se buscou rima nem métrica.
- Erros de OCR corrigidos pelo sentido sem marcação (ex.: “Aiu” → melodia; “conddantc” → “confiante”; “le voir” → “te ver”; datas “19U()”, “11)06” → 1906); o subtítulo ilegível de p12 [2] foi reconstituído como “A uma Irmã, no aniversário da sua tomada de hábito”.
- p01 [4] é o cabeçalho de página da edição de 1913 (“336 SŒUR ÉLISABETH DE LA TRINITÉ”), mantido e traduzido para preservar a correspondência de parágrafos.
- Os sinais » que em francês abrem cada verso de fala continuada foram suprimidos; segue-se a convenção portuguesa: “ ” em torno da fala, com “ repetido no início de cada estrofe nova dentro da mesma fala. Nas quebras de página que cortam uma frase (p02 [5], [7]), não se reabre a aspa.
- p02 [9]: o “(1)” após *Veni* remete a uma nota da edição que falta no texto de origem; foi mantido, e a nota do tradutor [^3] o explica.
- Títulos das melodias mantidos em francês, entre aspas, por nomearem cânticos existentes.
- p05 [11]: “à Dieu, je viens à vous” → “a Deus! venho a vós!”, que conserva o duplo sentido de *adieu* (“adeus”).
- p04 [15]: a fonte não pontua entre “l'adoration” e “De votre sang”; adotou-se a leitura com pausa (“a adoração; / Com o vosso sangue cobrireis a terra”).
- Notas do tradutor, numeradas em sequência após as duas notas da edição: [^3] *Veni* e o “(1)” perdido (p02); [^4] encíclica *E supremi apostolatus* e o lema de Pio X (p05); [^5] Santa Teresa de Lisieux e João 15:9 (p07); [^6] Elias e o lema do Carmelo (p07); [^7] mártires de Compiègne (p07); [^8] nome *Laudem gloriæ* e festa da priora (p08); [^9] etimologia de Miguel (p12).
- Nenhuma referência bíblica acrescentada no texto dos poemas; citações sem referência são identificadas apenas nas notas do tradutor.

## Review log

### Round 1 (claude, full read)
Verdict: 0 meaning-level, 6 minor. Full read of all 13 poems. The text is faithful; six translator's notes had no marker in the text, and markers were added.
- `pt-BR/p02.md` [9]: “foi um *Veni* (1),” → “foi um *Veni*[^3] (1),” — note [^3] on *Veni* and the lost “(1)” is defined but has no marker in the text
- `pt-BR/p07.md` [4]: ““Permanecei na minha caridade.”” → ““Permanecei na minha caridade.”[^5]” — note [^5] (Anjo de Lisieux, Jo 15:9) is defined but has no marker; it glosses this stanza's last line
- `pt-BR/p07.md` [6]: “o grande Vidente.” → “o grande Vidente.[^6]” — note [^6] on the grande Vidente is defined but has no marker
- `pt-BR/p07.md` [9]: “dezesseis Bem-aventuradas,” → “dezesseis Bem-aventuradas,[^7]” — note [^7] on the Compiègne martyrs is defined but has no marker
- `pt-BR/p08.md` [2]: “Mas *Laudem Gloriæ* canta” → “Mas *Laudem Gloriæ*[^8] canta” — note [^8] on the name Laudem gloriæ and the prioress is defined but has no marker
- `pt-BR/p12.md` [3]: “O desafio de Miguel: Quem, pois, é como Deus?” → “O desafio de Miguel: Quem, pois, é como Deus?[^9]” — note [^9] on the meaning of Miguel is defined but has no marker
- Rejected: p02 [3]–[8], p04 [8]–[12] — unbalanced quotation marks — follows the journal's stated convention for speech that runs across stanzas and page breaks
- Rejected: audit: emphasis and parentheses differences — added italics, dropped parentheses — the italics mark retained Latin as the Key Terms table requires; the dropped parentheses are OCR noise in the source
- Rejected: journal Key Terms header — “francês” flagged with no “português” in pt-BR — it is a column header of the table, not a term rendering
- Rejected: p12 [7] — masculine “vrai” rendered as feminine “verdadeira” — the speaker is Elisabete; the feminine agreement in Portuguese is correct
- Rejected: notes [^4]–[^9] — factual claims — checked: E supremi apostolatus is dated 4 Oct 1903; Instaurare omnia in Christo is Eph 1:10; Zelo zelatus sum is 1 Rs 19:10; Compiègne martyrs died 17 Jul 1794 and were beatified in 1906; Laudem gloriæ is from Eph 1:12; St Germaine's feast is 15 Jun; St Michael's feast is 29 Sep

### Round 2 (gemini, full read)
Verdict: 0 meaning-level, 0 minor. Full read of all 13 poems (p01–p13), book.json, and the translation journal: 0 defects found; all Round 1 footnote markers and translations are accurate and complete.
- Rejected: pt-BR/p13.md [6] — “malgré tout ce qui passe” rendered as “apesar de tudo o que acontece” instead of “apesar de tudo o que passa” — Both senses (“all that passes” and “all that happens”, with “se” omitted for the alexandrine meter) fit the context; the rendering is natural and not a defect.
