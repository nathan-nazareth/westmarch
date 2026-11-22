// ─── Maintenance pack 50 — Book-tag corrections for Iron Hills and Mount Gundabad ────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. IRON HILLS — Tag is "h,s" (claiming The Hobbit AND Silmarillion). Corpus sweep:
//    - Not in silmarillion.txt (0 matches)
//    - Not in 02 - The Two Towers.txt (0 matches)
//    - Not in 03 - The Return Of The King.txt (0 matches)
//    - NOT in fot.txt (The Hobbit portion)
//    - Appears only in lotr-appendices.txt (34 matches) — LOTR Appendices
//    -> Correct tag: "l" only (LotR Appendices)
//
// 2. MOUNT GUNDABAD — Tag is "h,s" (claiming The Hobbit AND Silmarillion). Corpus sweep:
//    - Not in silmarillion.txt (0 matches)
//    - Not in 02 - The Two Towers.txt (0 matches)
//    - Not in 03 - The Return Of The King.txt (0 matches)
//    - Not in fot.txt (The Hobbit portion)
//    - Appears only in lotr-appendices.txt — LOTR Appendices
//    -> Correct tag: "l" only (LotR Appendices)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-50",
  title: "Book-tag fixes: Iron Hills, Mount Gundabad — both only in LotR Appendices",
  scope:
    "Two place entries over-claimed 'h,s' but corpus sweep confirms they appear only in the LOTR Appendices ('l'). Neither has any appearance in The Hobbit or The Silmarillion.",

  places: [
    ["iron-hills", "The Iron Hills", "region", "l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
  ],

  // Empty collections for the fields this pack does not touch.
  placesDeep: {},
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
  characters: {},
};