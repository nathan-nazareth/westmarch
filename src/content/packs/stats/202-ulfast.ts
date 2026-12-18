// Arena stats for Ulfast.
// Set from The Silmarillion (the Nirnaeth Arnoediad) by reading the text - brief: scripts/tmp-statsctx/202-ulfast.md
// "The sons of Ulfang the Black were Ulfast, and Ulwarth, and Uldor the accursed"; he marshalled with the Easterlings and no deed of his own is told, only his fall. Unfinished Tales genealogy: Uldor born 125, Ulfast born 128, so he is three years younger than Uldor (age 34 on the roster), hence 31.
import type { Row } from "../types.js";

export const row: Row = [
  "Ulfast",        // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  70,              // strength
  45,              // mental
  68,              // weapon
  66,              // agility
  50,              // experience
  31,              // age
  "Ulfang's son, a traitor in the Nirnaeth.",  // one short line - reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
