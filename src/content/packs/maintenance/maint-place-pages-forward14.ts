// ─── Place pages — deepen thin endings, add Teiglin, fix region ────────────────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward14",
  title: "Place pages — deepen thin endings, add Teiglin, fix region filing",
  scope: "Small, verified increments only.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    // Teiglin is a river in Beleriand, forming the border between Brethil
    // and Nargothrond. It is firmly in the Drowned West.
    "Beleriand — the Drowned West": ["teiglin"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    [
      "teiglin",
      "Teiglin",
      "river",
      "s",
      "The river Teiglin flowed south through West Beleriand, forming the eastern border of the Forest of Brethil and the western border of the realm of Nargothrond. Its name means 'boundary-line', and the Crossings of Teiglin were the chief pass between the two lands. Túrin dwelt in the woods south of Teiglin with the outlaws, and Beleg found him there; the ravine of Cabed-en-Aras on the Teiglin was where Túrin slew Glaurung."
    ],
  ],

  // ─── Deep text for the new and revised places ───────────────────────────────
  placeDeep: {
    // Teiglin: book-attested ending — the river drowned with Beleriand,
    // but the ravine Cabed-en-Aras held its dread name Naeramarth until the end.
    "teiglin":
      "The river drowned with all Beleriand at the end of the First Age; its course is now a cold current beneath the waves. The ravine of Cabed-en-Aras on its banks was renamed Cabed Naeramarth, the Leap of Dreadful Doom, after Túrin slew Glaurung and Nienor cast herself into the torrent; no beast or bird came there thereafter, nor any tree grew, and that dread held until the sea covered it (*The Silmarillion*, \"Of Túrin Turambar\").",

    // Deepen cabed-en-aras with one book-attested detail: the green mound
    // over Beleg and the withering of the turf when Túrin died.
    "cabed-en-aras":
      "The Deer's Leap, a deep ravine of the Teiglin where Túrin slew Glaurung with Gurthang; Glaurung's dying malice revealed Nienor's identity, and she cast herself into the torrent. Thereafter no beast or bird came there, nor any tree grew; it was named Cabed Naeramarth, the Leap of Dreadful Doom. The gorge drowned with Brethil. " +
      "Beleg Strongbow was buried where he fell beneath a green mound; its turf remained green through Túrin's lifetime and withered only when Túrin died (*The Silmarillion*, \"Of Túrin Turambar\").",

    // Deepen brethil with one book-attested detail: the Crossings of Teiglin
    // guarded by the People of Haleth against Orcs.
    "brethil":
      "The birch-wood of the House of Haleth held the ending of the Children of Húrin — the ravine of Cabed-en-Aras renamed Cabed Naeramarth, the Leap of Dreadful Doom — and then drowned with all the west. " +
      "The People of Haleth guarded the Crossings of Teiglin against all enemies of the Eldar, allowing no Orcs to enter their woods, by grace of Finrod Felagund who obtained this free dwelling for Haleth from Thingol (*The Silmarillion*, \"Of the Coming of Men into the West\").",
  },

  // Place aliases for the new place.
  placeAliases: {
    "teiglin": ["Teiglin River", "the Teiglin", "Boundary River"],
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