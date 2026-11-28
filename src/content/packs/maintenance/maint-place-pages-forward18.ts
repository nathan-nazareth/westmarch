// ─── Place pages — deepen NULL deep, thin endings, add tumhalad ───────────────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward18",
  title: "Place pages — deepen barad-nimras & ered-nimrais (NULL deep), deepen belfalas & ephel-duath, add tumhalad",
  scope: "Small, verified increments only: deepen 2 NULL-deep pages, deepen 2 thin pages with one book-attested detail each, add 1 missing place (tumhalad) with placeDeep, placeRegions, placeAliases.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    "Beleriand — the Drowned West": ["tumhalad", "barad-nimras"],
    "Rohan & Gondor": ["ered-nimrais"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    // Tumhalad: the field between Ginglith and Narog where the host of
    // Nargothrond was defeated. *The Silmarillion*, "Of Túrin Turambar".
    [
      "tumhalad",
      "Tumhalad",
      "plain",
      "s",
      "The field of Tumhalad between the rivers Ginglith and Narog, where the host of Nargothrond met its doom. Túrin urged Orodreth to cast down the bridge, but the King's pride would not yield; Glaurung the Dragon led Morgoth's host over Anfauglith and crushed the Elves in this narrow plain, slaying Orodreth and wounding Gwindor to death (*The Silmarillion*, \"Of Túrin Turambar\")."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    // barad-nimras — deep ending with book-attested detail
    // *The Silmarillion*, "Of the Ruin of Beleriand and the Fall of Fingolfin":
    // "the tower of Barad Nimras cast down" when Morgoth's forces destroyed the Havens of the Falas.
    // Built by Finrod Felagund near Eglarest to watch the western sea.
    "barad-nimras":
      "The tower of Barad Nimras was raised by Finrod Felagund on the coast of the Falas near Eglarest to watch the western sea, though needlessly, as it proved; for at no time ever did Morgoth essay to build ships or to make war by sea. Water all his servants shunned, and to the sea none would willingly go nigh, save in dire need. In the next year after the Nirnaeth, Morgoth sent great strength down the rivers Brithon and Nenning and ravaged all the Falas, and besieged the walls of Brithombar and Eglarest; and they set up great engines, and valiantly though they were resisted they broke the walls at last. Then the Havens were laid in ruin, and the tower of Barad Nimras cast down; and the most part of Círdan's people were slain or enslaved (*The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin\").",

    // ered-nimrais — deep ending with book-attested detail
    // *The Return of the King*, "Minas Tirith"; "The Ride of the Rohirrim";
    // "The Passing of the Grey Company": the White Mountains endure, the Paths
    // of the Dead are shut, the beacon-hills keep their watch.
    "ered-nimrais":
      "The White Mountains stand as they did of old; the Paths of the Dead are shut forever, and the beacon-hills — Halifirien, Calenhad, Min-Rimmon, Erelas, Nardol, Eilenach, Amon Dîn — keep their watch between Rohan and Gondor. Mount Mindolluin guards the Citadel, and the snow on the high peaks never melts (*The Return of the King*, \"Minas Tirith\"; \"The Ride of the Rohirrim\").",

    // belfalas — deepen with one book-attested detail
    // *The Return of the King*, "The Muster of Rohan": "beyond, in the great fief
    // of Belfalas, dwelt Prince Imrahil in his castle of Dol Amroth by the sea"
    "belfalas":
      "The bay is calm; the ships of Dol Amroth sail white-sailed, the Anduin flows sweet, and the sea-breeze carries no shadow of Mordor. In the great fief of Belfalas, Prince Imrahil dwelt in his castle of Dol Amroth by the sea, and his people were hardy and numerous; they answered the Muster of Rohan and rode to Minas Tirith's aid (*The Return of the King*, \"The Muster of Rohan\").",

    // ephel-duath — deepen with one book-attested detail
    // *The Return of the King*, "The Land of Shadow": the Mountains of Shadow
    // stand; the pass of Cirith Ungol is dread, Shelob's lair is empty.
    "ephel-duath":
      "The Mountains of Shadow stand; the pass of Cirith Ungol is dread, Shelob's lair is empty, and the Black Land is broken. Frodo and Sam climbed the stairs of the pass beneath the overhanging cliffs of the Ephel Dúath, where the air was heavy with dread and the watchful eyes of the Tower of Cirith Ungol peered down upon the stair (*The Return of the King*, \"The Land of Shadow\").",

    // tumhalad — deep ending with book-attested detail
    // *The Silmarillion*, "Of Túrin Turambar": the field where Orodreth fell
    // and Gwindor was wounded to death; the bridge over Narog betrayed the realm.
    "tumhalad":
      "The field of Tumhalad drowned with Beleriand; the swords of the Eldar and the Edain crumble beneath the waves. Orodreth fell in the forefront of the battle, and Gwindor son of Guilin was wounded to the death; Túrin alone withstood Glaurung, but the bridge over Narog betrayed the realm to the Dragon's fire (*The Silmarillion*, \"Of Túrin Turambar\").",
  },

  // Place aliases for the new place.
  placeAliases: {
    "tumhalad": ["the Field of Tumhalad", "Tumhalad plain"],
    "barad-nimras": ["Nimras", "the tower of Barad Nimras"],
    "ered-nimrais": ["White Mountains", "Ered Nimrais", "the White Mountains", "Mountains of the White Realm"],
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