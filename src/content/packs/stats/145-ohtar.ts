// Arena stats for Ohtar.
// Set from The Silmarillion (Of the Rings of Power and the Third Age) and The Lord of the Rings (Council of Elrond) by reading the text — brief: scripts/tmp-statsctx/145-ohtar.md
// Only "Ohtar his esquire" is named: one of three who came back over the mountains from the Gladden Fields with the shards of Narsil. No age or feat is given, so he is a young man of Isildur's household, placed below the named Hadorians and Barahirim.
import type { Row } from "../types.js";

export const row: Row = [
  "Ohtar",        // name — exactly as the brief has it
  "",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",          // species — exactly as the brief has it
  "Arnor",        // faction — exactly as the brief has it
  56,             // strength
  50,             // mental
  52,             // weapon
  54,             // agility
  40,             // experience
  20,             // age
  "Isildur's esquire who saved the shards of Narsil.", // blurb
  [90, "M"],      // vigour is "I", "T" or "M"
];
