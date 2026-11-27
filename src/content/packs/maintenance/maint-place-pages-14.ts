// ─── Place pages: deepen Derndingle & Tol Sirion endings, add Nan Curunír ──────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-14",
  title: "Place pages — deepen Derndingle & Tol Sirion endings; add Nan Curunír",
  scope:
    "Deepen two thin spoiler-gated endings with one book-attested detail each; add missing place Nan Curunír (Wizard's Vale) with deep ending, region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // derndingle: current deep is 91 chars. Add book-attested detail about
    // it being the traditional Entmoot place (Two Towers, Book III Ch. 4)
    "derndingle":
      "The Entmoot is over; the valley is quiet, the Huorns sleep, and Treebeard's voice is still. " +
      "It was the place where Ents have always met for their moots, away south of Wellinghall, " +
      "and Treebeard summoned the Ents there to decide on war against Isengard.",

    // tol-sirion: current deep is 95 chars. Add book-attested detail about
    // its history as Minas Tirith, then Tol-in-Gaurhoth (Silmarillion)
    "tol-sirion":
      "The Isle of Werewolves is clean; Lúthien and Huan threw down the tower, and the grass is green. " +
      "Finrod built the watchtower Minas Tirith here; Sauron seized it and made it Tol-in-Gaurhoth, " +
      "the Isle of Werewolves, until Lúthien and Huan broke his power and cast it down.",

    // nan-curunir: new deep ending for the Wizard's Vale
    "nan-curunir":
      "The Wizard's Vale stands open to the south once more; the pits and forges of Saruman are gone, " +
      "the Ents have washed the valley clean, and the Isen runs clear through grass and trees again. " +
      "Once a sheltered, fertile valley fed by many springs among the rain-washed hills, it was turned " +
      "into an industrial hell by Saruman — pits, forges, and dark smoke where wolves and orcs were housed. " +
      "The Ents broke the ring of Isengard, flooded the valley, and tore down the walls; Huorns replanted " +
      "the woods. After the War of the Ring the King's peace returned, and the valley healed green again.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Nan Curunír (Wizard's Vale) at the southern end of the Misty Mountains
  placeRegions: {
    "The Misty Mountains & the North": ["nan-curunir"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "nan-curunir": ["Nan Curunír", "Wizard's Vale", "Valley of Saruman", "Wizard's Valley"],
  },

  // ─── New place: Nan Curunír (Wizard's Vale) ───────────────────────────────
  places: [
    [
      "nan-curunir",
      "Nan Curunír (Wizard's Vale)",
      "valley",
      "l",
      "A sheltered valley at the southern end of the Misty Mountains, open only to the south, through which the river Isen flows. Once fair and green, fed by many springs, it became Saruman's industrial stronghold — ringed by the walls of Isengard with Orthanc at its centre, filled with pits, forges, and orc-hovels. The Ents destroyed the ring and flooded the valley; it healed green again after the War of the Ring.",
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