// Arena stats for Fimbrethil.
// Set from The Lord of the Rings (Treebeard) and The Silmarillion (index) by reading the text — brief: scripts/tmp-statsctx/213-fimbrethil.md
// Treebeard's song: "Fimbrethil, of Wandlimb the lightfooted, in the days of our youth" — an Ent-kin of great strength, but the Entwives "gave their minds to the lesser trees"
// and desired order and peace, not war; "bent and browned by their labour" in later years. Her WEAPON and EXP stay low; her body and lightness are Ent-kin.
import type { Row } from "../types.js";

export const row: Row = [
  "Fimbrethil",    // name — exactly as the brief has it
  "Wandlimb",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Ent",           // species — exactly as the brief has it
  "the Entwives",  // faction — exactly as the brief has it
  80,              // strength
  70,              // mental
  30,              // weapon
  70,              // agility
  30,              // experience
  8000,            // age
  "The Entwife Treebeard loved and lost.", // one short line — reuse the brief's blurb unchanged
  [14000, "I"],    // vigour is "I", "T" or "M"
];
