// Arena stats for Fimbrethil.
// Set from The Lord of the Rings (Treebeard) and The Silmarillion (index) by reading the text — brief: scripts/tmp-statsctx/213-fimbrethil.md
// Treebeard's song: "Fimbrethil, of Wandlimb the lightfooted", an Entmaiden of the youth of the world; the Entwives "gave their minds to the lesser trees",
// "bent and browned by their labour", desired order and peace, and were never a war-people. Ents are not fighters here, so WEAPON and EXP stay low.
import type { Row } from "../types.js";

export const row: Row = [
  "Fimbrethil",    // name — exactly as the brief has it
  "Wandlimb",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Ent",           // species — exactly as the brief has it
  "the Entwives",  // faction — exactly as the brief has it
  60,              // strength
  70,              // mental
  20,              // weapon
  65,              // agility
  20,              // experience
  8000,            // age
  "The Entwife Treebeard loved and lost.", // one short line — reuse the brief's blurb unchanged
  [14000, "I"],    // vigour is "I", "T" or "M"
];
