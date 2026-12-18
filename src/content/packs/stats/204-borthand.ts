// Arena stats for Borthand.
// Set from The Silmarillion (and Unfinished Tales/History notes on the Sons of Bor) by reading the text — brief: scripts/tmp-statsctx/204-borthand.md
// "The sons of Bör were Borlad, Borlach, and Borthand; and they followed Maedhros and Maglor, and ... were faithful";
// at the Nirnaeth "the sons of Bor slew Ulfast and Ulwarth ere they themselves were slain". A loyal Easterling son, a notch below his father Bor (60.5).
import type { Row } from "../types.js";

export const row: Row = [
  "Borthand",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  62,              // strength
  58,              // mental
  60,              // weapon
  56,              // agility
  42,              // experience
  27,              // age
  "Bor's son, who died avenging his father's faith.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
