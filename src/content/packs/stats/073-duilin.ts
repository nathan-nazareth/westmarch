// Arena stats for Duilin.
// Set from The Lord of the Rings (Return of the King, "The Battle of the Pelennor Fields") by reading the text — brief: scripts/tmp-statsctx/073-duilin.md
// Duilin of Morthond comes with "tall Duinhir with his sons" and "five hundred bowmen" from the Blackroot Vale; at the Pelennor he leads his bowmen close to shoot the mûmakil in the eyes, and is trampled with his brother Derufin.
// Ability is that of a lord's son leading archers in a great battle: WEAPON and AGI high, STR and MENT solid, EXP from one battle.
import type { Row } from "../types.js";

export const row: Row = [
  "Duilin",        // name — exactly as the brief has it
  "Duilin of Morthond", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  62,              // strength
  60,              // mental
  76,              // weapon
  68,              // agility
  58,              // experience
  40,              // age
  "Lord of Blackroot Vale; a bowman and springman.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
