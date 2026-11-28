// ─── Maintenance pass 178 — Aragorn book tag fix ───
// Fix corpus-verified book tag for Aragorn.
// All claims verified against .tmp-books/*.txt.
//
// - Aragorn: tag "l,h" (wrong "h" - not in Hobbit; missing "s" from Silmarillion)
//   → "l,s" (LOTR and Silmarillion only).
//   Verified: grep -i "Aragorn" .tmp-books/wmbooks/silmarillion.txt → explicit mention
//   in War of the Ring summary: "He was Aragorn son of Arathorn, the nine and thirtieth heir
//   in the right line from Isildur" (The Silmarillion, ch. 24).
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: aragorn — corpus-verified book-tag fix (l,h → l,s)"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-178",
  title: "Maintenance pass 178 — Aragorn book tag fix",
  scope: "Normalize book tag for aragorn; remove incorrect 'h', add correct 's'.",

  // ─── Characters ────────────────────────────────────────────────────────────
  // Aragorn: LOTR and Silmarillion only, NOT The Hobbit.
  // Tag was "l,h" (wrong "h" and missing "s"); fix to "l,s".
  // Verified: grep -i "Aragorn" .tmp-books/wmbooks/silmarillion.txt → explicit mention
  // in War of the Ring summary paragraph.
  characters: {
    "aragorn": ["l,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age. In the Silmarillion's summary of the War of the Ring, he is named as 'Aragorn son of Arathorn, the nine and thirtieth heir in the right line from Isildur' who took the shards of Elendil's sword to war."],
  },

  // No places, dictionary, canon duels, or lore checks this batch.
};