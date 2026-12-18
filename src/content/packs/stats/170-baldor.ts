// Arena stats for Baldor.
// Set from The Lord of the Rings (Two Towers, III.8 "The Muster of Rohan"; III.6 "The King of the Golden Hall"; Appendix A) by reading the text - brief: scripts/tmp-statsctx/170-baldor.md
// Théoden tells how Baldor son of Brego, in a rash vow drunk at the feast that hallowed Meduseld, passed the Door of the Dead alone and was never seen again; he never came to the high seat he was heir to. No battle or deed is recorded, so he is a young, bold heir of the Eorlingas, set near his father Brego (raw ~46) and below the warriors of the Mark.
import type { Row } from "../types.js";

export const row: Row = [
  "Baldor",        // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Rohan",         // faction - exactly as the brief has it
  52,              // strength
  42,              // mental
  52,              // weapon
  52,              // agility
  22,              // experience
  24,              // age
  "Brego's son and heir, who walked the Paths of the Dead and never returned.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
