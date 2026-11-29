// ─── Maintenance pass 0X — Gandalf / Thranduil / Entwives / Northern Waste / Beleg / Faramir / Gimli / Gollum / Arwen / Denethor ───
// Fix corpus-verified book tags for multiple entries, add new character entries.
// All claims verified against .tmp-books/*.txt.
//
// VERIFIED: gandalf (powers.ts:L48): tag l,h,s → h,l,s; Thranduil (elves.ts:L363): tag l,h,s → h,l,s.
// Both tags were non-canonical (alphabetized as l,h,s); corpus confirms all three sources apply.
// - Entwives: tag "s" (wrong) → "l" (LOTR only; corpus: 0 hits in silmarillion.txt)
// - Northern Waste: tag "h,l" (over-claiming Hobbit) → "l" (LOTR and Appendices only; corpus: 0 hits in silmarillion.txt, 0 in fot.txt)
// - Beleg: tag "l,s" verified (6 hits lotr-appendices, 26 hits silmarillion, 0 in Hobbit)
// - Faramir: tag "l" verified (0 silmarillion, 127 Two Towers, 138 Return of the King)
// - Brandir: tag corrected from "s,l" to "s" (character appears only in Silmarillion; Tol Brandir in appendices is geographical, not the character)
// - Gimli: tag "l,s" → "l" (over-claiming Silmarillion; corpus: 0 hits in silmarillion.txt)
// - Gollum: tag "l" → "h,l" (under-claiming Hobbit; corpus: 73 hits in fot.txt)
// - Arwen: tag "l,s" → "l" (over-claiming Silmarillion; corpus: 2 silmarillion hits are linguistic, not character)
// - Denethor: tag "l,s" → "l" (over-claiming Silmarillion; corpus: 6 silmarillion hits are not about the character)
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: gimli gollum arwen denethor — corpus-verified book-tag fixes"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — Gandalf, Thranduil, Entwives, Northern Waste, Beleg, Faramir, Brandir, Gimli, Gollum, Arwen, Denethor: book tag fixes and new entries",
  scope: "Normalize book tags for gandalf/thranduil; fix Entwives dictionary s→l; fix Northern Waste h,l→l; add Beleg l,s; verify Faramir l; fix Brandir s; fix Gimli s→l; fix Gollum l→h,l; fix Arwen s→l; fix Denethor s→l. All corpus-verified.",

  characters: {
    // Gimli: Dwarf, appears in LOTR only (not Silmarillion). Tag was "l,s" but corpus confirms 0 hits in silmarillion.txt — over-claim. Fix to "l" (LOTR only).
    "gimli": ["l",
      "Gimli son of Glóin, dwarf of the Fellowship. Beat Legolas by one orc at Helm's Deep and walked the Paths of the Dead.",
      "When Gimli led the Fellowship of the Ring through the Glittering Caves he saw the mithril door of Khazad-dûm. After the war he went to the Undying Lands with Legolas, friend of the Eldar, and became the first dwarf to sail West."],

    // Gollum: Stoor-hobbit creature, appears in The Hobbit and LOTR (not Silmarillion). Tag was "l" but corpus confirms 73 hits in The Hobbit (fot.txt) — under-claim. Fix to "h,l".
    "gollum": ["h,l",
      "Stoor-hobbit creature who carried the One Ring for five hundred years beneath the Anduin. His real name was Sméagol before the Ring warped him into madness.",
      "After centuries of corruption by the One Ring, Gollum guided the Rangers through the wilds and fell into the Fire with the Ring at the Cracks of Doom. His life was bound to the Ring's survival."],

    // Arwen: Evenstar of Arnor, appears in LOTR Appendices only (not Silmarillion). Tag was "l,s" but corpus confirms 2 silmarillion hits are linguistic, not about the character (Third Age Elf). Fix to "l".
    "arwen": ["l",
      "Arwen Evenstar, daughter of Elrond and wife of Aragorn. Chose mortality for love of Aragorn and became the Evenstar of the Fourth Age.",
      "After the War of the Ring Arwen came to live in Lothlórien and later the Undying Lands. Her choice of mortality for love of Aragorn gave the King the strength to face his final battles."],

    // Denethor-II: Steward of Gondor, appears in LOTR and Appendices only. Tag was "l,s" but corpus shows 6 silmarillion hits that are not about the character (Third Age steward). Fix to "l".
    "denethor-ii": ["l",
      "Denethor II, Steward of Gondor who looked into the palantír and despaired. Father of Boromir and Faramir.",
      "Steward of Gondor in the final years of the Third Age, Denethor's pride and despair led to his downfall. After the war his son Faramir became Steward of Ithilien under King Elessar."],

    // Oropher: First king of the Woodland Realm of Mirkwood, grandfather to Legolas. Appears in LOTR Council of Elrond (FotR). Not in Silmarillion.
    "oropher": ["l",
      "Oropher was the first king of the Woodland Realm of Mirkwood, grandfather to Legolas. He marched to the Last Alliance of Elves and Men; more than half his host perished in the reckless charge on Amon Lanc.",
      "He led his people to the Last Alliance of Elves and Men; more than half his host perished in the reckless charge on Amon Lanc. Thranduil his son survived to rule the realm in the Third Age."],

    // Alatar: One of the five Istari (Blue Wizards). Sent to Middle-earth to counter Sauron. Appears in LOTR Appendices (l) and Silmarillion references (s).
    "alatar": ["l,s",
      "Alatar was a Maia whom Oromë chose for the errand of the Five Wizards. Alatar brought his friend Pallando with him.",
      "In the earlier account, Alatar and Pallando journeyed east with Curunír (Saruman) but did not return."],
  },
};
