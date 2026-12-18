// Arena stats for Éomund.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/059-eomund.md
// Named "Jomund" in the books. Only Jomer's and Jowyn's words describe him: "Jomund your father" (Aragorn to Jomer), "Jomund's daughter" (Jowyn at the Pelennor). No age, no deed of his own; age 50 is a guess from being First Marshal and father of grown children.
import type { Row } from "../types.js";

export const row: Row = [
  "Éomund",        // name — exactly as the brief has it
  "Éomund of Eastfold,First Marshal of the Mark",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  74,              // strength
  66,              // mental
  76,              // weapon
  68,              // agility
  70,              // experience
  50,              // age
  "Éomer and Éowyn's father, First Marshal, slain by orcs.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
