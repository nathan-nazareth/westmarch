// Arena stats for Tar-Telemmait.
// Set from The Silmarillion (Akallabêth) by reading the text — brief: scripts/tmp-statsctx/131-tar-telemmait.md
// The books never name this king; the Silmarillion's account of the later kings sets the band: "they drank and they feasted and they clad themselves in silver and gold", "desired ever more goods and more riches".
// No deeds are told, so the numbers sit in the mid-band of the Númenórean kings; age 240 is a judgement (a grown king in a long-lived line), vigour T and max 500 match the other Númenórean kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Telemmait",  // name — exactly as the brief has it
  "Telemmaitë",     // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "Númenor",        // faction — exactly as the brief has it
  70,               // strength
  68,               // mental
  72,               // weapon
  64,               // agility
  66,               // experience
  240,              // age
  "Fifteenth King, who sought the silver of mithril.",  // blurb — reuse the brief's blurb unchanged
  [500, "T"],       // maxAge, vigour
];
