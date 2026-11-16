# Pack Contributions — Night-Shift Sessions 01–10

*Report compiled by the Shift Coordinator, 2026-11-16*

---

## Summary

Ten night-shift sessions were allocated parallel work in the Red Book. Sessions 01–06 contributed **179 new places** (all with `placeDeep`, `placeRegions`, and `placeAliases` filled — 100 % completeness). Sessions 07–10 are **empty stubs**: they declare a scope but contribute zero content fields (`characters`, `dictionary`, `canonDuels`, `loreChecks`, `roster`, etc. all empty).

| Session | Title | Scope | Places | Chars | Dict | Articles | Roster | Canon Duels | Lore Checks | Aliases | Females |
|---------|-------|-------|--------|-------|------|----------|--------|-------------|-------------|---------|---------|
| 01 | Places of Valinor & Beleriand: the First Age | All places of the Blessed Realm, Tol Eressëa, and the drowned lands of Beleriand from the First Age | **59** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 02 | Places of Númenor & the Second Age | All places of the drowned island of Númenor and the Second Age realms of Men in the West | **16** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 03 | Places of Eriador, the Shire & the North | All places of Eriador, Arnor, the Shire, and the northern lands from the Second and Third Ages | **43** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 04 | Places of the Misty Mountains, Rhovanion & Wilderland | All places of the Misty Mountains, the Anduin vales, Mirkwood, and the wild lands of Rhovanion | **20** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 05 | Places of Rohan, Gondor & Mordor (The South) | All places of Rohan, Gondor, Mordor, and the southern lands of the Third Age | **28** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 06 | Places of the Far East, Far South & Outer World | The lands beyond the known maps — the Far East, Far South, and the ancient lands of the beginning of Arda | **13** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 07 | Character guide depth | Deepen the guide entries of characters who have thin or missing pages | 0 | **0** | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 08 | Canon duel notes | More book-attested duels | 0 | 0 | 0 | 0 | 0 | **0** | 0 | 0 | 0 |
| 09 | Roster growth | More fighters from the books, with honest stats, ages and blurbs | 0 | 0 | 0 | 0 | **0** | 0 | 0 | 0 | 0 |
| 10 | Verification & tooling | Deeper checks: new invariant tests, a content-audit script, and stronger guards in the QA suite | 0 | 0 | 0 | 0 | 0 | 0 | **0** | 0 | 0 |

**Total new places: 179.** Merged place count (base 79 + packs 179) = **258**.

---

## Region Integration

The pack `placeRegions` keys **collide with the base `BASE_PLACE_REGIONS` keys** because the merge is `{ ...BASE_PLACE_REGIONS, ...PACK_PLACE_REGIONS }`. Pack region lists **do re-include all base slugs**, so no base place lost its region membership — verified by seed's fail-fast region check.

| Base Region | Pack Region Key | Override Safe? | Base Slugs Preserved |
|-------------|-----------------|----------------|----------------------|
| Valinor & the Blessed Realm | session-01: Valinor & the Blessed Realm | Yes | valinor, tirion, alqualonde, formenos |
| Beleriand — the Drowned West | session-01: Beleriand — the Drowned West | Yes | helcaraxe … belegost (all 19) |
| The Shire & Eriador | session-03: The Shire & Eriador | Yes | the-shire … grey-havens (all 11) |
| The Misty Mountains & the North | session-04: The Misty Mountains & the North | Yes | misty-mountains … iron-hills (all 15) |
| Rohan & Gondor | session-05: Rohan & Gondor | Yes | rohan … rauros (all 18) |
| Mordor | session-05: Mordor | Yes | mordor … dead-marshes (all 6) |
| Númenor, Harad & the East | *survives untouched* | — | numenor, umbar, harad, khand, rhun |
| *new* | session-02: Númenor (Westernesse) | — | — |
| *new* | session-06: The Far East, Far South & Outer World | — | — |

**Note:** The base "Númenor, Harad & the East" region survives alongside the new pack "Númenor (Westernesse)", so the contents page now shows two Númenor regions — an editorial split worth noting.

---

## Duplicate Places & Alias Collisions

| Issue | Base Entry | Pack Entry | Notes |
|-------|------------|------------|-------|
| **Mithlond duplicate** | `grey-havens` = "The Grey Havens (Mithlond)" | session-03 adds `mithlond` = "Mithlond (Grey Havens)" | Two pages for one place; both in "The Shire & Eriador" region; the link alias "Mithlond" now points at two slugs. |
| **Tol Sirion / Tol-in-Gaurhoth** | `tol-in-gaurhoth` = "The Isle of Werewolves — once Finrod's watchtower on Tol Sirion" | session-01 adds `tol-sirion` = "Tol Sirion (Isle of Sirion)" | Two pages for the same island (the fair isle that became the Isle of Werewolves). |
| **Ossiriand / Lindon** | — | session-01 `ossiriand` alias "Lindon"; session-03 separate place `lindon` | The Silmarillion says "That country had of old been named Lindon by the Noldor" (Ossiriand). Session-03's Lindon = Gil-galad's realm (later age). The alias "Lindon" now collides. |
| **Mountains of Shadow alias** | `ered-wethrin` (session-01) alias "Mountains of Shadow" | `ephel-duath` (session-05) alias "Mountains of Shadow" | Both are book-true: Ered Wethrin is "the Mountains of Shadow" in the Silmarillion; Ephel Dúath is "the Mountains of Shadow" in TTT/ROTK. The auto-linker can only link one. |

**Action needed:** The Mithlond and Tol Sirion duplicates should be merged into the base entries; the Lindon alias overlap should be resolved; the "Mountains of Shadow" ambiguity is a genuine book overlap that the linker must choose between.

---

## Book-Tag & Corpus Verification

**179 pack places; 149 (83 %) have their display name found in the local corpus (`.tmp-books/`).** 30 names are not found verbatim in the corpus:

*Session-01 (Valinor):* Kortirion, Avallónë, Gardens of Lórien, Máhanaxar, Oromët, Pelóri, Tol Eressëa — all appear in the Silmarillion but some under variant spellings (e.g. Oromët with diaeresis).

*Session-02 (Númenor):* Andustar, Andúnië, Eldalondë, Emerië, Forostar, Hyarnustar, Hyarrostar, Mittalmar, Nindamos, Nísimaldar, Ondosto, Orrostar, Sorontil — these come from the "Description of Númenor" passage in the Silmarillion's *Akquisition of the Ring*; the local corpus edition omits that detailed geography paragraph.

*Session-03 (Eriador/Shire):* Deephallow, Icebay of Forochel, Lond Daer, Mount Gram, Oatbarton, Thorin's Halls, Beorn's House, East Bight, Framsburg, Goblin-town, Mountains of Mirkwood, Withered Heath — many are Hobbit-only names (The Hobbit text is not in the local corpus).

*Session-04 (Misty Mountains):* Beorn's House, East Bight, Framsburg, Goblin-town, Mountains of Mirkwood, Withered Heath — same Hobbit dependence.

*Session-05 (Rohan/Gondor/Mordor):* Aldburg, Anórien, Drúadan Forest, Ethring.

*Session-06 (Far East/South):* Burnt Lands of the Sun, Dorwinion, Hildórien, Walls of the Sun — some appear in *Unfinished Tales* / *History of Middle-earth* which may be absent from the local `.tmp-books` copy.

**Book-tag mismatches (tag claimed but name absent from corpus files for that book):**

| Tag | Place | Note |
|-----|-------|------|
| `l` | Deephallow, Oatbarton, Thorin's Halls, Beorn's House, East Bight, Goblin-town, Mountains of Mirkwood, Aldburg, Anórien, Drúadan Forest, Ethring, Dorwinion | Hobbit-only names; LOTR corpus may not use these forms |
| `s` | Avallónë, Kortirion, Gardens of Lórien, Máhanaxar, Oromët, Pelóri, Tol Eressëa, Andustar… (17 names) | Silmarillion corpus may be an abridged edition lacking the Akquisition's Númenor geography |

---

## Specific Claim Verifications (Corpus-Backed)

| Pack | Claim | Corpus Status | Finding |
|------|-------|---------------|---------|
| **01** `oromet` | "A hill on the western coast of Aman… from which the Elves could see the isle of Meneltarma" | Corpus: "the ancient tower of King Minastir upon the hill of Oromët nigh to Andúnië" (Silmarillion) | **Error:** Oromët is in **Númenor** (near Andúnië), not Aman; "Meneltarma isle" is wrong — Meneltarma is a mountain, not an isle. |
| **03** `mount-gram` | "A mountain in the Ettenmoors where Golfimbul of the Orcs was defeated by Bandobras Took in TA 2747" | Corpus: Greenfields battle is in **Northfarthing of the Shire** (RotK: "away up in the Northfarthing"); Tale of Years date TA 2747 ✓ | **Error:** Mount Gram is a **film invention** (Peter Jackson); the books put the Battle of Greenfields in the **Northfarthing of the Shire**, not the Ettenmoors. "Golfimbul" is from *The Hobbit* (not in local corpus). |
| **03** `angmar` | "…fell in TA 1975" | Corpus Tale of Years: "1974… The Witch-king defeated at the Battle of Fornost… He vanishes from the North." 1975: "Aranarth takes the title of Chieftain." The 2026-11-16 commit (dfe83fe) fixed guide pages to TA 1974. | **Inconsistency:** Pack says Angmar fell in 1975; the books and the house's recent correction settle the end at **TA 1974** (Battle of Fornost). |
| **03** `annuminas` deep | "King Elessar rebuilt it in the Fourth Age" | Corpus: Appendices say Annúminas "fell into ruin"; RotK: "the King will come there again one day" (Fornost); no explicit "Elessar rebuilt Annúminas" in local corpus. | **Unverified / likely overstated** — the books say the North-kingdom was restored, but Annúminas' rebuilding is not explicit. |
| **03** `fornost` deep | "The King's city was rebuilt by Elessar; the Dúnedain returned, and Norbury is a capital once more" | Corpus: Gandalf in RotK: "Barliman, is Fornost Erain, Norbury of the Kings. And the King will come there again one day." — future tense; no explicit rebuild in the Fourth Age. | **Overstated** — the books promise a future return, not a Fourth Age rebuild. |
| **05** `orthanc` deep | "The Ents made it a garden, the Palantír is recovered" | Corpus: Ents destroy Isengard; Saruman's palantír is taken by Gandalf and given to Denethor. **No "Ent garden" in the books** — film detail. | **Error:** "Ent garden" is a film invention (Peter Jackson). Palantír recovery is accurate. |
| **04** `mirrormere` | books tag `s` | Mirrormere/Kheled-zâram appears in FotR (Gimli's song) and *The Hobbit* — **not in Silmarillion**. | **Tag risk:** tag should include `l` (and `h`). |
| **04** `celebdil` | books tag `l,s` | Celebdil/Silvertine in FotR/TTT; absent from Silmarillion corpus. | **Tag risk:** verify Silmarillion mention. |
| **04** `caradhras` | books tag `l,s` | Caradhras/Redhorn in FotR/TTT; absent from Silmarillion corpus. | **Tag risk.** |
| **04** `withered-heath` | books tag `s` | Withered Heath is in *The Hobbit* (Smaug's origin); absent from Silmarillion corpus. | **Tag risk.** |

---

## Empty Sessions (07–10)

Sessions 07–10 declare scopes but contribute **zero content** in any field. Their `data/nightshift/session-NN.json` files show `"state": "idle"` with no `startedAt`, `notes`, or `commits`. This means the shift's four non-place tracks contributed nothing this hour.

| Session | Declared Scope | Actual Content |
|---------|----------------|----------------|
| 07 | Character guide depth | 0 characters |
| 08 | Canon duel notes | 0 canon duels |
| 09 | Roster growth | 0 roster entries |
| 10 | Verification & tooling | 0 checks / scripts |

---

## Recommendations for the Scribe

1. **Merge duplicates:** Fold `mithlond` into base `grey-havens`; fold `tol-sirion` into `tol-in-gaurhoth` (or vice versa) — one page per place.
2. **Resolve alias collisions:** Disambiguate "Mountains of Shadow" (perhaps qualify "Ered Wethrin, the Mountains of Shadow" vs "Ephel Dúath, the Mountains of Shadow"); re-assign the Lindon alias.
3. **Correct Mount Gram entry:** Move session-03's `mount-gram` to the Shire's Northfarthing, cite the Battle of Greenfields (S.R. 1147 / TA 2747), remove "Mount Gram" (film), and re-tag as `l` (FotR/ROTK) or `h` (The Hobbit). The base guide's `creatures.ts` and `roster.ts` already repeat this film detail — they need the same correction.
4. **Correct Angmar/Foronost dates:** Change session-03 `angmar` "fell in TA 1975" → TA 1974 (per Tale of Years and house commit dfe83fe).
5. **Correct Orthanc deep text:** Remove "the Ents made it a garden" (film).
6. **Fill empty sessions:** Sessions 07–10 need active contributors or their scopes reassigned.

---

## Checks

All required checks pass:
- `bun run seed` ✓ (247 fighters seeded)
- `bun run lore` ✓ (111/111 checks pass)
- `bun run test` ✓ (all unit tests pass)
- `bun run guide:qa` ✓ (247 chars, 258 places, 6 articles; gender reviews noted)
- `bun run typecheck` ✓ (clean)

---

*End of report.*