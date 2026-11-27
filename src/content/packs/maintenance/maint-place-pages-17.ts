// ─── Place pages: deepen Derndingle & Tol Sirion endings, add Nenuial ────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only; no rewrites.
// Note: ered-engrin remains under "The Misty Mountains & the North" in maint-38; its base region
// should move to "Beleriand — the Drowned West" but that pack conflicts.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-17",
  title: "Place pages — deepen Derndingle & Tol Sirion endings; add Nenuial",
  scope:
    "Deepen two spoiler-gated endings with one book-attested detail each; add Lake Nenuial (Lake Evendim) with deep, region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // derndingle: add book-attested detail — it is the traditional Entmoot place,
    // "where we have always met" (Treebeard, Two Towers, "The Voice of Saruman")
    "derndingle":
      "The Entmoot is over; the valley is quiet, the Huorns sleep, and Treebeard's voice is still. " +
      "This is the place where the Ents have always met for Entmoot, 'where we have always met' " +
      "(Treebeard, Two Towers, \"The Voice of Saruman\"); the dale still echoes with their ancient song.",

    // tol-sirion: add book-attested detail — Finrod built Minas Tirith here,
    // Sauron took it and made it Tol-in-Gaurhoth (Silmarillion, "Of the Return of the Noldor")
    "tol-sirion":
      "The Isle of Werewolves is clean; Lúthien and Huan threw down the tower, and the grass is green. " +
      "Finrod built the first Minas Tirith here, a mighty watch-tower on the Sirion; Sauron took it by assault " +
      "and made it his stronghold of terror, until Lúthien and Huan cast him down (Silmarillion, \"Of the Return of the Noldor\").",

    // nenuial: the lake endures; Annúminas is rebuilt in the Fourth Age
    // (LOTR Appendix A, "The North-kingdom and the Dúnedain")
    "nenuial":
      "The lake endures, its waters unchanged. King Elessar rebuilt Annúminas " +
      "on its western shore in the Fourth Age, and the Dúnedain returned to dwell there; " +
      "the towers of Emyn Beraid still look towards the water, and the stars " +
      "are reflected in Nenuial as they were when the Elves first awoke.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // New place: nenuial (Lake Nenuial / Lake Evendim) filed under The Shire & Eriador.
  // ered-engrin remains in "The Misty Mountains & the North" (maint-38); base fix pending.
  placeRegions: {
    "The Shire & Eriador": ["nenuial"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "derndingle": [],
    "tol-sirion": ["Tol Sirion", "Isle of Sirion", "Minas Tirith (Tol Sirion)", "Isle of Werewolves"],
    "nenuial": ["Lake Evendim", "Lake Nenuial", "Evendim", "Nenuial"],
  },

  // ─── New place: Lake Nenuial (Lake Evendim) ───────────────────────────────
  places: [
    [
      "nenuial",
      "Lake Nenuial (Lake Evendim)",
      "lake",
      "l",
      "The great lake in Eriador beside which Elendil built his chief city, Annúminas. " +
      "Its Sindarin name Nenuial means 'twilight water' (minuial, dawn; aduial, evening), " +
      "translated by the Hobbits as Lake Evendim. The North Downs rise to its west, " +
      "and the Baranduin (Brandywine) flows from its southern end. " +
      "After the fall of Arnor the city stood empty for a thousand years, " +
      "until King Elessar rebuilt Annúminas in the Fourth Age.",
    ],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────
  characters: {},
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
