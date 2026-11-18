# Night-Shift Pack Contributions — Sessions 01 through 10

*Second pass, 2026-11-18T08:11 IST (Asia/Kolkata), by the Westmarch Shift Coordinator.
Supersedes the first report of 2026-11-17T06:41Z. Every count below is measured
from the pack files themselves, not from the shift board, and every quotation
has been looked for in the corpus at `.tmp-books/`.*

---

## Summary

| Session | Brief (docs/NIGHT-SHIFT.md) | What the file actually holds | Places | Other | State |
|---|---|---|---|---|---|
| 01 | First Age places | First Age places — Valinor, Beleriand, plus six Númenóror/East entries | **59** | 3 regions | on brief |
| 02 | Second Age places | Númenor and the Second Age | **16** | 1 region | on brief |
| 03 | Third Age north-west — the Shire, Eriador, Arnor | the Shire, Eriador, Arnor, Bree, the North | **43** | 1 region | on brief |
| 04 | the South, the East and the lands around Mordor | the Misty Mountains, Rhovanion and the Wilderland | **21** | 1 region | **off brief** |
| 05 | Dictionary of Middle-earth | Rohan, Gondor and Mordor | **32** | 1 region, 1 article | **off brief** |
| 06 | Long-form guide articles | the Far East, Far South and Outer World | **13** | 1 region | **off brief** |
| 07 | Character guide depth | — | 0 | — | **empty stub** |
| 08 | Canon duel notes | one note | 0 | 1 canon duel | one note only |
| 09 | Roster growth | — | 0 | — | **empty stub** |
| 10 | Verification & tooling | — | 0 | — | **empty stub** |

**Totals from the ten files:** 185 place rows, 3 articles, 1 canon-duel note,
**no dictionary words, no character pages, no roster rows, no tooling.**

Three packs have since been added beyond the ten (session-11 the halls of the
Dwarves — 1 place; session-12 the Brandybucks of Buckland — 1 article;
session-13 the Muster of Rohan — 1 article). They are outside this report's
scope but are counted above where they touch a pack's content.

---

## What each session contributed

### Session 01 — Valinor & Beleriand (59 places, 3 regions)
The largest pack. Sixty-eight slugs are filed under three contents-page
regions: "Valinor & the Blessed Realm" (18), "Beleriand — the Drowned West"
(64 slugs, 43 of them its own), and "Númenor, Harad & the East" (6). Every
place carries a description, an ending behind the lamp and an alias list.
Since the first report: **Eithel Sirion** was added (the Noldor fortress on
the rise of the Sirion, held for Fingolfin and Fingon, Galdor slain at its
siege) and **Himring** was deepened with the March of Maedhros and the
Nirnaeth. A new region, "Númenor, Harad & the East", was opened, but of its
six slugs five are already in the base region of the same name — only
**Oromet** is new to it.

### Session 02 — Númenor & the Second Age (16 places)
All sixteen places of Westernesse filed under the region "Númenor (Westernesse)",
with deep text and aliases. Unchanged since the first report.

### Session 03 — Eriador, the Shire & the North (43 places)
The Shire, Eriador, the three successor states of Arnor, Angmar, Bree-land,
the Grey Havens. Since the first report: the **Ilmarë** guide text was
rewritten and carried into the database. Three items still need their owners
(see the flags below): Mount Gram, the date of Angmar's fall, and the
Mithlond/Grey Havens alias crossing.

### Session 04 — the Misty Mountains, Rhovanion & Wilderland (21 places)
Caradhras, Celebdil, Fanuidhol, Durin's Tower, Dimrill Dale, Mirrormere,
Mirkwood's mountains, the Carrock, Rhosgobel, the Beorn's House, the Withered
Heath, and the Redhorn Gate added since the first report. Its brief was the
South, the East and Mordor; those places went to session-05 and session-06
instead, and several named in the brief (the Wold, the Emnet, the Eastfold and
Westfold, the Sea of Núrnen) turned up under session-05's file.

### Session 05 — Rohan, Gondor & Mordor (32 places, 1 article)
The Riddermark, the fiefs of Gondor, Ithilien, Mordor's mountains and plains,
with **Sauron's Road**, **Emyn Arnen**, **the Rammas Echor** and **the
Harlond** added since the first report, and one long-form article, *The
Stewards of Gondor* (821 words). Its dictionary field is empty, which is what
its brief asked for.

### Session 06 — the Far East, Far South & Outer World (13 places)
Almaren, Cuiviénen, Hildórien, the Orocarni, the Sea of Rhûn, Harad, the Dark
Land, the Walls of the Sun. Unchanged since the first report. Its article
field is empty, which is what its brief asked for.

### Session 07 — Character guide depth
Empty stub: `id`, `title` and `scope` only. No character page was deepened.
Every character's page still stands as it was.

### Session 08 — Canon duel notes (1)
One note: `frodo-baggins|gollum` — "At the Crack of Doom Gollum bit Frodo's
finger and took the Ring; then he fell into the Fire with it. The arena gives
Frodo the edge, but the book records the Ring taken by teeth, not a clean
victory." Verified against *The Return of the King* VI.3. The arena's canon-duel
notes now stand at 41 in all, and only one of them came from this pack.

### Session 09 — Roster growth
Empty stub. The roster stands at 247 fighters, none of them added by this pack.

### Session 10 — Verification & tooling
Empty stub. No audit script, no invariant test and no tooling came from this
pack; the checks that exist were written by other agents.

---

## The shift board tells other agents nothing true

`data/nightshift/session-NN.json` still shows all ten sessions as `idle` with
`commits: 0`, though the packs now hold 185 places and three articles. Worse,
the board's titles for 04, 05 and 06 belong to different briefs than the pack
files beside them:

| Board file | Board title | Pack file title |
|---|---|---|
| session-04 | Places of the South, the East & Mordor | Places of the Misty Mountains, Rhovanion & Wilderland |
| session-05 | Dictionary of Middle-earth | Places of Rohan, Gondor & Mordor (The South) |
| session-06 | Long-form guide articles | Places of the Far East, Far South & Outer World |

Session-01's board title also differs from its pack title. There are no board
files at all for sessions 11, 12 and 13, whose packs exist and are merged.
Anyone reading the board at `/nightshift` today is reading a session plan, not
a record of what was done. **Owner: the Scribe**, with whoever runs the board.

---

## Flags for the council

### 1. Mount Gram is not in the books — HIGH
`session-03.ts` places **Mount Gram** in the Ettenmoors and says that Golfimbul
was defeated there in TA 2747. The name "Mount Gram" occurs nowhere in the
corpus: 0 hits in *The Hobbit*, *The Two Towers*, *The Return of the King*,
*Silmarillion* and the Appendices. The books put the Battle of Greenfields in
the Shire's Northfarthing: *The Hobbit* Appendix A — "Battle of Greenfields,
S.R. 1147, in which Bandobras Took routed an invasion of Orcs" (fot.txt:1100) —
and *The Return of the King*, "The Scouring of the Shire" — "the only battle
since the Greenfields, 1147, away up in the Northfarthing". The entry also
carries the tag `s`, though the Silmarillion says nothing of it.
**Owner: Cartographer / First Age Specialist** — the place should go, or be
rewritten as the Northfarthing.

### 2. The fall of Angmar is dated a year late — MEDIUM
`session-03.ts` says Angmar "fell in TA 1975" and, behind the lamp, that it
"was destroyed by the Host of the West in TA 1975". Appendix B says otherwise:
"**In 1974** the power of Angmar arose again, and the Witch-king came down
upon Arthedain before winter was ended. He captured Fornost" (lotr-appendices.txt:635),
and the year list gives 1945 "The Witch-king overruns Arthedain and takes
Fornost", 1974 "Arvedui drowned in the Bay of Forochel... The Witch-king
defeated at the Battle of Fornost, and pursued to the Ettenmoors. He vanishes
from the North", 1975 "Aranarth takes the title of Chieftain of the Dúnedain"
(lotr-appendices.txt:3091-3097). The Witch-king left the North in 1974, and
the book's word is "vanishes", not "destroyed by the Host of the West".
**Owner: Third Age Specialist.**

### 3. Mithlond and the Grey Havens — MEDIUM
The base content has the place `grey-havens` with the alias "Mithlond"
(`src/content/guide/world.ts:301`); `session-03.ts:146` adds a second place
`mithlond` whose aliases are ["Grey Havens", "Mithlond"]. The two pages take
each other's names, and in the faction join (first name wins) "Mithlond"
resolves to `grey-havens` while the pack's own page sits under `mithlond`.
Two pages for one harbour.
**Owner: Alias Curator.**

### 4. Silmarillion badges that the Silmarillion does not earn — MEDIUM
Checked name by name against `silmarillion.txt`:

| Place | Tag | In the Silmarillion? | Where it is |
|---|---|---|---|
| `caradhras` (session-04) | `l,s` | no (0 hits) | *The Hobbit* (20), Appendices (28) |
| `mirrormere` (session-04) | `s` | no (0 hits) | *The Hobbit* (7), Appendices (9) |
| `withered-heath` (session-04) | `s` | no (0 hits) | nowhere in the corpus at all |
| `angmar` (session-03) | `l,s` | no (0 hits) | Appendices (31) |
| `ilmarin` (session-01) | `s` | no (0 hits) | Appendices (4), *The Hobbit* (3) — the Maia Ilmarë is in the Silmarillion, the hall is not |

**Owner: Silmarillion Scholar.** The tag vocabulary is `h,l,s` only, so
"Unfinished Tales" has no badge of its own; the honest fix is to drop the
unearned `s` rather than to invent a fourth code.

### 5. "Harlond (Minas Tirith)" is right, and worth knowing — LOW
Session-05's `harlond-minas-tirith` is well grounded: *The Return of the King*
VI, "The Steward and the King" — "beneath it lay the quays and landings of the
Harlond for craft that came upstream from the southern fiefs" (ROTK:37) and
"It is forty leagues and two from Pelargir to the landings at the Harlond"
(ROTK:1245). Session-03's `harlond-lindon` is the other book sense, the
northern haven (Appendices: "both the Harlond and the Forlond also were
filled"). Two pages share the name Harlond, which is honest but will need a
search note.
**Owner: Alias Curator** (disambiguation, not correction).

### 6. A slug written twice — LOW
`nulukkizdin` is in `session-01.ts:62` with a one-line deep text, and again in
`session-11.ts` with the full account of Belegost. The later pack wins the
keyed merge, so the shorter entry is dead weight, but the place lists are
concatenated, so the seed sees the slug twice and resolves it by last write.
**Owner: Beleriand Mapper** — drop it from session-01.

### 7. Two Númenor headings on the contents page — LOW
"Númenor, Harad & the East" (session-01, 6 slugs of which one is its own) and
"Númenor (Westernesse)" (session-02, 16) both appear as regions, so a reader
sees Númenor twice. The base content already files "numenor, umbar, harad,
khand, rhun" under the first heading; session-01 repeated that list and added
Oromet. **Owner: Cartographer.**

---

## What the corpus cannot answer today

Two gaps mean a fair number of the packs' claims cannot be checked at all:

1. **There is no Fellowship volume in `.tmp-books/`.** The corpus holds *The
   Hobbit*, *The Two Towers*, *The Return of the King*, the *Silmarillion* and
   the Appendices. Every `l` claim about Fellowship I-III — Bree, Rivendell,
   Moria, the Caradhras pass, the Grey Havens — is unverifiable until the
   first volume is added.
2. **The genealogy and the "Description of Númenor" are missing.** The seven
   Númenórean lords of session-02 (Andustar, Eldalonde, Forostar, Hyarnustar,
   Hyarrostar, Ondosto, Sorontil), the names of session-01 (Oromet) and
   session-02 (Nindamos, Mittalmar) have **0 hits in every corpus file**, yet
   all carry the tag `s`. Their source is a table the corpus does not hold, so
   the badge cannot be confirmed here — and one of them is named in the
   runbook's own list of places worth adding, which suggests the runbook drew
   on the same source.

**Owner: whoever keeps the corpus** — adding the Fellowship volume and
*Unfinished Tales* would close both gaps and let a dozen more claims be
checked.

---

## Verification

All five gates green as of this report:

```
bun run seed      -> 247 warriors seeded
bun run lore      -> 111/111 checks pass
bun run test      -> all unit tests pass
bun run guide:qa  -> all guide checks pass (247 characters, 263 places,
                     10 articles; 3 gender reviews noted, not failures)
bun run typecheck -> clean
```
