// Arena stats for Milo Burrows.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/021-milo-burrows.md
// LotR I.1 (the family party): "a selection of Burrowses..." and the farewell gift labels: "For MILO BURROWS,
// hoping it will be useful... on a gold pen and ink-bottle. Milo never answered letters." The Appendix chart
// gives him a wife, Peony Baggins (b. 1350), so he is a grown, middle-aged hobbit. No deeds: err low, a
// respectable family man, not a fighter.
import type { Row } from "../types.js";

export const row: Row = [
  "Milo Burrows",  // name — exactly as the brief has it
  "Milo",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  34,              // strength
  42,              // mental
  26,              // weapon
  34,              // agility
  18,              // experience
  50,              // age
  "A Burrows cousin forever forgetting his own umbrella.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
