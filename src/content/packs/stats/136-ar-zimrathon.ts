// Arena stats for Ar-Zimrathôn.
// Set from The Silmarillion (Akallabêth) by reading the text — brief: scripts/tmp-statsctx/136-ar-zimrathon.md
// The books never name him: the Akallabêth gives the 20th (Ar-Adûnakhôr) and 23rd (Ar-Gimilzôr) kings and says the
// Kings' lives "waned" and their hearts "hardened" in between. No deed is recorded, so he sits in the proud-king band with a guessed age.
import type { Row } from "../types.js";

export const row: Row = [
  "Ar-Zimrathôn",  // name — exactly as the brief has it
  "Zimrathôn",     // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  82,              // strength
  70,              // mental
  78,              // weapon
  64,              // agility
  62,              // experience
  50,              // age
  "Twenty-first King.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
