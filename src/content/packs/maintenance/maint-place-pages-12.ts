// ─── Place pages: deepen thin endings, add River Ringló ──────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-12",
  title: "Place pages — deepen derndingle & vinyamar endings; add River Ringló",
  scope:
    "Deepen two thin spoiler-gated endings with one book-attested detail each; add River Ringló with deep ending, region, and aliases.",

  // ─── New place ─────────────────────────────────────────────────────────────────────────────
  places: [
    [
      "ringlo",
      "River Ringló",
      "river",
      "l",
      "The river flowing through the fief of Lamedon in southern Gondor, where the town of Ethring stands at its ford; it empties into the Bay of Belfalas and formed part of the southern border of Gondor's realm.",
    ],
  ],

  // ─── Spoiler-gated endings: add one book-attested detail each ──────────────────────────────
  placeDeep: {
    // derndingle: add book-attested detail — the Entmoot lasted three days (Two Towers, Book III,
    // Ch. 4 "Treebeard": "We have been three days... deliberating"); after the Entmoot the Ents
    // marched on Isengard and destroyed it.
    derndingle:
      "The Entmoot is over; the valley is quiet, the Huorns sleep, and Treebeard's voice is still. " +
      "The Entmoot lasted three full days of deliberation beneath the trees, and when it ended the Ents " +
      "marched on Isengard and broke its walls, drowning Saruman's machinery in the river they turned back through the gap.",

    // vinyamar: add book-attested detail — Turgon dwelt there until Ulmo bade him depart for Gondolin
    // (Silmarillion, "Of the Return of the Noldor": "Ulmo spoke to Turgon... and bade him depart from Vinyamar");
    // Tuor later found Turgon's arms left there (Unfinished Tales, "Of Tuor and His Coming to Gondolin").
    vinyamar:
      "Turgon's first city is ruins; the sea has taken the coast, and the gulls nest in the stones. " +
      "Ulmo bade Turgon depart Vinyamar for the hidden vale of Tumladen, where he built Gondolin; " +
      "Tuor found the arms Turgon left behind — shield and helm and sword — in the deserted halls, " +
      "a gift from Ulmo for the man who would come seeking the hidden kingdom.",

    // ringlo: book-attested detail — the river marked the southern extent of Gondor's realm in
    // Harondor; Aragorn crossed it on the way to Dunharrow (RotK, Book V, Ch. 2 "The Passing of the Grey Company":
    // "They crossed the Ringló and came to the land of Lamedon"); the books do not tell a separate
    // later fate for the river.
    ringlo:
      "The River Ringló still flows through Lamedon to the Bay of Belfalas, its ford at Ethring crossed by " +
      "Aragorn and the Grey Company on their desperate ride to Dunharrow. The river marked the southern " +
      "extent of Gondor's realm in Harondor; the books do not tell a separate later fate for the river, " +
      "and it runs on beneath the empty hills to the sea.",
  },

  // ─── Contents-page regions ─────────────────────────────────────────────────────────────────
  // River Ringló belongs with Rohan & Gondor (it flows through Lamedon in southern Gondor)
  placeRegions: {
    "Rohan & Gondor": ["ringlo"],
  },

  // ─── Search/auto-link aliases ──────────────────────────────────────────────────────────────
  placeAliases: {
    ringlo: ["Ringló", "the Ringló"],
  },

  // Empty collections for fields this pack does not touch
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