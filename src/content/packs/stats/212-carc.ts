// Arena stats for Carc.
// Set from The Hobbit by reading the text — brief: scripts/tmp-statsctx/212-carc.md
// Hobbit ch. 12 "Inside Information": Balin recalls "old Care and his wife" as a "wise and famous pair" of ravens above the guard-chamber on Ravenhill; Róac says "Carc is dead, but he was well known to you once." Carc is remembered for memory and counsel, not arms; the last sight of him is "getting blind" and "hardly" able to fly.
import type { Row } from "../types.js";

export const row: Row = [
  "Carc",          // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Raven",         // species — exactly as the brief has it
  "Erebor",        // faction — exactly as the brief has it
  20,              // strength
  72,              // mental
  15,              // weapon
  50,              // agility
  78,              // experience
  185,             // age
  "The old raven of Ravenhill, father of Roäc.",  // blurb
  [200, "T"],      // vigour is "I", "T" or "M"
];
