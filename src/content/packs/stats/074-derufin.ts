// Arena stats for Derufin.
// Set from The Lord of the Rings (Return of the King, Pelennor) by reading the text — brief: scripts/tmp-statsctx/074-derufin.md
// Book: "From the uplands of Morthond ... tall Duinhir with his sons, Duilin and Derufin, and five hundred bowmen";
// the brothers led their bowmen close to shoot the mûmakil in the eyes and were trampled. Son of a lord, a young bowman, no age given.
import type { Row } from "../types.js";

export const row: Row = [
  "Derufin",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  58,              // strength
  50,              // mental
  70,              // weapon
  68,              // agility
  42,              // experience
  26,              // age
  "Duilin's brother of Blackroot Vale.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
