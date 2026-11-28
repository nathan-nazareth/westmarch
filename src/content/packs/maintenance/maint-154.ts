// ─── Place pages: fix cuivienen/helcar region, deepen thin endings ─────────────
// Verified against .tmp-books/*.txt (LOTR main text + appendices + Silmarillion).
// Changes: re-file cuivienen and helcar from invalid "The Far East" to "Harad, Khand & Rhûn";
//   deepen emyn-muil with book detail (Gwaihir watched River from Emyn Muil; orc-march from Emyn Muil to Fangorn);
//   deepen pelennor-fields with book detail (Mounds of Mundburg; singers gave each people a verse).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-154",
  title: "Place pages — fix cuivienen/helcar region filing; deepen Emyn Muil & Pelennor Fields",
  scope:
    "Fix two bad region filings (cuivienen, helcar from invalid 'The Far East' to 'Harad, Khand & Rhûn'). Deepen two thin placeDeep entries with one book-attested detail each: Emyn Muil (Gwaihir watched the River from Emyn Muil; orcs marched from Emyn Muil to Fangorn), Pelennor Fields (Mounds of Mundburg; singers gave each people a verse).",

  // ─── Places ────────────────────────────────────────────────────────────────
  places: [],

  // ─── Region filing: fix cuivienen & helcar ────────────────────────────────
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
  },

  // ─── Deep endings: add one book-attested detail each ──────────────────────
  placeDeep: {
    "emyn-muil":
      "The hills are bleak still; the Fellowship was broken here, the statues of the Kings watch, and the Anduin flows on. Gwaihir the Windlord watched the River from the Emyn Muil, and the orc-host that took Merry and Pippin marched north from these hills to Fangorn.",

    "pelennor-fields":
      "The Mounds of Mundburg stand; the fallen are honoured, the walls are rebuilt, and the grass grows over the battle. Singers gave each people a verse and each king a stone upon the Mounds of Mundburg beneath Minas Tirith.",
  },

  // ─── Aliases ──────────────────────────────────────────────────────────────
  placeAliases: {},

  // ─── Other fields unchanged ──────────────────────────────────────────────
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