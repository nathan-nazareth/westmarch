// ─── Maintenance pack 33 — Book-attribution fixes (Azog, Bolg, Golfimbul, Meneldor) ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. AZOG — books tag fix. The detailed account of Azog (beheading Thrór,
//    the War of Dwarves and Orcs, Azanulbizar, Dáin taking his head) is
//    entirely in LOTR Appendix A (Durin's Folk). The Hobbit mentions him
//    only once as "Bolg, son of Azog" (The Hobbit, "The Clouds Burst").
//    Current tag "h,l" → corrected to "l".
//
// 2. BOLG — books tag fix. Bolg appears in The Hobbit as the goblin
//    commander at the Battle of Five Armies (ch. 17-18), AND in LOTR
//    Appendix A as "Bolg, son of that Azog whom Dáin slew in his youth".
//    Current tag "h" → corrected to "h,l".
//
// 3. GOLFIMBUL — books tag fix. The Battle of Greenfields and Golfimbul
//    by name appear only in LOTR Prologue and Appendices. The Hobbit does
//    not mention Golfimbul. Current tag "h,l" → corrected to "l".
//
// 4. MENELDOR — guide_deep correction. The trio (Gwaihir, Landroval,
//    Meneldor) lifted Frodo and Sam from Mount Doom (Orodruin), not from
//    the Morannon. The Morannon battle had the eagles fighting the
//    Nazgûl's winged beasts; the rescue flight was to the Mountain.
//    Current summary "third of the rescue trio at the Morannon" →
//    corrected to "third of the rescue trio at Mount Doom".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-33",
  title: "Book-attribution fixes: Azog, Bolg, Golfimbul; Meneldor summary correction",
  scope: "Fix books tags for three orc/goblin entries and correct Meneldor's summary text",

  characters: {
    // ── Azog: books tag "h,l" → "l" (detailed account only in LOTR Appendix A) ──
    "azog": ["l",
      "The great orc of Moria who beheaded Thrór and sparked a war. The Dwarves hunted his whole people down until, at Azanulbizar, young Dáin Ironfoot took his head in front of both armies.",
      "The war of the Dwarves and Orcs lasted six years and emptied the Misty Mountains; when it was done Azog's head was set on a stake with the same purse of coins stuffed in its mouth that he had thrown at Thrór's. His son Bolg waited fifty years to rebuild the northern orcs — and spent them all in one morning at the Five Armies."],

    // ── Bolg: books tag "h" → "h,l" (appears in both The Hobbit and LOTR Appendix A) ──
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."],

    // ── Golfimbul: books tag "h,l" → "l" (Battle of Greenfields only in LOTR Prologue/Appendices) ──
    "golfimbul": ["l",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],

    // ── Meneldor: fix "Morannon rescue trio" error — the trio flew to Mount Doom, not the Morannon ──
    "meneldor": ["l",
      "The swift young eagle — the third of the three who carried Gandalf to Mount Doom and lifted the two hobbits from the Mountain's foot.",
      "He flew the last flight into Mordor beside Gwaihir and Landroval, and the three lifted Frodo and Sam from a low ashen hill at the Mountain's foot, bearing them far away out of the darkness and the fire to Ithilien. The eagles returned to their northern eyries after the war."],
  },

  // Empty collections for the fields this pack does not touch.
  places: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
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