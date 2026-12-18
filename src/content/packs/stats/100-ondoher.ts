// Arena stats for Ondoher.
// Set from The Silmarillion (Appendix, the Kings of Gondor) and Unfinished Tales (the Line of Ondoher) by reading the text — brief: scripts/tmp-statsctx/100-ondoher.md
// Evidence: "Ondohir [Ondoher] and both his sons Faramir and Artamir fell in battle against an alliance of the Wainriders and the Haradrim" in 1944; the king's own northern army was broken and Earnil, the southern captain, rescued it. No personal feats are recorded, so he is set as a fighting king of the waning line, below Earnil II (Eärnil) and level with the lords of his age.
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
