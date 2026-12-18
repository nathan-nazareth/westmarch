// Arena stats for Celebrían.
// Set from The Lord of the Rings (Appendix B, year 2509; Bk II ch. 6 "The Mirror of Galadriel" and Bk II ch. 8 "Farewell to Lórien"; Bk II ch. 1 Frodo sees Arwen) and Letters 131 and 347 ("Silver queen", mother of Arwen and the twins) by reading the text - brief: scripts/tmp-statsctx/222-celebrian.md
// The books give her no battle: she is the high Elf-lady of Lórien's line, wise and queenly, who is taken by orcs in the mountain passes and rescued by her sons, with no arms or ride recorded for her. So the mind is high, the body and the arms are a lady's, and the experience is that of a wife who has seen grief rather than war.
import type { Row } from "../types.js";

export const row: Row = [
  "Celebrían",     // name - exactly as the brief has it
  "Silver Lady",   // aliases, comma-separated, or "" - exactly as the brief has it
  "Elf",           // species - exactly as the brief has it
  "Rivendell",     // faction - exactly as the brief has it
  55,              // strength
  86,              // mental
  55,              // weapon
  70,              // agility
  60,              // experience
  3000,            // age
  "Daughter of [[Celeborn]] and Galadriel, wife of Elrond, and the mother of Arwen, Elladan and Elrohir. She rode on the Nine Riders' hunting, and for many years walked between Imladris and her mother's realm.", // blurb
  [4500, "I"],     // vigour is "I", "T" or "M"
];
