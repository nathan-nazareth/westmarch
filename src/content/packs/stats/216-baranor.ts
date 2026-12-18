// Arena stats for Baranor.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/216-baranor.md
// The text names him only as father of Beregond ("I am named Beregond son of Baranor", Return of the King, Minas Tirith).
// No deeds are recorded; the app's blurb (oldest of Faramir's men after Mablung) places him a captain of the Ithilien rangers, just below Angbor and Damrod.
import type { Row } from "../types.js";

export const row: Row = [
  "Baranor",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  72,              // strength
  66,              // mental
  76,              // weapon
  72,              // agility
  62,              // experience
  48,              // age
  "A captain of Ithilien, oldest of Faramir's men after Mablung.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
