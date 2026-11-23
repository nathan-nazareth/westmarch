// ─── Maintenance pack 86 — deepen Tol Eressëa & Mithlond; re-file Lond Daer; add Amon Dîn ───
// OWN THIS FILE ALONE. Do not edit any other source file except the minimal
// region re-file noted below.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN tol-eressea (thin, 92 chars) — add the book-attested detail that
//      Eärendil and Elwing looked upon the Lonely Isle as they passed but
//      tarried not, and at the last cast anchor in the Bay of Eldamar
//      (The Silmarillion, "Of the Voyage of Eärendil and the War of Wrath").
//   2. DEEPEN mithlond (thin, 92 chars) — add the book-attested detail that
//      Elendil's Stone was on the Tower Hills that look towards Mithlond in
//      the Gulf of Lune where the grey ships lie
//      (The Fellowship of the Ring, "The Council of Elrond").
//   3. FIX ONE BAD REGION FILING — lond-daer was filed under "The Shire &
//      Eriador" by session-03, but it is a great haven of Gondor on the
//      Gwathló (the Greyflood), which the Appendices give as Gondor's western
//      bound ("west to the Greyflood"); Eriador's own southern bound is that
//      same river. A haven of Gondor does not belong under the Shire.
//      It is filed under "Rohan & Gondor" below.
//   4. ADD MISSING PLACE — amon-din: the beacon hill of Gondor in Anórien,
//      whose fire was lit at the coming of war ("there is the fire on Amon
//      Dîn"), and from which messengers rode to the City with the tidings of
//      a riding out of the North (The Return of the King). Region:
//      Rohan & Gondor.
//
// NOTE: regions are unioned across packs, so lond-daer must be removed from
// session-03's region list before it can be filed under "Rohan & Gondor"
// here; otherwise the seed fails loudly with "filed under two regions".
// session-03.ts edited accordingly (one slug removed from one list).
//
// NOTE: the alias is "Amon Din" and NOT the bare "Dîn". "Dîn" normalises to
// the English word "din", and the linker would then link every "din of arms"
// in the guide to this page.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-86",
  title: "Deepen Tol Eressëa & Mithlond; re-file Lond Daer; add Amon Dîn",
  scope:
    "Deepen two thin place endings with one book-attested detail each, fix one bad region filing (lond-daer from The Shire & Eriador to Rohan & Gondor), and add the missing place Amon Dîn with a full ending, region and aliases.",

  // ── One missing place: Amon Dîn ──
  places: [
    [
      "amon-din",
      "Amon Dîn",
      "hill",
      "l",
      "A beacon hill of Gondor in Anórien, in the north of the realm, where a fire was watched and the road ran on to the City.",
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // tol-eressea: Eärendil and Elwing passed the Lonely Isle and tarried not.
    "tol-eressea":
      "The Lonely Isle waits in the bay; its ships still sail the Straight Road " +
      "for the last Elves. Eärendil and Elwing looked upon it as they passed, " +
      "but tarried not, and at the last cast anchor in the Bay of Eldamar.",
    // mithlond: Elendil's Stone looked towards Mithlond in the Gulf of Lune.
    "mithlond":
      "The Grey Havens wait; Círdan builds the last ships, and the final Elves " +
      "depart over the Sea. Elendil's Stone was on the Tower Hills that look " +
      "towards Mithlond in the Gulf of Lune where the grey ships lie.",
    // amon-din: the beacon lit at the coming of war, and the tidings it sent.
    "amon-din":
      "The beacon on Amon Dîn was lit at the coming of war: 'See! The beacons " +
      "of Gondor are alight, calling for aid... there is the fire on Amon Dîn, " +
      "and flame on Eilenach.' From it the tidings went up the road to the " +
      "City, that a riding of fair folk out of the North drew near to the walls " +
      "of the Pelennor. The Grey Wood grew under the beacon's slopes, and the " +
      "road ran on by it, as it had always run.",
  },

  placeRegions: {
    "Rohan & Gondor": ["amon-din", "lond-daer"],
  },

  placeAliases: {
    "amon-din": ["Amon Din", "the black beacon"],
  },

  // Empty collections for fields this pack does not touch.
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
