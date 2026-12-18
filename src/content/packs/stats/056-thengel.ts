// Arena stats for Thengel.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/056-thengel.md
// Book evidence: "Thengel the Thrice-renowned" (LotR III, Saruman's speech); the Mark's kings "Fengel, and Thengel, and Thjoden" (LotR V, the funeral feast); Gimli's shield "made for me in Thengel's day" (LotR III).
// No deed or age is given in the books; he is a long-lived, honoured king, so he sits just under Théoden's band (Théoden 80/70/88/72/78 at 71).
import type { Row } from "../types.js";

export const row: Row = [
  "Thengel",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  78,              // strength
  70,              // mental
  82,              // weapon
  68,              // agility
  76,              // experience
  60,              // age
  "Théoden's father; he lived long in Gondor and came home to reign.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
