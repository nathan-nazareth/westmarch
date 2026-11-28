// ─── Maintenance pack 172 — scheduled pass ─────────────────────────────────
// Small, verified corrections to Red Book guide entries.
// Always copy the current text in full before editing. Never rewrite.
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: bert, william-huggins, great-goblin — fix book tags and deep-text errors"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-172",
  title: "Book-tag corrections & deep-text fixes: bert, william-huggins, great-goblin",
  scope: "Fix book tags (h→h,l for trolls found in both Hobbit and LotR), correct '150 years' to '77 years' for stone trolls, remove unattested 'troll banking' joke.",
  characters: {
    "bert": ["h,l",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, for seventy-seven years until the Fellowship found them unchanged — Strider broke a stick on Tom's stooping shoulder to prove they were stone."],
    "william-huggins": ["h,l",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, marking the start of Bilbo's life of burglary. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."],
    "great-goblin": ["h",
      "The fat king of Goblin-town under the Misty Mountains, who captures Thorin's company and is run through by Gandalf before torchlight.",
      "He knew the swords Gondolin forged on sight, and hated them with a hate three thousand years old. Glamdring and Orcrist had cut his kin in the elder wars. Gandalf's blade ended him in the dark of his own hall, and the goblins' fury at his death chased the company out the East-gate and into the wargs' trap."],
  },
  dictionary: [],
  articles: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
  aliases: {},
  females: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
};
