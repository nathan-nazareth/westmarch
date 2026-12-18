// Arena stats for Húrin of the Keys.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/214-hurin-of-the-keys.md
// Book evidence: "Húrin Warden of the Keys" is named with the Lord of Lossarnach and Imrahil at the Pelennor, and
// "the Lord Húrin ... commands the men of Gondor" under Faramir; he thrusts back the barrier at the crowning.
// No age or deeds of his own are given; a seasoned captain of high civic office, set just below Forlong and Angbor.
import type { Row } from "../types.js";

export const row: Row = [
  "Húrin of the Keys",        // name — exactly as the brief has it
  "Hurin the Tall,Húrin the Tall",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                      // species — exactly as the brief has it
  "Gondor",                   // faction — exactly as the brief has it
  72,                         // strength
  70,                         // mental
  72,                         // weapon
  62,                         // agility
  64,                         // experience
  55,                         // age
  "The Warden of the Keys, who spoke for the city when the King returned.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],                  // vigour is "I", "T" or "M"
];
