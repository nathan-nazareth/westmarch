// ─── Maintenance pack 70 — Book-verified guide corrections (batch 4) ──────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change what the corpus contradicts.
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-70",
  title: "Book-verified guide corrections: Bill Ferny, Gamling",
  scope:
    "Fix two character entries with claims not found in the books: " +
    "Bill Ferny (remove unsourced 'sold intelligence for silver', 'bag of bones for gold', 'sneered them out of the gate'); " +
    "Gamling (remove 'his axe notched with forty-two orcs' — that count is Gimli's, not Gamling's). " +
    "Descriptions tightened to match corpus exactly.",

  characters: {
    // ── bill-ferny (l) ───────────────────────────────────────────────────────
    // Corpus (FotR): Bill Ferny sells the hobbits a bony, underfed pony for
    // twelve silver pennies — "at least three times its worth". Nothing says
    // he sold intelligence to the Black Riders, or sold a "bag of bones", or
    // sneered anyone out of the gate.
    "bill-ferny": ["l",
      "A Bree ruffian who sells the hobbits a bony, underfed pony for twelve silver pennies — 'at least three times its worth'.",
      "At Bree the strangers called on him, and after the Scouring he went in with the strangers' side. Merry confronted him at his gate; he flung the key and fled into the night, 'never heard of again'."],

    // ── gamling (l) ──────────────────────────────────────────────────────────
    // Corpus (TTT): "Forty-two, Master Legolas!" he cried — Gamling says this
    // to Gimli, who replies 'Forty-two he hewed in the battle.' The forty-two
    // count is Gimli's axe-notching, not Gamling's.
    "gamling": ["l",
      "The old soldier of the Hornburg who leads the Westfold men at the Deeping Wall beside the boys too young to be there.",
      "He manned the Deeping Wall with the garrison's grandfathers when the young fell, and lived through the night that orcs broke the wall with Saruman's blasting-fire. When the day came, Gamling the Old came down from the Dike with Éomer and Gimli, and walked beside them in the light of a fair morning beside the Deeping-stream."],
  },

  // No places, dictionary, articles, or other changes in this batch.
  places: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};