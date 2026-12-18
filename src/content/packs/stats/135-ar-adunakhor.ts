// Arena stats for Ar-Adûnakhôr.
// Set from The Silmarillion ("Akallabêth") and its Appendix, by reading the text — brief: scripts/tmp-statsctx/135-ar-adunakhor.md
// Evidence: "the twentieth king took the sceptre of his fathers ... in the name of Adünakhör, Lord of the West, forsaking the Elven-tongues"; no deeds or age recorded, so the Númenórean king is set below the warrior-kings (Ar-Pharazôn, Tar-Atanamir) and in the 60s band.
import type { Row } from "../types.js";

export const row: Row = [
  "Ar-Adûnakhôr",  // name — exactly as the brief has it
  "Adûnakhôr,Herunúmen",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Númenor",  // faction — exactly as the brief has it
  66,  // strength
  70,  // mental
  60,  // weapon
  58,  // agility
  60,  // experience
  250,  // age
  "Twentieth King; the first to take the sceptre in an Adûnaic name, lord of the West in his own mouth.",  // blurb — reuse the brief's blurb unchanged
  [500, "T"],  // vigour is "I", "T" or "M"
];
