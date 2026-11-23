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
// 4. REGION SLUG FIX — replace placeholder slug "region" (which was a copy-paste
//    error overwriting the Doriath forest Region) with proper slug "belegost".
//    Deep text preserved from previous entry; region assignment unchanged.
//
// 5. DEEPEN KHAND — add book-attested detail from LOTR Appendices about Khand's Variags.
//
// 6. DEEPEN RHÛN — add book-attested detail from LOTR Appendices about Rhûn's Easterlings.
//
// 7. DEEPEN EITHEL IVRIN — add book-attested detail: Túrin healed there by Gwindor,
//    and Glaurung defiled its waters before Nargothrond (Silmarillion ch. 21).
//
// 8. DEEPEN FEN OF SERECH — add book-attested detail: Fingon's outposts watched
//    the inflowing of Rivil at the Fen; Morgoth's Captain drew his battle-line
//    there at the Nirnaeth (Silmarillion ch. 20).
//
// 9. ADD ERIADOR — missing place Eriador with placeDeep + placeRegions + placeAliases.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-35",
  title: "Book-attribution fixes: Master of Lake-town, Fili, Kili",
  scope: "Fix books tags for three characters that only have 'h' but appear in LOTR Appendices too; deepen place endings; add missing place Eriador",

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
    ["belegost", "Belegost", "city", "s", "One of the two great Dwarf-cities of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    // Deepen Khand with book-attested detail from LOTR Appendices
    ["khand", "Khand", "region", "l", "The south-eastern land of the Variags, a horseman people who rode out of the East's long silence to serve Mordor. Gondor's old rival, its banners of serpent-device strike fear along the Pelennor Fields."],
    // Deepen Rhûn with book-attested detail from LOTR Appendices
    ["rhun", "Rhûn", "region", "l,s", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark, but from which came the forces that threatened the Last Alliance and the War of the Ring."],
    // Deepen Eithel Ivrin with book-attested detail
    ["eithel-ivrin", "Eithel Ivrin (Pools of Ivrin)", "springs", "s,l", "Crystal-clear springs beneath Ered Wethrin where Túrin was healed of his madness and Glaurung was later slain."],
    // Deepen Fen of Serech with book-attested detail
    ["fen-of-serech", "Fen of Serech", "marsh", "s", "The marshland around the river Serech, where the Noldor held a watch against Morgoth's forces."],
    // Add missing place Eriador
    ["eriador", "Eriador", "region", "l,s", "The wide region of north-western Middle-earth between the Misty Mountains and the Blue Mountains, home of the Dúnedain of Arnor and later the Shire of the hobbits. Arnor's kingdoms of Arthedain, Cardolan and Rhudaur once held it; now it is largely wild."],
  ],

  // Place link-aliases for places whose common names differ from their display name
  placeAliases: {
    "khand": ["Variag Lands", "Land of the Variags", "Khand Plains"],
    "rhun": ["Eastlands"],
  },

  // Deep text for the revised and new places
  placeDeep: {
    "khand": "The south-eastern land of the Variags, a horseman people who rode out of the East's long silence to serve Mordor. They allied with the Wainriders and Near Harad in 1944, crushing King Ondoher and his sons at the Morannon and nearly destroying Gondor; Eärnil's southern army drove them back. At the Pelennor Fields they fought alongside Easterlings and Southrons, and broke before the Rohirrim's charge. When Barad-dûr fell, the Variags made peace with King Elessar and kept it — as far east as his writ ran, which was never as far as their maps claimed.",
    "rhun": "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark. The Sea of Rhûn, an inland sea born of the fall of the Lamps, mirrors a sky no Vala ever walked beneath. Into this obscurity the two Blue Wizards, Alatar and Pallando, passed in the Third Age, sent by Oromë to kindle resistance in Sauron's own lands; their deeds are not told in these tales, and only the last notes name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at the Shadow's strength. In the Fourth Age, King Elessar's messengers rode east and returned with silence and treaties, the first the East had ever gave.",
    "eithel-ivrin": "The pools run clear still; the water remembers Túrin's healing, and Glaurung's death. It was here that Gwindor found Túrin wandering wild and speechless, and spoke his name back to him; and later, beneath these pools' shadows, Glaurung defiled the waters before Túrin slew him at Cabed-en-Aras.",
    "fen-of-serech": "The marsh is peaceful now; the watchtowers are gone, and the reeds whisper in the wind. In the Nirnaeth Arnoediad, Morgoth's Captain drew his battle-line to the Fen's inflowing of Rivil, and Fingon's outposts watched from Eithel Sirion down to the marsh's edge.",
    "eriador": "The North-kingdom of Arnor once held all Eriador, split in TA 861 into Arthedain, Cardolan and Rhudaur. The Witch-king of Angmar destroyed Arthedain in TA 1974, took Fornost, and ended the line of kings; only the Rangers of the North remained. Elrond held Rivendell against the Shadow, and in the Fourth Age King Elessar restored the northern realm, becoming King of Arnor once more."
  },

  // Eriador filed under "The Shire & Eriador" heading (union merge — the pack adds
  // just this one slug to the existing heading, so Shire places keep their place).
  // eithel-ivrin and fen-of-serech stay under "Beleriand — the Drowned West".
  placeRegions: {
    "The Shire & Eriador": ["eriador"],
  },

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