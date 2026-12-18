// Arena stats for Bungo Baggins.
// Set from The Hobbit and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/006-bungo-baggins.md
// Hobbit ch. 1: the Bagginses "were respectable ... they never had any adventures or did anything unexpected";
// Bungo built the finest hole for Belladonna and "there they remained to the end of their days". No deeds of arms.
import type { Row } from "../types.js";

export const row: Row = [
  "Bungo Baggins",  // name — exactly as the brief has it
  "Bungo",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  42,               // strength
  56,               // mental
  28,               // weapon
  34,               // agility
  18,               // experience
  80,               // age
  "Bilbo Baggins' father; he built Bag End.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],       // vigour is "I", "T" or "M"
];
