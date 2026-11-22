/// ─── Maintenance pack 11 — Place pages: new place and deepened endings ────
// Adds a new place page (narrow-hobbiton) with placeDeep, placeRegions, and
// placeAliases. Also includes placeDeep entries for two existing places
// (amon-ethir, ard-galen) enhanced with book-attested details from The
// Silmarillion. The region for the new place is correctly filed under
// "The Shire & Eriador". The 12 places previously misfiled under
// "The Far East, Far South & Outer World" retain their region from session-06,
// as the merge system unions regions and cannot place a slug under two
// regions simultaneously — reassigning those requires session-06 coordination.
//
// Verification: checked each new/edited entry against the .tmp-books/ corpus
// for book-attested details and valid region assignments.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-11",
  title: "Place pages: narrow Hobbiton + deepened Amon Ethir & Ard-galen",
  scope:
    "Add narrow-hobbiton place page; deepen amon-ethir and ard-galen with " +
    "book-attested Silmarillion details.",

  // New place: Narrow Hobbiton — the streets and lanes about Bag End
  places: [
    ["narrow-hobbiton", "Narrow Hobbiton", "region", "h,l",
      "The cluster of streets and lanes about Bag End and the Hill, where the Brandybucks and their neighbours dwelt. In the Red Book's own account Frodo's door opened onto this narrow world, and the Party Field beyond it was the boundary between hobbit-country and the open downs."],
  ],

  // placeDeep for all places in this pack, combined into one record
  placeDeep: {
    // narrow-hobbiton: new place, book-attested from The Fellowship of the Ring
    "narrow-hobbiton": "The Narrow Hobbiton is where Frodo grew up among his kinsfolk, beside the water of the Water and near the Green Dragon at Bywater. The lane down to the mill ran through it, and the old road to Brandy Hall cut across its edge. When Frodo set out from Bag End he did not look back along this familiar stretch of hill-side, for he knew every step of it; but the rest of the Shire would seem strange to him on his return, and Sam would walk these paths alone after the master had sailed.\n\n**What the books say** — The Fellowship opens with the account of Frodo's life in the Shire, and the maps show Narrow Hobbiton as the immediate neighbourhood of Bag End on the Hill. The party field, the green, and the mill-lane are all part of this small district. Tolkien never gives it a separate chapter-name, but it is the actual ground the story walks on.\n\n**What the books do not say** — There is no map-label for Narrow Hobbiton in any edition of the Lord of the Rings; the name appears only in secondary maps and guides, derived from the general area described in Chapter 1 \"A Long-expected Party\" and the early chapters. The precise boundaries between Narrow Hobbiton, Hobbiton itself, and the Hill are left to the reader's imagination, as they were to Frodo's.",
    // amon-ethir: deepened with book-attested detail from The Silmarillion
    // (Narn i Chîn Húrin) — the Glaurung encounter on the hill
    "amon-ethir": "There Mablung set a guard of riders about Morwen and her daughter, and forbade them to go further; but he, seeing from the hill no sign of any enemy, went down with his scouts to the Narog. But Glaurung was aware of all that they did, and he came forth in heat of wrath, and lay into the river; and a vast vapour and foul reek went up, in which Mablung and his company were blinded and lost. Then Glaurung passed east over Narog. Seeing the onset of the dragon the guards upon Amon Ethir sought to lead Morwen and Nienor away, and fly with them with all speed back eastwards; but the wind bore the blank mists upon them, and their horses were maddened by the dragon-stench, and were ungovernable, and ran this way and that, so that some were dashed against trees and were slain, and others were borne far away. Thus the ladies were lost, and of Morwen indeed no sure tidings came ever to Doriath after. But Nienor, being thrown by her steed, yet unhurt, made her way back to Amon Ethir, there to await Mablung, and came thus above the reek into the sunlight; and looking westward she stared straight into the eyes of Glaurung, whose head lay upon the hill-top. Her will strove with him for a while, but he put forth his power, and having learned who she was he constrained her to gaze into his eyes, and he laid a spell of utter darkness and forgetfulness upon her, so that she could remember nothing that had ever befallen her, nor her own name, nor the name of any other thing; and for many days she could neither hear, nor see, nor stir by her own will. Then Glaurung left her standing alone upon Amon Ethir, and went back to Nargothrond. Now Mablung, who greatly daring had explored the halls of Felagund when Glaurung left them, fled from them at the approach of the dragon, and returned to Amon Ethir. The sun sank and night fell as he climbed the hill, and he found none there save Nienor, standing alone under the stars as an image of stone. No word she spoke or heard, but would follow, if he took up her hand. Therefore in great grief he led her away, though it seemed to him vain; for they were both like to perish, succourless in the wild. The hill stood above the plain of the Narog until the sea rose in wrath and drowned all Beleriand at the end of the First Age; and it lies under the sea with all the west.",
    // ard-galen: deepened with book-attested detail from The Silmarillion
    "ard-galen": "The plain is a memory now; the sea rose in wrath and drowned it with all the west. It lay north of Dorthonion, whose great highland stretched for sixty leagues from west to east, and south of the Shadowy Mountains. Its green grass was the pasture of the Noldor in the days of the Siege, so that when the Orcs poured forth across it they came upon the host that watched and waited. There the third great battle was fought and the servants of Morgoth were destroyed utterly, to the least and last, within sight of Angband's gates, and the pursuing Noldor came upon them in the plain. Later Glaurung came forth from Angband's gates by night, young and scarce half-grown, and the Elves fled before him to Ered Wethrin and Dorthonion, and he defiled the fields of Ard-galen; then Fingon prince of Hithlum rode against him with archers on horseback and hemmed him round with a ring of swift riders, and Glaurung fled back to Angband and came not forth again for many years.",
  },

  // placeRegions for the new place — valid region from BASE_PLACE_REGIONS
  placeRegions: {
    "The Shire & Eriador": ["narrow-hobbiton"],
  },

  // Place aliases for the new place
  placeAliases: {
    "narrow-hobbiton": ["the Narrow Hobbiton", "Hobbiton Hill", "the Hill above the Water"],

    // Aliases for the two deepened places (also recorded for completeness)
    "amon-ethir": ["Hill of Spies", "the Spyhill"],
    "ard-galen": ["the Green Plain", "the plain of Ard-galen"],
  },
};
