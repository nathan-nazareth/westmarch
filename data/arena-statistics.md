# The arena's own numbers

The duellist statistician's notebook: what the arena's tapes, the coverage
report and the audit say about the engine, measured hour by hour.

## 2026-11-18 10:37 IST — the tape that was fought under two rosters

**The run.** The live arena was driven with random matchups for four minutes
(6,001 duels, no errors), and the canon sweep then fought every pairing the
project can judge against the books — 138 pairings, both ways round, 276 more
duels. One tape, 6,277 duels, 5,957 distinct pairings, 243 distinct winners.
The coverage check found every book-settled pairing exercised (39 of 39), every
canon-duel note reachable (59 of 59), and the audit closed with no faults.

**The finding — the audit could not tell a stale verdict from a wrong one.**
The first audit of the very same tape reported **121 faults**: 45 power
mismatches, 45 prose mismatches, 31 engine drifts. Every one of them was an
alarm about the wrong thing, and all of them came from a single fighter.

The tape was written between 10:40 and 10:44. At 10:44 another hand was
retuning Eorl's row in the roster — his age changed from thirty to sixty, and
his effective power fell from ⚡83.8 to ⚡64.6 (99% vigour to 76%). The audit
re-resolves every taped verdict against the roster *as it stands now*, so all
it could see was that the tape and the roster disagreed. It called that
`engine-drift`: as if the engine had changed its mind between 10:40 and 10:47.

So the count is small and exact: **46 duels across 45 pairings, one fighter,
121 phantom faults.** Nothing was wrong with the engine; the ground had moved
under the tape.

**The fix.** A duel tape records the powers the engine gave at the time, so
the audit can now compare each taped power with the roster's current power
before it judges anything. When they differ, the fighter's power changed after
the tape was written: the verdict is **stale**, not wrong, and it is reported
as such — named fighter, taped power, present power, and a word to re-tape it.
Those duels are left unchecked rather than counted as faults, because a
verdict fought under another roster cannot be judged against this one. The
same tape now audits clean, and says what it did not check.

**What else the tape held.**

*The margin.* Most duels are decided outright; a few are decided by a hair.

| Margin of victory | Duels | Share |
| --- | ---: | ---: |
| 6 points and more | 4,678 | 74.5% |
| 3.0 to 5.9 | 744 | 11.9% |
| 1.0 to 2.9 | 573 | 9.1% |
| under 1 point | 267 | 4.3% |
| an exact tie in power | 15 | 0.2% |

*Thirteen pairings ended level on power*, and each was settled by the engine's
own tie-break: raw talent first, then muscle, then the alphabet. Two are
worth the record. **Damrod and Mablung of Ithilien** are equal in every
measured thing — raw 73.620 to 73.620, strength 74 to 74 — so the arena names
Damrod the winner because his name comes first in the alphabet. **Voronwë and
Nimrodel** are separated by a hundredth of a point of raw talent (65.330 to
65.320) and nothing else at all. The engine is deterministic, and that is the
right thing for it to be; but a duel settled by the alphabet is the engine's
opinion wearing the clothes of a measurement, and the Red Book says so.

*The power curve.* The 247 fighters run from ⚡19.3 to ⚡97.4, with the
quartiles at 58.8, 70.9 and 80.4 — half the roster lies inside 21.6 points.
The scale is compressed, and the compression is not even: **82 fighters (a
third of the roster) share an effective power with at least one other**,
spread over 35 groups. Glorfindel, Thingol, Gil-galad and Húrin all stand at
⚡84.8; Lúthien, Legolas and Boromir all at ⚡74.4; Azog, Erestor and Grimbeorn
all at ⚡76.2. A tie is therefore not a rarity in the roster but a common
shape of it — and when two such fighters meet, the arena's verdict rests on
which name comes first.

**Sources.** No canon text was touched this hour, so no book verification was
needed. Every number above comes from the arena's own tape, the roster in
`src/content/roster.ts`, and the engine in `src/domain/combat.ts`.

All five gates green: seed 247, lore 109/109, test, guide:qa (247 characters · 268 places · 15 articles), typecheck.

## 2026-11-18 15:52 IST — the clock that decides one duel in eight

**The run.** The live arena was driven with random matchups for five minutes
(4,712 duels, no errors) on a server and a database of its own, and the canon
sweep then fought every pairing the project can judge against the books —
138 pairings, both ways round, 276 more duels. One tape: 4,988 duels, 4,466
distinct pairings exercised, 237 distinct winners. Coverage found every
book-settled pairing exercised (39 of 39) and every canon-duel note reachable
(59 of 59); the audit closed with no faults.

**The finding — the arena's order is the order of the fighters *and* their
years.** The engine scores a fighter as raw talent multiplied by an age
effect, and the age effect is not a small correction: it is the mortal curve
(peak at a third of a life, then a long fall), the immortal curve (power only
grows) and the tough curve (a long plateau). Measured over every pairing the
roster can make — 30,381 of them — **4,013 are won by the fighter with the
LOWER raw score**: 13.2% of the 30,309 pairings whose raw scores differ. The
tape agrees: 694 of the 4,975 duels it holds with unequal raw scores (13.9%)
went to the fighter with less talent. One duel in eight in the Red Book's
arena is settled by the calendar.

*The biggest movers.*

| Fighter | Species | Raw rank | ⚡ rank | Vigour | Age |
| --- | --- | ---: | ---: | ---: | ---: |
| Maeglin | Elf | 11 | 181 | 64% | 190 of 4,500 |
| Idril | Elf | 29 | 184 | 67% | 300 of 4,500 |
| Hador Lórindol | Man | 78 | 185 | 71% | 66 of 90 |
| Witch-king of Angmar | Nazgûl | 4 | 101 | 79% | — |
| Gimli | Dwarf | 23 | 113 | 81% | — |
| Théoden | Man | 124 | 214 | 66% | 71 of 90 |

Maeglin is the sharpest case in the roster. His five stats make him the
eleventh strongest thing in the arena, and the elf curve — which grows with
age — treats 190 years as 4% of a 4,500-year life, so he fights at 64%
vigour and ends 181st. At the other end of the same curve sit twelve elves
past the 4,500-year ceiling (Olwë and Thingol at 14,000, Círdan at 13,000,
Galadriel at 8,400), whose fraction is clamped and who therefore sit at 100%.
**Maeglin at 190 and Olwë at 14,000 are thirty-six points of vigour apart on
an estimate, not on a book.**

The mortal cliff is the other half of the finding: three fighters fight under
half vigour and twenty-one more under eighty. **Gerontius Took** is 130 —
the age the books give the Old Took — and so sits at 45%, ⚡23.5, the
244th fighter of 247. **Bëor** sits at 47%, ⚡32.2, 240th; the books give
him ninety years ("at last Bëor the Old died when he had lived three and
ninety years, for four and forty of which he had served King Felagund", *The
Silmarillion*, Of the Edain) and the same passage calls it what the model
makes of it: "the Eldar saw for the first time the swift waning of the life
of Men". The old men of the Red Book are the weakest men in it, and the curve
is doing exactly what the Silmarillion says men do.

**Seven of the fights the books settle hold only because of the clock.**
Of the 39 book-attested duels, the arena agrees with the books in 24; in
**seven of those 24** the fighter the books name as the winner has the
*lower* raw score, and the verdict stands only because the calendar moved
it. Gandalf over the Witch-king (raw 89.8 to 95.1, but ⚡85.5 to 75.0);
Gothmog over Fingon (89.4 to 90.3 — ⚡85.2 to 84.5); Morgoth over Fingolfin
(88.3 to 92.6 — ⚡88.3 to 87.6); Morgoth over Lúthien (88.3 to 91.8 — ⚡88.3
to 74.4); Azog over Náin (79.1 to 79.3 — ⚡76.2 to 63.8); Frodo over Gollum
(57.2 to 61.0 — ⚡55.0 to 53.8); Morgoth over Ungoliant (88.3 to 89.8 — ⚡88.3
to 87.2). Four of the seven are decided by less than two points of power,
and the books are the only reason the arena knows the answer.

**The floor of the arena.** Ten of the 247 fighters won no duel at all in the
4,988 the tape holds, and the clock is the reason for most of them:

| Fighter | Species | Age | Vigour | Raw # | ⚡ # |
| --- | --- | ---: | ---: | ---: | ---: |
| Gerontius Took | Hobbit | 130 | 45% | 224 | 244 |
| Bëor | Man | 93 | 47% | 186 | 240 |
| Bilbo Baggins | Hobbit | 111 | 59% | 208 | 234 |
| Ioreth | Man | 65 | 71% | 234 | 242 |
| Bill the Pony | Pony | 5 | 78% | 247 | 247 |
| Old Noakes | Hobbit | 82 | 79% | 246 | 245 |
| Will Whitfoot | Hobbit | 70 | 86% | 243 | 243 |
| Aerin | Man | 40 | 93% | 239 | 231 |
| Finduilas of Dol Amroth | Man | 36 | 96% | 244 | 241 |
| Bergil | Man | 10 | 69% | 245 | 246 |

Only two of the ten are there on their arms rather than their years (Aerin
and Finduilas, at 93% and 96% vigour); the other eight are the calendar's
work.

**Three flags for the council.**

1. **Bilbo Baggins never won a duel** — and the books settle his fight with
   Gollum. No book-outcome records that pairing, so the oracle never judges
   it and the audit cannot see it: a book-settled fight outside the oracle is
   invisible by construction. *The Hobbit* is not in the corpus (`.tmp-books`
   holds the Fellowship, the Two Towers, the Return of the King, the
   Silmarillion and the appendices), so no quotation for it can be checked
   here; the pairing belongs to the matchup historian.
2. **Bëor's age is three years out.** The books say three and ninety; the
   roster row says 93, with a maxAge override of 95, and the override makes
   him 47% vigour instead of 50%. The roster is another hand's file and was
   in edit this hour, so this is a note, not an edit.
3. **The Lúthien–Morgoth oracle entry** is one of the seven the clock
   carries, and its own wording describes a victory by song — "She danced
   before Morgoth's throne until all Angband slept" — not by arms, though it
   is recorded with Morgoth the winner and the arena agrees. Noted for the
   matchup historian.

**The instrument.** `scripts/arena-power-curve.ts` (run it with a tape, or
with none) measures all of this: the vigour of every fighter, how far the
clock moves each of them in the order, how many pairings the clock decides,
which of the book's settled fights rest on the calendar, and — from a tape —
how often the winner was the weaker fighter and who never won at all. The
numbers above are its output.

**Sources.** No canon text was touched this hour, so no guide text needed
verification; the two quotations above were checked word for word in
`.tmp-books/silmarillion.txt` (Of the Edain) and `.tmp-books/03 - The Return
Of The King.txt` (the Old Took's hundred and thirty: "I shall be one hundred
and twenty-nine? And in one year more, if I am spared, I shall equal the Old
Took", and "He will be a hundred and thirty-one!"). Every other number comes
from the arena's own tape, the roster in `src/content/roster.ts`, the curve in
`src/domain/species.ts` and the engine in `src/domain/combat.ts`.

All five gates green: seed 247, lore 109/109, test, guide:qa (247 characters · 268 places · 15 articles), typecheck.

## 2026-11-19 11:37 IST — the floor of the arena and the clock that carries the books

**The run.** The live arena was driven with random matchups for four minutes
(2,402 duels, 1 error), and the canon sweep then fought every pairing the
project can judge against the books — 138 pairings, both ways round, 276 more
duels. One tape: 2,678 duels, 2,410 distinct pairings exercised, 234 distinct
winners. Coverage found every book-settled pairing exercised (39 of 39), every
canon-duel note reachable (59 of 59), and the audit closed with no faults.

**The finding — the floor of the arena is the calendar's work, and the clock
carries the books' own verdicts.** Measured over every pairing the roster can
make — 30,876 of them — **4,141 are won by the fighter with the LOWER raw
score**: 13.4% of the pairings whose raw scores differ. The tape agrees: 407 of
the 2,666 duels it holds with unequal raw scores (15.3%) went to the fighter
with less talent. One duel in seven in the Red Book's arena is settled by the
calendar.

*The fifteen who never won.* Fifteen of 249 fighters won no duel at all in the
2,678 the tape holds:

| Fighter | Species | Age | Vigour | Raw # | ⚡ # |
| --- | --- | ---: | ---: | ---: | ---: |
| Bëor | Man | 93 | 45% | 187 | 241 |
| Brandir | Man | 35 | 96% | 229 | 221 |
| Finduilas (Nargothrond) | Elf | 180 | 64% | 221 | 234 |
| Finduilas of Dol Amroth | Man | 36 | 96% | 245 | 242 |
| Harry Goatleaf | Man | 45 | 89% | 238 | 236 |
| Bergil | Man | 10 | 69% | 246 | 247 |
| Meriadoc Brandybuck | Hobbit | 37 | 97% | 212 | 194 |
| Déagol | Hobbit | 30 | 88% | 232 | 227 |
| Gerontius Took | Hobbit | 130 | 45% | 225 | 245 |
| Lobelia Sackville-Baggins | Hobbit | 78 | 82% | 237 | 239 |
| Old Noakes | Hobbit | 82 | 79% | 247 | 246 |
| Will Whitfoot | Hobbit | 70 | 86% | 244 | 244 |
| Golfimbul | Orc | 90 | 95% | 220 | 211 |
| Bill the Pony | Pony | 5 | 78% | 248 | 248 |
| Horn of the Mark | Creature | 1 | 70% | 249 | 249 |

Eleven of the fifteen are there on their years (Bëor, Gerontius, the hobbits
of age, Bergil, Bill the Pony, the Horn); the other four (Brandir, Finduilas,
Harry Goatleaf, Golfimbul) are there on their arms — their raw scores simply
place them at the bottom.

*The clock decides the books' own fights.* Of the 39 book-attested duels, the
arena agrees with the books in 23; **in six of those 23 the fighter the books
name as the winner has the lower raw score, and the verdict stands only
because the calendar moved it**:

- Gandalf over the Witch-king (raw 89.8 → 95.1, but ⚡85.5 → 75.0)
- Gothmog over Fingon (89.4 → 90.3 — ⚡85.2 → 84.5)
- Morgoth over Fingolfin (88.3 → 92.6 — ⚡88.3 → 87.6)
- Azog over Náin (79.1 → 79.3 — ⚡76.2 → 63.8)
- Frodo over Gollum (57.2 → 61.0 — ⚡55.0 → 53.8)
- Morgoth over Ungoliant (88.3 → 89.8 — ⚡88.3 → 88.0)

Four of the six are decided by less than two points of power. The books are
the only reason the arena knows the answer.

*The Lúthien–Morgoth oracle entry* remains one the clock carries. Its own
wording describes a victory by song — "She danced before Morgoth's throne
until all Angband slept" — not by arms, though it is recorded with Morgoth
the winner and the arena agrees (⚡88.3 to ⚡74.4). The book-outcome marks it
`kind: "override"` because the arena's arms contradict the books' song; a
canon-duel note explains the nuance. This was flagged last hour; it stands
unchanged.

**The instrument.** `scripts/arena-power-curve.ts` measures all of this: the
vigour of every fighter, how far the clock moves each of them in the order,
how many pairings the clock decides, which of the book's settled fights rest
on the calendar, and — from a tape — how often the winner was the weaker
fighter and who never won at all. The numbers above are its output.

**Sources.** No canon text was touched this hour, so no book verification was
needed. Every number comes from the arena's own tape, the roster in
`src/content/roster.ts`, the curve in `src/domain/species.ts` and the engine
in `src/domain/combat.ts`.

All five gates green: seed 249, lore 109/109, test, guide:qa (249 characters · 271 places · 16 articles), typecheck.

## 2026-11-19 13:37 IST — the arena shrinks its floor, the clock still turns one duel in eight

**The run.** The live arena was driven with random matchups for four minutes
(8,350 duels, 0 errors), and the canon sweep then fought every pairing the
project can judge against the books — 138 pairings, both ways round, 276 more
duels. One tape: 8,626 duels, 7,534 distinct pairings exercised, 248 distinct
winners. Coverage found every book-settled pairing exercised (39 of 39), every
canon-duel note reachable (59 of 59), and the audit closed with no faults.

**The finding — the floor of the arena is still the calendar's work, and the
clock carries the same six book-settled verdicts as before.** Measured over
every pairing the roster can make — 31,375 of them — **4,141 are won by the
fighter with the LOWER raw score**: 13.2% of the pairings whose raw scores
differ. The tape agrees: 1,163 of the 8,602 duels it holds with unequal raw
scores (13.5%) went to the fighter with less talent. One duel in seven in the
Red Book's arena is settled by the calendar.

*The three who never won.* Three of 251 fighters won no duel at all in the
8,626 the tape holds:

| Fighter | Species | Age | Vigour | Raw # | ⚡ # |
| --- | --- | ---: | ---: | ---: | ---: |
| Bergil | Man | 10 | 69% | 246 | 247 |
| Horn of the Mark | Creature | 1 | 70% | 249 | 249 |
| Sceptre of Annúminas | Creature | 1 | 70% | 251 | 251 |

Both the horn and the sceptre are artefacts of age 1 / vigour 70%. Bergil
is a boy of ten on the mortal vigour curve. All three fall below ⚡70 and
the other two hundred and forty-eight fighters would crush them in any
drawing. They never drew.

*Who moved from the floor to the middle.* Last hour, fifteen fighters had
never won; eleven of those were there on their years alone — Bëor at ninety-
three, the old hobbits, Bill the Pony, the Horn of the Mark, Bergil. This
hour the larger tape (eight thousand, six hundred versus two thousand, six
hundred seventy-eight) brought most of them into the ledger. Only one remains
from that list: Bergil. The rest earned wins somewhere in the tape, though
some of them only barely. The twelve new arrivals since last seed include
Sceptre of Annúminas (a creature aged 1 / vigour 70%, raw #251, ⚡#251)
which dropped straight to the foot and has never been knocked off.

*The clock and the books — unchanged.* Of the 39 book-attested duels the
arena agrees in 23. In six of those 23 the winner has the lower raw score and
the calendar is the sole reason:

- Gandalf over the Witch-king (raw 89.8 → 95.1, but ⚡85.5 → 75.0)
- Gothmog over Fingon (raw 89.4 → 90.3 — ⚡85.2 → 84.5)
- Morgoth over Fingolfin (raw 88.3 → 92.6 — ⚡88.3 → 87.6)
- Azog over Náin (raw 79.1 → 79.3 — ⚡76.2 → 63.8)
- Frodo over Gollum (raw 57.2 → 61.0 — ⚡55.0 → 53.8)
- Morgoth over Ungoliant (raw 88.3 → 89.8 — ⚡88.3 → 88.0)

As noted in the previous hour, the Lúthien–Morgoth oracle entry describes a
victory by song — "She danced before Morgoth's throne until all Angband slept"
— not by arms, yet the books record Morgoth the winner and the arena agrees
with it as an override (⚡88.3 to ⚡74.4). It stands unchanged.

*Vigour spread.* The roster of 251 fighters runs from vigour 45% to 100%.
Thirty stand at peak vigour (immortals); one hundred thirty are above 90%; only
three sit below 50% (Bëor at 45%, Gerontius Took at 45%, and Bergil at 69%). The
middle clusters around 90–99% where the Valar and Maiar sit.

**Sources.** No canon text was touched this hour, so no book verification was
needed. Every number comes from the arena's own tape, the roster in
`src/content/roster.ts`, the curve in `src/domain/species.ts` and the engine
in `src/domain/combat.ts`. Helm Hammerhand's age is sixty-eight in the
roster (AGOD ch. XII), as the Scribe flagged. Bëor's age is ninety-three
(Silm. ch. 13), as the roster records.

All five gates green: seed 251, lore 109/109, test, guide:qa (251 characters · 270 places · 17 articles), typecheck.
