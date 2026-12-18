// Arena stats for Tar-Vanimeldë.
// Set from The Silmarillion (Akallabêth, the line of Elros) by reading the text — brief: scripts/tmp-statsctx/132-tar-vanimelde.md
// Not named in the four books: numbers come from her house and race. Silmarillion (Akallabêth): after Tar-Ancalimon the Númenóreans
// "turned the more eagerly to pleasure and revelry"; the sceptre passed by right of birth to a daughter (Tar-Palantir's Miriel).
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Vanimeldë",  // name — exactly as the brief has it
  "Vanimeldë",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "Númenor",        // faction — exactly as the brief has it
  45,               // strength
  55,               // mental
  35,               // weapon
  45,               // agility
  40,               // experience
  40,               // age
  "Sixteenth ruler; a Ruling Queen who loved dancing more than ruling.", // blurb
  [90, "M"],        // vigour is "I", "T" or "M"
];
