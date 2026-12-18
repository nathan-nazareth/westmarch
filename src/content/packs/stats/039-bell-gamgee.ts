// Arena stats for Bell Gamgee.
// Set from The Lord of the Rings (Bagshot Row and the Gamgee household) by reading the text — brief: scripts/tmp-statsctx/039-bell-gamgee.md
// The books never name her: she is only "the Gaffer's" household in Number 3 Bagshot Row, a poor hobbit family
// (Gaffer Gamgee gets potatoes and ointment at the Party; the Gamgees are watched like any cottage). No deeds, no arms.
import type { Row } from "../types.js";

export const row: Row = [
  "Bell Gamgee",   // name — exactly as the brief has it
  "Bell Goodchild", // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  36,              // strength
  50,              // mental
  16,              // weapon
  30,              // agility
  15,              // experience
  68,              // age
  "The Gaffer's wife and Sam's mother.", // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
