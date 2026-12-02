# Batches 59–61: devotions

Cards for the devotions people pray most, chosen with the owner on 2 December 2026. Three devotions have one card each (the Stations of the Cross, the Chaplet of the Seven Sorrows, the Holy Hour). Four have seven cards each, given one after another as the devotion is kept (the Rosary, the Angelus, the Morning Offering, Mental Prayer). Considered and left out: the Consecration to Jesus through Mary, the Precious Blood and the Infant of Prague.

## How they are won

A devotion that is not a program names its cards, in order, in `holyCard` on its form group's primary manifest (`content/practices/rosary/manifest.json` and the rest). Keeping it on 20 of 30 scheduled days in the plan gives the next card (the lineage door, `lineageRule` in `packages/holy-cards`). Every form of the group counts toward the primary (`lineageOccurrences` in `apps/app/src/features/saints/acts.ts`). After the last card, the lineage starts over.

## Not repeating the set

- `our_lady_rosary` already shows Our Lady giving the Rosary to St. Dominic, so no Rosary card does. The seven show the Rosary as it is prayed: at home, by pilgrims, at sea, in a cloister, at a deathbed, as a child learns it, and the beads themselves (in the frame of the object cards).
- `our_lady_sorrows` already shows the heart pierced by seven swords. The chaplet card shows someone praying it before a Dolorosa statue in the Spanish and Portuguese manner (black mantle, handkerchief, crown of stars) with no swords, and the chaplet's seven groups of beads with their seven medals.
- `annunciation` is the Angelus's mystery, so the Angelus cards show the bell and the people who stop for it: in the field, at home, at evening, in a town, in the tower; and the Regina Caeli, which replaces the Angelus in Eastertide, said standing.
- The Morning Offering and Mental Prayer cards show unnamed faithful of different states of life, each with their own face written into the prompt, so that none borrows a saint's.

## Excerpts

Every excerpt is a line of the devotion's own text in the corpus, in both languages: the Hail Mary, the Hail Holy Queen and the Fatima prayer for the Rosary; the Angelus's versicles, its collect and the Regina Caeli; the classic morning offering ("O my God, I adore You…"), the Apostleship of Prayer's offering and the Sacred Heart aspiration; St. Alphonsus's method of mental prayer (`content/practices/mental-prayer`), including his quotation of St. Francis de Sales on the bees. `excerptSource` on each card says where, and what was trimmed.

## Initials

The letter is the key word of the card's name (F for the Family Rosary, S for the Rosary at Sea) or, for two Angelus cards, of its caption (A for "The Angel of the Lord", B for "Behold the handmaid"). The Morning Offering cards share O.
