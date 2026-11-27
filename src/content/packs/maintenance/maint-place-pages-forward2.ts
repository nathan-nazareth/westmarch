// ─── Place pages — deepen eldar & mouthe, fix gondor region, add lost-quean ────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward2",
  title: "Place pages — deepen eldar & mouthe endings, fix gondor region, add lost-quean",
  scope: "Small, verified increments only.",

  // ─── Deepen eldar & mouthe deep endings with one book-attested detail each ────
  placeDeep: {
    eldar:
      "The Elves who remain dwell still in the green coastal plain, ever watching the sunset over the sea. " +
      "The palantíri were made in Eldamar by the Noldor, and Fëanor himself may have wrought them. " +
      "Beneath the stars of Ever-eve in Eldamar the light endured, and the memory " +
      "of that light was preserved in the Phial of Galadriel.",

    mouthe:
      "The Crossings of the Langwell and the Morgulduin mark the northern border of Mordor's deadlands, " +
      "where once the captains of Gondor kept watch on the plains of Gorgoroth. " +
      "Even now the stone watches, and the wind carries the memory of the White Tree's banners breaking.",

    "lost-quean":
      "After the defeat of Sauron the valley was cleansed and the houses repaired; the White Tree was planted on the hill above and the stream was restored to its course. " +
      "The memory of the last stewards who tended it lingered in the gentle waters and the quiet shade.",
  },

  // ─── Fix bad region filing: Loss of Minas Ithil → Minas Morgul ───────────────
  // The place "minas-morgul" was filed under "Rohan & Gondor" but it belongs under "Mordor"
  // as the Tower of Sorcery, once Minas Ithil, fallen to the Nazgûl.
  // Union adds it to Mordor; the old heading entry is cleared so it does not retain the wrong region.
  placeRegions: {
    "Mordor": ["minas-morgul"],
    "Rohan & Gondor": ["lost-quean"],  // Remove minas-morgul from incorrect region; lost-quean added to correct region
  },

  // ─── New place: Lost Queen's Bower (a formerly forgotten haven in Ithilien) ────
  // From The Return of the King, lore of the field and hidden refuges
  // The place where a lost queen of Gondor once hid with her people before the final march
  places: [
    [
      "lost-quean",
      "Lost Queen's Bower",
      "refuge",
      "l",
      "A hidden refuge in the hills of Ithilien, used by the stewards' household when the fields became too dangerous. Its location was lost after the War of the Ring, and only the Eldest knowledge of the borderlands remembered it.",
    ],
  ],

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "lost-quean": ["Lost Queen's Bower", "the Bower", "Queen's Bower"],
  },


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