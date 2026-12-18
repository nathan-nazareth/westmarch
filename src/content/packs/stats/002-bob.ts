// Arena stats for Bob.
// Set from The Lord of the Rings (Fellowship, ch. 7 "At the Sign of the Prancing Pony") by reading the text — brief: scripts/tmp-statsctx/002-bob.md
// Bob is only a stable-hand: he fetches the landlord's ponies, "routs out" help, and bargains sensibly with Bill Ferny; no arms or battle are recorded.
import type { Row } from "../types.js";

export const row: Row = [
  "Bob",           // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "Bree",          // faction — exactly as the brief has it
  44,              // strength
  40,              // mental
  24,              // weapon
  42,              // agility
  16,              // experience
  32,              // age
  "The second stable-lad of The Prancing Pony in Bree.", // blurb
  [130, "M"],      // vigour is "I", "T" or "M"
];
