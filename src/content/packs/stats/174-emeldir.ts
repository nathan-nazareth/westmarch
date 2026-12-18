// Arena stats for Emeldir.
// Set from The Silmarillion by reading the text — brief: scripts/tmp-statsctx/174-emeldir.md
// Silmarillion (Dorthonion): Emeldir "whose mind was rather to fight beside her son and her husband than to flee"
// gathered the women and children, "gave arms to those that would bear them", and led them to Brethil. Will and leadership
// carry her; no deeds of arms are told of her. No age is given: set near her husband Barahir's (50), mother of a grown son.
import type { Row } from "../types.js";

export const row: Row = [
  "Emeldir",        // name — exactly as the brief has it
  "Emeldir the Manhearted", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "the First Age",  // faction — exactly as the brief has it
  50,               // strength
  85,               // mental
  55,               // weapon
  50,               // agility
  55,               // experience
  50,               // age
  "Beren's mother; she led the women and children of the First House from ruin.", // blurb
  [90, "M"],        // vigour is "I", "T" or "M"
];
