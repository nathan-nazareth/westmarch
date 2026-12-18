// Arena stats for Guthlaf.
// Set from The Lord of the Rings (Return of the King, Bk V "The Battle of the Pelennor Fields") by reading the text - brief: scripts/tmp-statsctx/211-guthlaf.md
// In the books Guthlaf is Théoden's banner-bearer, a man of the Mark who rides in the charge and lies dead beside the king (RK V.6, "Guthlbf his banner-bearer"; home-4 note: "Guthwin" in fair copy B). He is a Rohan man, not an orc: the app's species and blurb disagree with the text, and are kept verbatim because they are the keys.
import type { Row } from "../types.js";

export const row: Row = [
  "Guthlaf",       // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Orc",           // species - exactly as the brief has it
  "Helm's Deep",   // faction - exactly as the brief has it
  68,              // strength - a man of the Mark who bears the king's banner through the charge
  48,              // mental - steady under the banner, not a captain
  64,              // weapon - a household man of Rohan, trained in arms
  60,              // agility - rides hard in the charge with the king
  56,              // experience - in the Mark's wars, but a bearer, not a commander
  40,              // age - the books give no age; a grown household man
  "An orc-name from the siege of the Hornburg.", // blurb
  [200, "T"],      // vigour is "I", "T" or "M"
];
