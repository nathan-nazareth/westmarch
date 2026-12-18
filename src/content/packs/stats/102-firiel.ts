// Arena stats for Fíriel.
// Set from the Lord of the Rings (Malbeth's seer-word on "Arvedui, last king at Fornost"), the Silmarillion (the last king Eärnur's line), and the Gondor king-list in .tmp-books/home/home-5.txt (Ondohir's daughter Firiel, born 1896, wed to Arvedui 1940; Ondohir fell 1944).
// Brief: scripts/tmp-statsctx/102-firiel.md. The four books never name her and give no deed; she is a king's daughter and claimant's wife, not a fighter, so low arms with a strong will and an age of 48 at her father's fall.
import type { Row } from "../types.js";

export const row: Row = [
  "Fíriel",             // name — exactly as the brief has it
  "Firiel",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                // species — exactly as the brief has it
  "Gondor",             // faction — exactly as the brief has it
  24,                   // strength
  72,                   // mental
  10,                   // weapon
  38,                   // agility
  14,                   // experience
  48,                   // age
  "Daughter of Ondoher; her marriage to Arvedui was refused a crown.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],            // vigour is "I", "T" or "M"
];
