// Arena stats for Ostoher.
// Set from The Silmarillion (Akallabêth; Minas Anor and the line of Meneldil son of Anárion) and The Lord of the Rings (Council of Elrond, the Tower of Guard) by reading the text — brief: scripts/tmp-statsctx/080-ostoher.md
// Ostoher is not named in the four books; he is a king in the genealogy of Gondor. The books give only the line of Anárion and Minas Anor as "the Tower of the Setting Sun", named anew Minas Tirith. No deed, no battle: a king of the line, a builder, so the mind and craft of arms are high and experience is modest.
import type { Row } from "../types.js";

export const row: Row = [
  "Ostoher",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  70,              // strength
  74,              // mental
  74,              // weapon
  66,              // agility
  52,              // experience
  40,              // age
  "Seventh King; he rebuilt Minas Anor as a royal dwelling.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
