// Arena stats for Durin III.
// Set from The Silmarillion, The Hobbit and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/194-durin-iii.md
// Not named in the books; set from his kindred. "the kindred of Durin of Moria fought against Sauron" (Silmarillion, Dagorlad);
// Moria's Dwarves are "tough and hard to tame" (Silmarillion, Rings of Power), and Thror's line is the peer band (Thror 278, Balin 231).
import type { Row } from "../types.js";

export const row: Row = [
  "Durin III",     // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",         // species — exactly as the brief has it
  "Moria",         // faction — exactly as the brief has it
  74,              // strength
  70,              // mental
  76,              // weapon
  66,              // agility
  70,              // experience
  250,             // age
  "The Durin to whom the Ring was given in Moria.", // blurb
  [700, "T"],      // vigour is "I", "T" or "M"
];
