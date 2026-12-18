// Arena stats for Turambar of Gondor.
// Set from The Lord of the Rings, Appendix A (the Tale of Years and the king-list, .tmp-books/home/home-5.txt) by reading the text - brief: scripts/tmp-statsctx/082-turambar-of-gondor.md
// "9. Turambar. born 397 lived 270 years died 667. He avenged his father, and conquered much territory eastwards." The Easterlings were driven out by him in 541, when he was 144: that victory sets his age.
// Stats follow the Gondorian royal line (Romendacil I, Atanatar II: maxAge 240, M); a warrior-king who avenged his father and won land in the East, so his arms and experience sit just above his father's.
import type { Row } from "../types.js";

export const row: Row = [
  "Turambar of Gondor", // name - exactly as the brief has it
  "Turambar King", // aliases
  "Man", // species
  "Gondor", // faction
  78, // strength - a king of the line of Anarion, hardened in the East
  74, // mental - a king's will and self-command in avenging his father
  84, // weapon - a war-king: he drove the Easterlings out and took land eastwards
  72, // agility - a king in his prime, quick in the field
  80, // experience - the Easterling war and the conquests eastwards
  144, // age - at the driving out of the Easterlings in 541 (born 397)
  "Ninth King; he avenged his father and took much land from the East.",
  [240, "M"], // mortal, as the Gondorian line of Romendacil I and Atanatar II
];
