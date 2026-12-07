// ─── Dictionary book-tag fix: Arda ──────────────────────────────────────────
// Corpus-verified: Arda appears in LotR appendices and main text, but is tagged "s" only.
// Fix: add "l" tag so Arda is tagged "l,s".
// Verified against .tmp-books/*.txt corpus (LOTR main text + appendices + Silmarillion).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-157",
  title: "Dictionary book-tag fix: Arda (s -> l,s)",
  scope:
    "Fix Arda dictionary entry under-claim: Arda appears in The Lord of the Rings " +
    "(Appendices and main text), so it should be tagged l,s not s.",

  // ─── Dictionary ────────────────────────────────────────────────────────────
  dictionary: [
    ["Arda", "The whole created world — the Earth and everything within it, given into the keeping of the Valar. In Quenya *Arda* means 'the Realm', the world with its atmosphere and its stars, as distinct from *Ea* ('Let these things Be!'), the universe entire. The Ainulindale tells how the Music of the Ainur was given a Vision by Eru Iluvatar, and those who desired it entered into it at the beginning of Time: thus Arda was made, and its history was already woven in the Music.", "Quenya", "l,s"],
  ],

  // ─── Characters, places, canonDuels, loreChecks unchanged ────────────────
  characters: {},
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
