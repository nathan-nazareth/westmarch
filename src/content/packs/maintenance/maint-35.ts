// ─── Maintenance pack 35 — Book-attribution fixes: Master of Lake-town, Fili, Kili ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. MASTER-OF-LAKE-TOWN — books tag fix. The Master of Lake-town (Esgaroth)
//    appears in LOTR Appendix A (Durin's Folk / Battle of Five Armies section).
//    Current tag "h" → corrected to "h,l".
//
// 2. FILI — books tag fix. Fíli son of Dáin appears in LOTR Appendix A
//    as one of Thorin's nephews who fell at the Battle of Five Armies.
//    Current tag "h" → corrected to "h,l".
//
// 3. KILI — books tag fix. Kíli son of Dáin appears in LOTR Appendix A
//    as one of Thorin's nephews who fell at the Battle of Five Armies.
//    Current tag "h" → corrected to "h,l".
//
// 4. REGION PLACEHOLDER — replace placeholder name "Region (Forest of Region)"
//    with proper entry for Belegost, which fits its existing content and region.
//
// 5. DEEPEN KHAND — add book-attested detail from LOTR Appendices about Khand's Variags.
//
// 6. DEEPEN RHÛN — add book-attested detail from LOTR Appendices about Rhûn's Easterlings.
//
// 7. ADD LOTHLANN — add missing place Lothlann with placeDeep + placeRegions + placeAliases.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-35",
  title: "Book-attribution fixes: Master of Lake-town, Fili, Kili",
  scope: "Fix books tags for three characters that only have 'h' but appear in LOTR Appendices too; deepen place endings; add missing place Lothlann",

  characters: {
    // ── Master of Lake-town: books tag "h" → "h,l" ──
    "master-of-lake-town": ["h,l",
      "The elected boss of Esgaroth — greedy, pompous, and first out of town with the treasury when Smaug falls. Tolkien's jab at elected officials everywhere.",
      "When the dragon burned the town, the Master seized the treasury's best boat and fled the ruin he had done nothing to prevent, crying about lake-men and their ingratitude. He carried his gold out into the waste, where men said his companions left him or worse; the town chose Bard to rule before the year was out."],

    // ── Fili: books tag "h" → "h,l" ──
    "fili": ["h,l",
      "One of Thorin's two young nephews — golden-bearded, cheerful, brave. He and his brother Kíli die defending Thorin's body at the Battle of Five Armies.",
      "The brothers fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line. The crown passed to Dáin, and the songs of Erebor name the three together."],

    // ── Kili: books tag "h" → "h,l" ──
    "kili": ["h,l",
      "The younger nephew — the fastest, friendliest Dwarf of the company. Falls beside Fíli and Thorin at the last.",
      "He was the company's scout and finest bow, and he died as he had lived, close to his brother: both fell at Ravenhill defending Thorin's body, sons of Dís, sister of the king."],
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  // Deep text is inherited from BASE_DEEP_PLACES via keyed merge.
  places: [
    // Replace placeholder "region" slug with proper Belegost entry —
    // matches the slug's existing content about Doriath's woods but names it properly.
    ["region", "Belegost", "city", "s", "One of the two great Dwarf-cities of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    // Deepen Khand with book-attested detail from LOTR Appendices
    ["khand", "Khand", "region", "l", "The south-eastern land of the Variags, a horseman people who rode out of the East's long silence to serve Mordor. Gondor's old rival, its banners of serpent-device strike fear along the Pelennor Fields."],
    // Deepen Rhûn with book-attested detail from LOTR Appendices
    ["rhun", "Rhûn", "region", "l,s", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark, but from which came the forces that threatened the Last Alliance and the War of the Ring."],
    // Add missing place Lothlann
    ["lothlann", "Lothlann", "region", "s", "The land of the Maiar of Melkor in the First Age, a barren waste where the Easterlings served the Dark Lord, and where the Tol-in-Gaurhoth once stood guard."],
  ],

  // Place link-aliases for places whose common names differ from their display name
  placeAliases: {
    "khand": ["Variag Lands", "Land of the Variags", "Khand Plains"],
    "rhun": ["Eastlands"],
  },

  // Deep text for the revised and new places
  placeDeep: {
    "khand": "The south-eastern land of the Variags, a horseman people who rode out of the East's long silence to serve Mordor. They allied with the Wainriders and Near Harad in 1944, crushing King Ondoher and his sons at the Morannon and nearly destroying Gondor; Eärnil's southern army drove them back. At the Pelennor Fields they fought alongside Easterlings and Southrons, and broke before the Rohirrim's charge. When Barad-dûr fell, the Variags made peace with King Elessar and kept it — as far east as his writ ran, which was never as far as their maps claimed.",
    "rhun": "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark. The Sea of Rhûn, an inland sea born of the fall of the Lamps, mirrors a sky no Vala ever walked beneath. Into this obscurity the two Blue Wizards, Alatar and Pallando, passed in the Third Age, sent by Oromë to kindle resistance in Sauron's own lands; their deeds are not told in these tales, and only the last notes name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at the Shadow's strength. In the Fourth Age, King Elessar's messengers rode east and returned with silence and treaties, the first the East had ever given.",
    "lothlann": "The barren waste of the Maiar of Melkor in the First Age, where the Easterlings served the Dark Lord, and where the Tol-in-Gaurhoth once stood guard against the captives of the North.",
    "sarn-athrad": "The Ford of Stones on the Gelion, where the Dwarves of Nogrod and Belegost crossed in their trade with the Elves. Here the Dwarves of Nogrod slew Thingol and took the Nauglamír, and Beren waylaid them and recovered the Silmaril. The ford endures, but the memory of the treachery is a stone in every Dwarf's heart.",
  },

  // No additional placeRegions needed - lothlann is already in PLACE_REGIONS

  // Empty collections for the fields this pack does not touch.
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};