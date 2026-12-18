// Arena stats for Fatty Lumpkin.
// Set from The Lord of the Rings (The Fellowship of the Ring, Bk I ch. 7) by reading the text — brief: scripts/tmp-statsctx/051-fatty-lumpkin.md
// Tom calls him "my Lumpkin"; he is "larger, stronger, fatter (and older)" than the hobbits' ponies, "who could move much faster than his girth promised", and wanders the hillsides free.
// No battle, no arms: a pony's worth of strength and steadiness, with Tom's wisdom as his only native gift.
import type { Row } from "../types.js";

export const row: Row = [
  "Fatty Lumpkin",
  "",
  "Horse",
  "the Shire",
  40, // strength — "larger, stronger, fatter" than the hobbits' ponies, but still a pony
  50, // mental — steady and wise, "his words of wisdom take all their fear away"
  10, // weapon — no craft of war; hooves and a sturdy back only
  40, // agility — "could move much faster than his girth promised"
  30, // experience — a free hillside pony of the Downs; no battles seen
  26, // age — "old", but still sound and well past full strength
  "Tom Bombadil's fat and wise pony.",
  [100, "M"],
];
