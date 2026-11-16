# Night-Shift Pack Contributions — Session 01 through 10

*Report compiled at 2026-11-16T11:41:00Z by the Westmarch Shift Coordinator*

---

## Summary

| Session | Title | Places Added | Other Content | Status |
|---------|-------|--------------|---------------|--------|
| 01 | Places of Valinor & Beleriand | **59** | Full deep text, regions, aliases | ✅ Complete |
| 02 | Places of Númenor & Second Age | **16** | Full deep text, regions, aliases | ✅ Complete |
| 03 | Places of Eriador, Shire & North | **43** | Full deep text, regions, aliases | ✅ Complete |
| 04 | Places of Misty Mountains & Rhovanion | **20** | Full deep text, regions, aliases | ✅ Complete |
| 05 | Places of Rohan, Gondor & Mordor | **29** (+1 new) | Full deep text, regions, aliases | ✅ Complete |
| 06 | Places of Far East, Far South | **13** | Full deep text, regions, aliases | ✅ Complete |
| 07 | Character guide depth | 0 | — | ⬜ Empty stub |
| 08 | Canon duel notes | 0 | — | ⬜ Empty stub |
| 09 | Roster growth | 0 | — | ⬜ Empty stub |
| 10 | Verification & tooling | 0 | — | ⬜ Empty stub |

**Total places in packs 01–06:** 180 (was 179)

---

## Session Detail

### Session 01 — Valinor & Beleriand (59 places)
Covers the Blessed Realm, Tol Eressëa, and all First Age Beleriand realms, fortresses, hills, woods, and coasts. Every entry has deep text (ending behind the lamp), region assignment in `placeRegions`, and aliases in `placeAliases`.  
**Source books:** *The Silmarillion* (s).  
**No film inventions detected.**

### Session 02 — Númenor & Second Age (16 places)
All regions, cities, havens, and landmarks of Westernesse, plus the sacred Meneltarma. Full deep text, regions, aliases.  
**Source books:** *The Silmarillion* (s).  
**No film inventions detected.**

### Session 03 — Eriador, the Shire & North (43 places)
Covers Arnor's realms (Arthedain, Cardolan, Rhudaur), their capitals and fortresses, Angmar, the Shire's villages and farthings, Bree-land, the Grey Havens, Eregion, and northern wilds.  
**Source books:** *The Lord of the Rings* (l), *The Silmarillion* (s), *The Hobbit* (h).  
**Flags requiring review:**
- **Mount Gram (film error):** Session places it in the Ettenmoors and says Golfimbul was defeated there in TA 2747. The books (*The Hobbit*, *LOTR* Appendix) place the Battle of Greenfields in the Northfarthing of the Shire (S.R. 1147 = TA 2747); "Mount Gram" and the Ettenmoors location are film inventions.
- **Angmar date:** Session says Angmar fell in TA 1975; the books and recent house correction (commit `dfe83fe`) settle it at TA 1974.
- **Mithlond alias collision:** `mithlond` has alias "Grey Havens", but `grey-havens` is also a base place key in `placeRegions` — creates duplicate resolution paths.

### Session 04 — Misty Mountains, Rhovanion & Wilderland (20 places)
Covers the Mountains of Moria (Caradhras, Celebdil, Fanuidhol), Lothlórien, Fangorn, Mirkwood, the Anduin vales, and the Grey Mountains.  
**Source books:** *The Lord of the Rings* (l), *The Silmarillion* (s), *The Hobbit* (h).  
**Tag risk:** Mirrormere, Celebdil, Caradhras, Withered Heath are tagged `s` but only appear in LOTR/Hobbit in the corpus.

### Session 05 — Rohan, Gondor & Mordor (29 places; +1 since last report)
Covers the Riddermark, the White City's fiefs, Ithilien, Mordor's mountains and plains.  
**New since last report (commit `5105525`):**
- **Sauron's Road** (`saurons-road`) — the road from Barad-dûr's western gate to the Sammath Naur: iron bridge over an abyss, league between smoking chasms, causeway onto Orodruin, girdling road to the Chambers of Fire. Deep text describes its destruction when the Ring was unmade. Source: *Return of the King* "Mount Doom" (l).  
**Flags requiring review:**
- **Orthanc garden (film error):** Deep text says "the Ents made it a garden" — a Peter Jackson film invention. The books (*Return of the King* "The Voice of Saruman") describe the Ents destroying Isengard's walls, flooding the ring-wall, and tearing down the gates; no garden is mentioned.

### Session 06 — Far East, Far South & Outer World (13 places)
Covers Almaren, Cuiviénen, Hildórien, the Orocarni, the Sea of Rhûn, Harad, the Dark Land, and the Walls of the Sun. Full deep text, regions, aliases.  
**Source books:** *The Silmarillion* (s), *The Lord of the Rings* (l).  
**No film inventions detected.**

### Sessions 07–10
All four are empty stubs containing only `id`, `title`, and `scope` fields. No `places`, `characters`, `dictionary`, `articles`, `canonDuels`, `loreChecks`, or other content has been added.

---

## Aggregate Flags for the Council

| Issue | Location | Severity | Suggested Owner |
|-------|----------|----------|-----------------|
| Mount Gram — film invention (Ettenmoors location, "Mount Gram" name) | session-03.ts | High (false canon) | Cartographer / First Age Specialist |
| Angmar fall date — TA 1975 vs TA 1974 | session-03.ts | Medium (date error) | Cartographer / Third Age Specialist |
| Mithlond / Grey Havens alias collision | session-03.ts (alias), index merge | Medium (duplicate key) | Alias Curator |
| Orthanc garden — film invention in deep text | session-05.ts | High (false canon) | Cartographer / Guide Editor |
| Place tags `s` on LOTR/Hobbit-only places | session-04.ts (Mirrormere, Celebdil, Caradhras, Withered Heath) | Low (tag accuracy) | Silmarillion Scholar |

---

## Verification

All four checks green as of this report:
```
bun run seed      → 247 warriors seeded
bun run lore      → 110/110 checks pass
bun run test      → all unit tests pass
bun run guide:qa  → all guide checks pass (3 gender reviews noted)
bun run typecheck → clean
```