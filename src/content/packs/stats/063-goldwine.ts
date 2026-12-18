// Arena stats for Goldwine.
// Set from The Lord of the Rings (Return of the King, Book V, the funeral feast of Théoden) by reading the text — brief: scripts/tmp-statsctx/063-goldwine.md
// The books name him only once, in the minstrel's roll of the Lords of the Mark: "Frja, and Frjawine, and Goldwine, and Djor, and Gram". No deeds, no age. He sits in the same early band as his father Fréawine, a little lower in arms for a reign the books never describe as warlike; age about forty-eight is assumed.
import type { Row } from "../types.js";

export const row: Row = [
  "Goldwine",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  44,              // strength
  44,              // mental
  42,              // weapon
  40,              // agility
  40,              // experience
  48,              // age
  "Sixth king of the Mark; a reign of plenty.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
