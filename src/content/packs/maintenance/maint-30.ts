// ─── Maintenance pack 30 — Book-tag corrections: bolg ─────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// BOLG: tag was "h" only — Bolg appears in The Hobbit (Battle of Five Armies)
// AND in The Lord of the Rings appendices (Azog's son, killed at Five Armies).
// Changed from "h" to "h,l" to reflect both appearances.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-30",
  title: "Book-tag corrections: bolg",
  scope: "Fix one clear book-tag under-claim: bolg is h,l not h.",

  characters: {
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."],
  },
};