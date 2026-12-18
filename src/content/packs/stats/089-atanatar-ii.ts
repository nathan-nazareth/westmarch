// Arena stats for Atanatar II.
// Set from the Gondor chronology in the History of Middle-earth corpus (.tmp-books/home/home-5.txt, Atanatar II "Surnamed Alkarin, the Glorious") by reading the text - brief: scripts/tmp-statsctx/089-atanatar-ii.md
// "In his time... Gondor reached the height of its power... But Atanatar in fact did nothing to increase this power, and lived mostly in splendour and ease. The waning of Gondor began before he died, and the watch on the borders was neglected." No battle or combat is recorded for him: a king of peace and display, not a warrior.
// The chronology gives him 249 years of life, which the Man maxAge of 90 cannot hold; judged at 60, a king in his prime, with the Mortal curve applied from that age.
import type { Row } from "../types.js";

export const row: Row = [
  "Atanatar II",   // name - exactly as the brief has it
  "Atanatar Alcarin,Alcarin", // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Gondor",        // faction - exactly as the brief has it
  60,              // strength - a grown king's body, no hard campaigning recorded
  70,              // mental - the presence and magnificence of a king at the height of Gondor
  44,              // weapon - a king's training, but "no warrior": no war is recorded under him
  44,              // agility - unremarkable; he lived "in splendour and ease"
  38,              // experience - a long peace; the borders were neglected in his time
  60,              // age - a king in his prime; the books give 249 years, beyond a Man's span here
  "Sixteenth King, the Glorious — under whom Gondor peaked and began to decline.",
  [90, "M"],       // vigour is "I", "T" or "M"
];
