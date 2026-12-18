// Arena stats for Dior the Steward.
// Set from the Roll of the Stewards (.tmp-books/home/home-5.txt, The Heirs of Elendil notes; the four named books do not name him) — brief: scripts/tmp-statsctx/114-dior-the-steward.md
// Evidence: "9. Dior. 2328 — 107 — 2435. He was childless and was succeeded by the son of his sister Rian"; no deed or duel recorded, so numbers sit under the Steward peers.
// Age 50 is a mid-life Steward's age (no age is given for his office); lifespan 107 exceeds Man's 90, so maxAge 110 M follows Mardil's override (lived 120).
import type { Row } from "../types.js";

export const row: Row = [
  "Dior the Steward",  // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  66,              // strength
  80,              // mental
  64,              // weapon
  56,              // agility
  64,              // experience
  50,              // age
  "Ninth Ruling Steward.", // blurb — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
