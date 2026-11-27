// ─── Place pages — deepen thin pages, add Harrowdale, fix Angmar region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward13",
  title: "Place pages — deepen Cardolan, Rhudaur, Annúminas; add Harrowdale; fix Angmar region",
  scope: "Small, verified increments only.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: Angmar and its capital Carn Dûm lie in the far north of Eriador,
  // beyond the Ettenmoors at the feet of the Misty Mountains, not in the Shire.
  // *The Return of the King*, Appendix A: "The realm of Angmar was founded in
  // 1300 beyond the Ettenmoors... its capital was Carn Dûm". They belong under
  // "The Misty Mountains & the North".
  placeRegions: {
    "The Misty Mountains & the North": ["angmar", "carn-dum"],
    "Rohan & Gondor": ["harrowdale"],
  },

  // ─── New place ──────────────────────────────────────────────────────────────
  places: [
    // Harrowdale: the valley of the Snowbourn beneath the Starkhorn and Irensaga,
    // where the Rohirrim mustered before the Ride of the Rohirrim.
    [
      "harrowdale",
      "Harrowdale",
      "valley",
      "l",
      "A deep valley in the White Mountains of Rohan, beneath the Starkhorn and Irensaga, where the Snowbourn rises. The Rohirrim mustered here before the Ride of the Rohirrim, and the Grey Company passed through on the Paths of the Dead (*The Return of the King*, \"The Muster of Rohan\")."
    ],
  ],

  // ─── Deep text for new and revised places ───────────────────────────────────
  placeDeep: {
    // Cardolan: deepen with book-attested detail about the last prince,
    // the Great Plague, and the Barrow-downs.
    cardolan:
      "The downs are green and empty; the barrows of the Dúnedain sleep under the grass, and the Witch-king's shadow is gone. " +
      "The last prince of Cardolan fell in the war of 1409, when Angmar ravaged the realm and surrounded Weathertop; " +
      "his grave was in the Barrow-downs. The Great Plague of 1636 ended the Dúnedain of Cardolan, and evil spirits " +
      "from Angmar and Rhudaur entered the deserted mounds (*The Return of the King*, Appendix A).",

    // Rhudaur: deepen with book-attested detail about Hillmen, Angmar
    // occupation, and the fall of Amon Sûl.
    rhudaur:
      "The hill-country is empty; the Dúnedain are gone, the Witch-king's shadow lifted, and the trolls roam free. " +
      "In TA 1356 Argeleb I was slain in battle with Rhudaur, which had fallen to Hillmen subject to Angmar. " +
      "The Tower of Amon Sûl was burned and razed when Rhudaur was occupied by evil Men; the palantír was saved " +
      "and carried back in retreat to Fornost (*The Return of the King*, Appendix A).",

    // Annúminas: deepen with book-attested detail about the palantír,
    // the sceptre, Elendil's dwelling, and restoration by Elessar.
    annuminas:
      "The city by Lake Nenuial stood empty for a thousand years; King Elessar rebuilt it in the Fourth Age, and the Dúnedain returned. " +
      "Elendil the High King dwelt there, and one of the three northern palantíri was kept in its tower; the sceptre of Annúminas, " +
      "the silver rod of the Lords of Andúnië, became the chief token of royalty in Arnor. Arvedui Last-king perished in the " +
      "Bay of Forochel, and the palantír of Annúminas was lost with him (*The Return of the King*, Appendix A; *The Two Towers*, \"The Palantír\").",

    // Angmar: deepen with founding date and destruction detail.
    angmar:
      "The Host of the West overthrew Angmar in TA 1974, and so utterly was it defeated that not a man nor an orc of that realm remained west of the Mountains. The battle was fought on the plain between Nenuial and the North Downs; the Witch-king fled northwards seeking his own land of Angmar, but before he could gain the shelter of Carn Dûm the cavalry of Gondor overtook him, and his horse was swerved and bore him far away. Night came down on the field, and he was lost, and none saw whither he went. Glorfindel forbade the pursuit: “He will not return to this land. Far off yet is his doom, and not by the hand of man will he fall.” " +
      "The realm was founded in TA 1300 beyond the Ettenmoors at the feet of the Misty Mountains, and its capital was Carn Dûm (*The Return of the King*, Appendix A).",

    // Harrowdale: deep ending with book-attested detail about the Muster
    // and the Grey Company.
    harrowdale:
      "The valley is quiet now; the Snowbourn runs clear past the Starkhorn, and the Rohirrim's muster is a tale. " +
      "Théoden King came back victorious out of the West to Dunharrow beneath the feet of the White Mountains, and there " +
      "found the remaining strength of his people already assembled; for as soon as his coming was known captains rode to " +
      "meet him at the ford, bearing messages from Gandalf. Dúnhere, chieftain of the folk of Harrowdale, was at their head. " +
      "The Grey Company rode north up its course to Rivendell after the War (*The Return of the King*, \"The Muster of Rohan\"; \"The Passing of the Grey Company\").",
  },

  // Place aliases for the new place.
  placeAliases: {
    "harrowdale": ["the Harrowdale", "valley of the Snowbourn"],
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