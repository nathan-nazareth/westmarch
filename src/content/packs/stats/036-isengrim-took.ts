// Arena stats for Isengrim Took.
// Set from The Lord of the Rings (Prologue, "Concerning Hobbits" and "Of the Ordering of the Shire"; Appendix, Tooks of Great Smials) by reading the text — brief: scripts/tmp-statsctx/036-isengrim-took.md
// Prologue: the Took office of Thain "had ceased to be more than a nominal dignity"; the chief Took is "Isengrim the Second" and his son Bandobras (Bullroarer) is the fighter, so Isengrim is a great, wealthy Took head, not a warrior of record. Appendix: "Isengrim II (Tenth Thain of the Took Line) 1020-1123" — died at 103; age set at 60, a Thain in his prime.
import type { Row } from "../types.js";

export const row: Row = [
  "Isengrim Took",  // name — exactly as the brief has it
  "Isengrim II",    // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  48,               // strength
  64,               // mental
  42,               // weapon
  40,               // agility
  45,               // experience
  60,               // age
  "The Thain who dug the Great Smials.",  // blurb
  [130, "M"],       // vigour is "I", "T" or "M"
];
