// Arena stats for Goldilocks Gardner.
// Set from The Lord of the Rings (Appendix C: Gamgee/Took genealogy, she wed Faramir I) and the Epilogue draft (History of Middle-earth, Sauron Defeated) by reading the text — brief: scripts/tmp-statsctx/048-goldilocks-gardner.md
// The Epilogue's birthday reading of March 1436: "Goldilocks was only five years old" — the books leave her a child, so the stats are a child's.
import type { Row } from "../types.js";

export const row: Row = [
  "Goldilocks Gardner",  // name — exactly as the brief has it
  "Goldilocks",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",              // species — exactly as the brief has it
  "the Shire",           // faction — exactly as the brief has it
  14,                    // strength
  40,                    // mental
  6,                     // weapon
  24,                    // agility
  0,                     // experience
  5,                     // age
  "Daughter of Sam and Rose; wife of Faramir Took.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],            // vigour is "I", "T" or "M"
];
