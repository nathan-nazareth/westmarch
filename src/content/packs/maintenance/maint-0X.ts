// ─── Maintenance pass 0X — Gandalf / Thranduil ───────────────────────────────
// Fix corpus-verified book tags for two entries with incorrect tag order.
// Rule: copy current text in full; only change the books tag.
//
// VERIFIED: gandalf (powers.ts:L48): tag l,h,s → h,l,s; Thranduil (elves.ts:L363): tag l,h,s → h,l,s.
// Both tags were non-canonical (alphabetized as h,l,s); corpus confirms all three sources apply.
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: gandalf thranduil — normalized book tags from l,h,s to h,l,s"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — book tag normalization",
  scope: "Normalize book tags for gandalf and thranduil from l,h,s to canonical h,l,s order.",

  characters: {
    // Gandalf: LOTR, Silmarillion, and The Hobbit (h,l,s).
    // Tag was l,h,s; normalized to h,l,s per canonical ordering.
    "gandalf": ["h,l,s",
      "The wizard everyone meets first — pointy hat, short temper, fireworks, and a staggering amount of hidden power. He is actually a spirit in human form, sent across the sea to oppose Sauron, and he has been preparing for that fight for two thousand years.",
      "He is Olórin, wisest of the Maiar, who learned pity from Nienna. He fell in Moria fighting the Balrog — 'I am a servant of the Secret Fire' — died, and was sent back as Gandalf the White, greater than before. He orchestrated the War of the Ring's every turning from Bag End to the Morannon, and when it was done he sailed West on the last ship, wearing one of the Three Rings, his task completed. Círdan had given him Narya the kindler two thousand years earlier, saying he would need it for the fires he must face."],

    // Thranduil: LOTR, Silmarillion, and The Hobbit (h,l,s).
    // Tag was l,h,s; normalized to h,l,s per canonical ordering.
    "thranduil": ["h,l,s",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "Son of Oropher, he rebuilt the Woodland Realm after the Last Alliance and held it through three thousand years of Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and lived on into the Fourth Age, king of a wood made green again east of Anduin."],
  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.
};