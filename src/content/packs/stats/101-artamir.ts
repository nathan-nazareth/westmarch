// Arena stats for Artamir.
// Set from The Return of the King (Appendix A, Ondoher/Ondohir entry) and the Tale of Years, 1944, by reading the text — brief: scripts/tmp-statsctx/101-artamir.md
// "Ondohir and both his sons Faramir and Artamir fell in battle" in Ithilien against the Wainriders and the Haradrim. No age or deed is given: a grown son of the king who died in the field with his father, so a prince's band, below the captains and the Steward.
import type { Row } from "../types.js";

export const row: Row = [
  "Artamir",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  66,              // strength
  60,              // mental
  66,              // weapon
  58,              // agility
  56,              // experience
  40,              // age
  "Heir of King Ondoher, slain with his father.",  // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
