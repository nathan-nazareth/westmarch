// Arena stats for Tar-Amandil.
// Set from The Silmarillion ("Akallabêth", the early kings of Númenor) by reading the text — brief: scripts/tmp-statsctx/123-tar-amandil.md
// The books never name Tar-Amandil; the king-list gives no deed or age. The early Dúnedain "increased in stature both of mind and body", but became "men of peace" and mariners, not warriors, so his arms sit below the warlike kings (Tar-Minastir, Tar-Aldarion) and within the Númenórean royal band; age 300 of a 500-year Tough span.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Amandil",   // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Númenor",       // faction - exactly as the brief has it
  74,              // strength
  78,              // mental
  72,              // weapon
  70,              // agility
  70,              // experience
  300,             // age
  "Third King of Númenor.", // blurb - exactly as the brief has it
  [500, "T"],      // vigour is "I", "T" or "M"
];
