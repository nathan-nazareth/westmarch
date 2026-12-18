// Arena stats for Dáin I.
// Set from The Hobbit and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/199-dain-i.md
// The corpus gives Dáin I no deed; his only mention is as a kinsman in the Durin line (The Hobbit's "Dain son of Nain" is Dáin Ironfoot, not him). Set low-to-middle among the Durin kings (near Thrór), with a king's experience and no feat.
import type { Row } from "../types.js";

export const row: Row = [
  "Dáin I",        // name — exactly as the brief has it
  "Dain I",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",         // species — exactly as the brief has it
  "Grey Mountains", // faction — exactly as the brief has it
  74,              // strength
  68,              // mental
  76,              // weapon
  66,              // agility
  70,              // experience
  230,             // age
  "King slain with his son by a cold-drake.", // blurb — reuse the brief's blurb unchanged
  [700, "T"],      // vigour is "I", "T" or "M"
];
