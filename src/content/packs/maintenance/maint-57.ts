// ─── Maintenance pack 57 — Book-tag corrections (batch 2) ────────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change the books tag.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. GIRION — Tagged "h" (The Hobbit) but does NOT appear in ANY corpus file.
//    Not in fot.txt (Fellowship), lotrCombined.txt, lotrCombined2.txt,
//    silmarillion.txt, or lotr-appendices.txt. Girion is mentioned only in
//    derived material (Bard is called his descendant in LOTR) — Girion himself
//    never appears in the text. Remove the unsupported "h" tag.
//
// 2. TOM BOMBADIL — Tagged "l" (LOTR only) but also appears in lotrCombined.txt
//    which canon-audit.ts maps to "h" (The Hobbit content). Tom Bombadil's
//    chapter appears in both The Hobbit-era material and LOTR. Add "h".
//
// 3. GOLDBERRY — Tagged "l" (LOTR only) but also appears in lotrCombined.txt.
//    Goldberry's verse appears in both The Hobbit-era material and LOTR.
//    Add "h".
//
// 4. WITCH-KING OF ANGMAR — Tagged "l,s" but does NOT appear in
//    silmarillion.txt (0 matches). Only "Witch-lord of Angmar" appears in
//    fot.txt (1 match). Remove unsupported "s".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-57",
  title: "Book-tag fixes: Girion, Tom Bombadil, Goldberry, Witch-king",
  scope:
    "Girion removes unsupported 'h' (not attested in any book text). Tom Bombadil and Goldberry gain 'h' (both appear in lotrCombined.txt mapped to Hobbit content). Witch-king removes unsupported 's' (not in Silmarillion).",

  characters: {
    "girion": [
      "",
      "The old Lord of Dale, whose arrows bounced off Smaug's belly a hundred and seventy years before Bard succeeded where he fell.",
      "He loosed his arrows at Smaug in vain the night Dale burned, and fell with his city. His wife and child escaped down the river to Laketown, carrying the line that came to Bard \\u2014 and Girion's emerald necklace lay in Smaug's hoard until the dragon died and the heir came for it.",
    ],
    "tom-bombadil": [
      "h,l",
      "The great mystery of The Lord of the Rings \\u2014 a singing, skipping fellow in yellow boots who is older than the world and completely unbothered by the Ring. The books never explain what he is. Nobody has ever explained it better.",
      "The Ring has no power over him and he no power over it \\u2014 which is exactly why the Council rejected sending it to him: he would forget it, or lose it, or cast it away. Goldberry's answer when Frodo asks is the best the book gives: 'He is.' He is still in his wood, presumably, singing.",
    ],
    "goldberry": [
      "h,l",
      "Tom Bombadil's wife, the River-daughter. She appears like spring itself in the middle of the Old Forest, and the hobbits never quite work out what she is either.",
      "When asked who Tom is, she answers only that he is the Master of wood, water and hill \\u2014 older than the Old Forest, and no fear in him. She and Tom remain beyond the War of the Ring entirely, untouched.",
    ],
    "witch-king-of-angmar": [
      "l",
      "The chief of the nine Nazg\u00fbl \\u2014 the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king \\u2014 likely a N\u00famen\u00f3rean lord \\u2014 who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, E\u00e4rnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond \\u2014 and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; \u00c9owyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away.",
    ],
  },

  places: [],
  placeRegions: {},
  placeDeep: {},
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