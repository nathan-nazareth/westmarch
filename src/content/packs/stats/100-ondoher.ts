// Arena stats for Ondoher.
// Set from the Gondor king-line in the History of Middle-earth notes on the Kings (.tmp-books/home/home-5.txt, Ondohir entry) by reading the text — brief: scripts/tmp-statsctx/100-ondoher.md
// Evidence: "Ondohir and both his sons Faramir and Artamir fell in battle against an alliance of the Wainriders and the Haradrim" (1944). No personal feat is recorded; he is a fighting king of a waning line, a little below Eärnil II, whose southern army won the victory that followed.
// Age: the notes give 157 years (or 107 in another text), beyond the 90-year span set for Men, so age is set to 60, an old king at war.
import type { Row } from "../types.js";

export const row: Row = [
  "Ondoher",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  76,              // strength
  72,              // mental
  80,              // weapon
  64,              // agility
  74,              // experience
  60,              // age
  "Thirty-first King; he and his sons died in one battle.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
