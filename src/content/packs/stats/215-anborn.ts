// Arena stats for Anborn.
// Set from The Lord of the Rings (The Two Towers) by reading the text — brief: scripts/tmp-statsctx/215-anborn.md
// Faramir's company at Henneth Annûn: Anborn is the bowman who has the pool under watch, "nigh as good marksmen as myself" are the archers he posts (WEAPON high, AGI and STR for a strong, quick Ranger of Ithilien); he keeps his silence and obeys Faramir's word (MENT steady, not a leader). No age given; set at 35, like the Rangers Damrod and Mablung.
import type { Row } from "../types.js";

export const row: Row = [
  "Anborn",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  76,              // strength
  68,              // mental
  84,              // weapon
  76,              // agility
  62,              // experience
  35,              // age
  "The ranger of Ithilien who watched the pool at Henneth Annûn.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
