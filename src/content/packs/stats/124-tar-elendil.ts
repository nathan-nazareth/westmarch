// Arena stats for Tar-Elendil.
// Set from The Silmarillion (Akallabêth, the Kings of Númenor; Appendix, "Tar-Elendil") by reading the text — brief: scripts/tmp-statsctx/124-tar-elendil.md
// Akallabêth names him only as "Tar-Elendil the fourth king of Nümenor", father of Silmarien, ancestress of the Lords of Andúnië; no deeds, no age. Placed as a grown king of the early line, before the Shadow grew, with a judged age of 200 and a T 500 vigour like the rest of the House of Elros.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Elendil",  // name - exactly as the brief has it
  "",  // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",  // species - exactly as the brief has it
  "Númenor",  // faction - exactly as the brief has it
  68,  // strength
  78,  // mental
  70,  // weapon
  64,  // agility
  64,  // experience
  200,  // age
  "Fourth King; grandfather of Tar-Minyatur's line of lords.",  // blurb
  [500, "T"],  // vigour is "I", "T" or "M"
];
