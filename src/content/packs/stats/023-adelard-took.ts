// Arena stats for Adelard Took.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/023-adelard-took.md
// Book I, the day after Bilbo's Farewell Party: a Took cousin given an umbrella, who "had carried off many unlabelled ones".
// The Tooks are wealthy and respectable, only sometimes adventurous. No deeds of arms; a comfortable, mid-aged hobbit.
import type { Row } from "../types.js";

export const row: Row = [
  "Adelard Took",  // name — exactly as the brief has it
  "Adelard",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  42,              // strength
  50,              // mental
  30,              // weapon
  38,              // agility
  22,              // experience
  60,              // age
  "A Took cousin fond of Bilbo's mushrooms.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
