// ─── Place pages: add Dunland ──────────────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-9",
  title: "Place pages — add Dunland",
  scope: "Add missing place Dunland with deep ending, region, and aliases.",

  // ─── New place: Dunland ───────────────────────────────────────────────────
  // Book-attested: FoTR "The Council of Elrond" (Dunland west of Isengard); TT "The Muster of Rohan" (wild men of the Dunland fells);
  // ROTK "The Muster of Rohan" (Dunlendings), "The Passing of the Grey Company" (passed over the borders of Dunland);
  // Appendix B (Third Age): Stoors came from Dunland; Helm's horn tale lasted long in Dunland.
  places: [
    [
      "dunland",
      "Dunland",
      "region",
      "l",
      "The wild land west of Isengard in the north of Eriador, between the Misty Mountains and the Greyflood. " +
      "Here the Stoors dwelt long before migrating to the Shire, and the wild Men of the Dunland fells — " +
      "the Dunlendings — harried the borders of the Mark for centuries, fighting at the Battles of the Fords of Isen " +
      "and Helm's Deep. The tale of Helm's horn lasted long in Dunland.",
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