// ─── Night-shift pack 27 ───────────────────────────────────────
// Place pages: deepen thin endings and add Amon Ethir (Hill of Spies)
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-27",
  title: "Place pages: deepen thin endings and add Amon Ethir",
  scope: "Deepen two thin place endings with book-attested detail, fix the dangling Carach Angren region entry, and add the Hill of Spies as a new place page.",
  places: [
    ["amon-ethir", "Amon Ethir (Hill of Spies)", "hill", "s",
      "A watch-hill raised with great labour by Finrod's folk a league before the doors of Nargothrond, from which the plain of the Narog could be watched for enemies. In Sindarin Amon Ethir, the Hill of Spies."],
  ],
  placeDeep: {
    "mahanaxar": "The Ring of Doom is empty now; the Valar have spoken their final judgements. It was there, before the golden gates of Valmar, that Yavanna sang and the Two Trees first grew while the Valar sat upon their thrones of council; and there Melkor was brought back bound hand and foot and blindfold, and lay upon his face before the feet of Manwë and sued for pardon, and was cast into prison in the fastness of Mandos.",
    "lammoth": "The Great Echo is silent; the sea fills the firth. The waste was named Lammoth for the echoes of Morgoth's own terrible cry, which he sent forth when Ungoliant rose against him, so that any who cried aloud in that land awoke the echoes; and when the Noldor landed there their cries were taken up into the hills and multiplied, and the noise of the burning of the ships at Losgar went down the winds of the sea as a tumult of great wrath; and there the Balrogs came as a tempest of fire and smote asunder the webs of Ungoliant.",
    "amon-ethir": "There Mablung set a guard of riders about Morwen and her daughter, and forbade them to go further; but he, seeing from the hill no sign of any enemy, went down with his scouts to the Narog. But Glaurung was aware of all that they did, and he came forth in heat of wrath, and lay into the river; and a vast vapour and foul reek went up, in which Mablung and his company were blinded and lost. Then Glaurung passed east over Narog. Seeing the onset of the dragon the guards upon Amon Ethir sought to lead Morwen and Nienor away, and fly with them with all speed back eastwards; but the wind bore the blank mists upon them, and their horses were maddened by the dragon-stench, and were ungovernable, and ran this way and that, so that some were dashed against trees and were slain, and others were borne far away. Thus the ladies were lost, and of Morwen indeed no sure tidings came ever to Doriath after. But Nienor, being thrown by her steed, yet unhurt, made her way back to Amon Ethir, there to await Mablung, and came thus above the reek into the sunlight; and looking westward she stared straight into the eyes of Glaurung, whose head lay upon the hill-top. Her will strove with him for a while, but he put forth his power, and having learned who she was he constrained her to gaze into his eyes, and he laid a spell of utter darkness and forgetfulness upon her, so that she could remember nothing that had ever befallen her, nor her own name, nor the name of any other thing; and for many days she could neither hear, nor see, nor stir by her own will. Then Glaurung left her standing alone upon Amon Ethir, and went back to Nargothrond. Now Mablung, who greatly daring had explored the halls of Felagund when Glaurung left them, fled from them at the approach of the dragon, and returned to Amon Ethir. The sun sank and night fell as he climbed the hill, and he found none there save Nienor, standing alone under the stars as an image of stone. No word she spoke or heard, but would follow, if he took up her hand. Therefore in great grief he led her away, though it seemed to him vain; for they were both like to perish, succourless in the wild. The hill stood above the plain of the Narog until the sea rose in wrath and drowned all Beleriand at the end of the First Age; and it lies under the sea with all the west.",
  },
  placeAliases: {
    "amon-ethir": ["Hill of Spies", "the Spyhill"],
  },
  placeRegions: {
    "Beleriand — the Drowned West": ["amon-ethir"],
  },
};