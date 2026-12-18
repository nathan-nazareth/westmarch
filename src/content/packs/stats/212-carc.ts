// Arena stats for Carc.
// Set from The Hobbit by reading the text — brief: scripts/tmp-statsctx/212-carc.md
// Hobbit ch. 13 "Inside Information": Carc is "the old raven" whose son Róac says "Carc is dead, but he was well known to you once"; the dwarves' own "wise and famous pair, old Carc and his wife" kept the ravens of Ravenhill above the guard-chamber in Thrór's day. Carc's wisdom and memory are the core; his arms are not described.
import type { Row } from "../types.js";

export const row: Row = [
  "Carc",          // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Raven",         // species — exactly as the brief has it
  "Erebor",        // faction — exactly as the brief has it
  20,              // strength
  70,              // mental
  12,              // weapon
  75,              // agility
  80,              // experience
  170,             // age
  "The old raven of Ravenhill, father of Roäc.",  // blurb
  [200, "T"],      // vigour is "I", "T" or "M"
];
