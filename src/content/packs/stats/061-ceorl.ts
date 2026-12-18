// Arena stats for Ceorl.
// Set from The Lord of the Rings (The Two Towers) by reading the text — brief: scripts/tmp-statsctx/061-ceorl.md
// Two Towers: a weary rider "with dinted helm and cloven shield" rides back alone at dusk, reporting the Fords of Isen lost; he kneels offering his "notched sword" and is given a fresh horse. A common rider of Westfold, not a marshal.
import type { Row } from "../types.js";

export const row: Row = [
  "Ceorl",
  "",
  "Man",
  "Rohan",
  58, // strength — a rider who has ridden hard and fought a rout, but no captain's weight
  48, // mental — steady enough to ride back alone to the king's host, not a leader of men
  60, // weapon — a trained Rider of the Mark, sword and spear, with a notched blade
  60, // agility — a horseman's quickness in the saddle, as his fresh horse is given him at once
  50, // experience — has seen the Fords of Isen and the rout of the Westfold Riders
  32, // age — no age given; a grown fighting man of the éored
  "The rider who brought news of defeat from the Fords of Isen.",
  [90, "M"],
];
