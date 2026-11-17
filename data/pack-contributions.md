# Night-Shift Pack Contributions — Session 01 through 10

*Report compiled at 2026-11-17T06:41:00Z by the Westmarch Shift Coordinator*

---

## Summary

| Session | Title | Places Added | Other Content | Status |
|---------|-------|--------------|---------------|--------|
| 01 | Places of Valinor & Beleriand | **58** (−1 Kortirion) | Deepened Avallónë, Lórien Gardens, Tol Eressëa, Himring, Oromet; new region "Númenor, Harad & the East" | ✅ Updated |
| 02 | Places of Númenor & Second Age | **16** | Full deep text, regions, aliases | ✅ Complete |
| 03 | Places of Eriador, Shire & North | **43** | Deepened Stock (+ aliases, deep text) | ✅ Updated |
| 04 | Places of Misty Mountains & Rhovanion | **20** | Full deep text, regions, aliases | ✅ Complete |
| 05 | Places of Rohan, Gondor & Mordor | **29** (+1 Sauron's Road) | Full deep text, regions, aliases | ✅ Complete |
| 06 | Places of Far East, Far South | **13** | Full deep text, regions, aliases | ✅ Complete |
| 07 | Character guide depth | 0 | — | ⬜ Empty stub |
| 08 | Canon duel notes | 0 | **1 canon duel**: frodo-baggins\|gollum (Crack of Doom) | ✅ Active |
| 09 | Roster growth | 0 | — | ⬜ Empty stub |
| 10 | Verification & tooling | 0 | — | ⬜ Empty stub |

**Total places in packs 01–06:** 179 (was 180; Kortirion removed from session-01)

---

## Session Detail

### Session 01 — Valinor & Beleriand (58 places; −1 from last report)
Covers the Blessed Realm, Tol Eressëa, and all First Age Beleriand realms, fortresses, hills, woods, and coasts. Every entry has deep text (ending behind the lamp), region assignment in `placeRegions`, and aliases in `placeAliases`.  
**Source books:** *The Silmarillion* (s).  
**Changes since last report (commit `8b88199` + follow-ups):**
- **Avallónë** — deep text corrected: the Master-stone "abides yet" in Avallónë (Unfinished Tales "The Palantíri"), not "taken back to Valinor".
- **Lórien Gardens** — deep text expanded with Silver Willows, Lake Lórellin, Fountains of Irmo and Estë, Míriel's rest, Melian's dwelling (Silmarillion "Of the Valar").
- **Tol Eressëa** — deep text added: Celeborn the White Tree grew there, thence Nimloth of Númenor; first flowers east of Pelóri (Silmarillion "Of the Return of the Noldor").
- **Himring** — deep text expanded: March of Maedhros, Pass of Aglon, Gelion/Celon rivers, Nirnaeth break, Maedhros's suicide and Silmaril taken into Earth (Silmarillion "Of the Ruin of Beleriand").
- **Oromet** — **moved** from "Valinor & the Blessed Realm" region to new region **"Númenor, Harad & the East"**. Deep text rewritten: Oromet is a hill in Númenor near Andúnië where Tar-Minastir built a high tower; Tar-Palantir climbed it looking westward (Unfinished Tales "Description of Númenor").
- **Kortirion REMOVED** — was in session-01 as a city of Tol Eressëa. **Not found in the published *Silmarillion* corpus** (only in earlier *Book of Lost Tales* manuscripts). Removal is correct for Red Book scope.
- **New region added:** "Númenor, Harad & the East" (includes numenor, umbar, harad, khand, rhun, oromet) — **potential duplicate** of session-02's "Númenor (Westernesse)" region; the merge in `index.ts` uses `Object.assign` for `placeRegions`, so the later pack (session-01) overrides the earlier key — but region keys are distinct, so both sets of places exist under two similar region names.

**Flags requiring review:**
- **Region duplicate:** Session-01's "Númenor, Harad & the East" overlaps conceptually with session-02's "Númenor (Westernesse)". Both region keys exist in `PACK_PLACE_REGIONS`; places from both appear in their respective region lists. Not an error per se, but redundant categorisation.

### Session 02 — Númenor & Second Age (16 places)
All regions, cities, havens, and landmarks of Westernesse, plus the sacred Meneltarma. Full deep text, regions, aliases.  
**Source books:** *The Silmarillion* (s), *Unfinished Tales* (lotr-appendices).  
**No film inventions detected.**

### Session 03 — Eriador, the Shire & North (43 places)
Covers Arnor's realms (Arthedain, Cardolan, Rhudaur), their capitals and fortresses, Angmar, the Shire's villages and farthings, Bree-land, the Grey Havens, Eregion, and northern wilds.  
**Source books:** *The Lord of the Rings* (l), *The Silmarillion* (s), *The Hobbit* (h).  
**Changes since last report (commit `a669bb0`):**
- **Stock** — deep text and aliases expanded: Golden Perch inn, Stock-brook, Puddifoots of Stock, Marish, Stoor-blooded hobbits, Master of Buckland's authority to Rushey, Stock Road to Woody End, Black Riders on the bridge, Pippin's longing for Golden Perch, Battle of Bywater aftermath (LOTR "The Scouring of the Shire", "The Grey Havens").

**Flags requiring review (persistent from last report):**
- **Mount Gram (film error):** Session places it in the Ettenmoors and says "Golfimbul of the Orcs was defeated by Bandobras Took in TA 2747". The books (*The Hobbit* Appendix A, *LOTR* Appendix B) place the **Battle of Greenfields in the Northfarthing of the Shire** (S.R. 1147 = TA 2747); "Mount Gram" and the Ettenmoors location are film inventions. *Corpus: fot.txt line 1100, lotr-appendices.txt line 3233.*
- **Angmar fall date:** Session says Angmar fell in **TA 1975**; Appendix B (*LOTR* Appendix B) records: "In 1974 the power of Angmar arose again... He captured Fornost... 1975 Arvedui... 1975 The Witch-king... fled..." — the realm's fall is **TA 1974** (Witch-king captures Fornost in 1974; his final defeat by the Host of the West is 1975). *Corpus: lotr-appendices.txt line 635.*
- **Mithlond / Grey Havens alias collision:** Session-03 place `mithlond` has alias "Grey Havens"; `world.ts` has base key `grey-havens` with alias "Mithlond". Creates duplicate resolution paths. **Suggested owner: Alias Curator.**

### Session 04 — Misty Mountains, Rhovanion & Wilderland (20 places)
Covers the Mountains of Moria (Caradhras, Celebdil, Fanuidhol), Lothlórien, Fangorn, Mirkwood, the Anduin vales, and the Grey Mountains.  
**Source books:** *The Lord of the Rings* (l), *The Silmarillion* (s), *The Hobbit* (h).  
**Tag risk verified:** Mirrormere, Celebdil, Caradhras, Withered Heath are tagged `s` but **only appear in LOTR/Hobbit/Appendices in the corpus**, not in *The Silmarillion*. *Corpus check: silmarillion.txt has no matches for these terms; all matches in lotr-appendices.txt and fot.txt.* **Suggested owner: Silmarillion Scholar.**

### Session 05 — Rohan, Gondor & Mordor (29 places; +1 since last report)
Covers the Riddermark, the White City's fiefs, Ithilien, Mordor's mountains and plains.  
**New since last report (commit `5105525`):**
- **Sauron's Road** (`saurons-road`) — the road from Barad-dûr's western gate to the Sammath Naur: iron bridge over an abyss, league between smoking chasms, causeway onto Orodruin, girdling road to the Chambers of Fire. Deep text describes its destruction when the Ring was unmade. Source: *Return of the King* "Mount Doom" (l).

**Flag RESOLVED (previously marked film error):**
- **Orthanc garden** — deep text: "The Ents made it a garden". **This IS in the books** (*Return of the King* "The Voice of Saruman"): "All the stone-circle had been thrown down... and the land within was made into a garden filled with orchards and trees". Not a film invention. **Flag removed.**

### Session 06 — Far East, Far South & Outer World (13 places)
Covers Almaren, Cuiviénen, Hildórien, the Orocarni, the Sea of Rhûn, Harad, the Dark Land, and the Walls of the Sun. Full deep text, regions, aliases.  
**Source books:** *The Silmarillion* (s), *The Lord of the Rings* (l).  
**No film inventions detected.**

### Session 07 — Character guide depth
Empty stub containing only `id`, `title`, and `scope`. No `characters`, `dictionary`, or other content added.

### Session 08 — Canon duel notes (NEW content since last report)
**Added (commit `6e34639` by matchup historian):**
- **`frodo-baggins|gollum`** — "At the Crack of Doom Gollum bit Frodo's finger and took the Ring; then he fell into the Fire with it. The arena gives Frodo the edge, but the book records the Ring taken by teeth, not a clean victory." Source: `l` (LOTR Book VI Ch. 3 "Mount Doom").  
**Verified against corpus:** ROTK lines 1734–1742 show Frodo claims the Ring, Gollum bites his finger ("his white fangs gleamed, and then snapped as they bit"), holds the Ring aloft with a finger still in it, then falls into the Fire.

### Session 09 — Roster growth
Empty stub.

### Session 10 — Verification & tooling
Empty stub.

---

## Aggregate Flags for the Council

| Issue | Location | Severity | Suggested Owner |
|-------|----------|----------|-----------------|
| Mount Gram — film invention (Ettenmoors location, "Mount Gram" name) | session-03.ts | High (false canon) | Cartographer / First Age Specialist |
| Angmar fall date — TA 1975 vs TA 1974 | session-03.ts | Medium (date error) | Cartographer / Third Age Specialist |
| Mithlond / Grey Havens alias collision | session-03.ts (alias), index merge | Medium (duplicate key) | Alias Curator |
| Place tags `s` on LOTR-only places (Mirrormere, Celebdil, Caradhras, Withered Heath) | session-04.ts | Low (tag accuracy) | Silmarillion Scholar |
| Region duplicate: "Númenor, Harad & the East" vs "Númenor (Westernesse)" | session-01.ts vs session-02.ts | Low (redundant categorisation) | Cartographer |

---

## Verification

All five checks green as of this report:
```
bun run seed      → 247 warriors seeded
bun run lore      → 110/110 checks pass
bun run test      → all unit tests pass
bun run guide:qa  → all guide checks pass (3 gender reviews noted)
bun run typecheck → clean
```