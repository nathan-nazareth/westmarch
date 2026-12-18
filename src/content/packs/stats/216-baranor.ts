// Arena stats for Baranor.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/216-baranor.md
// Baranor appears only as the father of Beregond ("I am named Beregond son of Baranor", Return of the King, Minas Tirith),
// a Citadel guardsman of Gondor. No deeds, rank or battle are recorded for him, so he is placed as a sound
// Gondorian man of the city, a little below his son's Citadel guard service and far below the Ithilien rangers.
import type { Row } from "../types.js";

export const row: Row = [
  "Baranor",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  70,              // strength
  64,              // mental
  68,              // weapon
  62,              // agility
  56,              // experience
  62,              // age
  "A captain of Ithilien, oldest of Faramir's men after Mablung.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
