// ─── Maintenance pass 199 — Tom Bombadil / Goldberry ───────────────────────────────────────
// Fix book tags: both tagged h,l but only appear in LOTR (fot/rotk), not The Hobbit.
// Tag → l per corpus verification.
// VERIFIED: tom-bombadil (corpus: LOTR only, no Hobbit entry); goldberry (corpus: LOTR only, no Hobbit entry).
// Both were h,l; corrected to l.
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: tom-bombadil goldberry — corrected book tags from h,l to l; tightened summaries, added book details"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-199",
  title: "Maintenance pass 199 — book tag correction for tom-bombadil and goldberry",
  scope: "Correct book tags from h,l to l for tom-bombadil and goldberry; tighten summaries, add book-attested details.",

  characters: {
    // Tom Bombadil: LOTR only (appears in FotR, Two Towers, RotK — never in The Hobbit).
    // Tag was h,l; corrected to l per corpus verification.
    "tom-bombadil": ["l",
      "The great mystery of The Lord of the Rings — a singing, skipping fellow in yellow boots who is older than the world and completely unbothered by the Ring. He dwells at the house of Tom Bombadil in the Old Forest, where he and Goldberry live apart from the wars of Men and Elves.",
      "The Ring has no power over him and he no power over it — which is why the Council at Rivendell rejected sending it to him: he would forget it, or lose it, or cast it away. Goldberry's answer when Frodo asks is the best the book gives: 'He is.' He is still in his wood, presumably, singing."],

    // Goldberry: LOTR only (appears in FotR and the RotK appendices — never in The Hobbit).
    // Tag was h,l; corrected to l per corpus verification.
    "goldberry": ["l",
      "Tom Bombadil's wife, the River-daughter. She appears like spring itself in the middle of the Old Forest, clad in silver-green with flowers in her girdle, and welcomes Frodo, Sam, Merry, and Pippin into Tom's house. The books describe her as the daughter of the River, but never reveal her true nature or what becomes of her after the hobbits leave the Old Forest.",
      "When asked who Tom is, she answers only that he is the Master of wood, water and hill — older than the Old Forest, and no fear in him. She and Tom remain beyond the War of the Ring entirely, untouched. She is never seen or mentioned in the events of the War of the Ring, not even in the appendices beyond her initial appearance with Tom."],
  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.
};