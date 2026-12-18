// Arena stats for Snowmane.
// Set from The Lord of the Rings (The Two Towers, Return of the King) by reading the text — brief: scripts/tmp-statsctx/052-snowmane.md
// Two Towers: "Snowmane snorted and reared, eager to follow", and out of the Hornburg "his horse was white as snow, golden was his shield, and his spear was long".
// Return of the King: he "sprang away" before his own banner and was "borne up on Snowmane like a god of old"; his stone reads "Lightfoot's foal, swift Snowmane".
import type { Row } from "../types.js";

export const row: Row = [
  "Snowmane",
  "",
  "Horse",
  "Rohan",
  55, // strength — a great white war-horse of the mearas blood that carried the king in full armour
  45, // mental — faithful, eager, steady under the terror of the Nazgûl's darkness
  24, // weapon — fights under his rider's lance and with weight and hoof, as Shadowfax does
  88, // agility — "swift Snowmane", but never the like of Shadowfax, who vanished like an arrow from the bow
  62, // experience — Helm's Deep, the muster, the Ride of the Rohirrim and the charge at the Pelennor
  28, // age — a prime, seasoned king's mount when he fell at the Pelennor
  "Théoden's horse, faithful to the end.",
  [100, "M"],
];
