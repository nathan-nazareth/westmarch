// Arena stats for Denethor I.
// Set from The Lord of the Rings (Appendix A, the Stewards: Denethor I, son of Dior, born 2375, the tenth Steward, died 2477; Boromir defeats the host of Morgul in 2475) and Denethor's hall scene in The Return of the King, by reading the text — brief: scripts/tmp-statsctx/115-denethor-i.md
// The books give him as "wise in the lore of Gondor", a proud and keen-sighted lord who leads the forayers and the long war against Morgul; the warrior of the house is Boromir, so WEAPON sits at the level of a practised lord, not a champion.
// Took the Stewardship on Dior's death in 2435, at age 60 (born 2375); the Morgul war is fought in his day, so age 60 is the point the books put him in charge of the realm. Man default is M/90, raised to 110 because the Stewards' line lived past 90 (he lived 102).
import type { Row } from "../types.js";

export const row: Row = [
  "Denethor I",    // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  64,              // strength
  84,              // mental
  62,              // weapon
  54,              // agility
  70,              // experience
  60,              // age
  "Tenth Ruling Steward; his day saw the Uruk-hai first appear.", // blurb — from the brief
  [110, "M"],      // vigour is "I", "T" or "M"
];
