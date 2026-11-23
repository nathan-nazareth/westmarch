// ─── Maintenance pack 43 — Fix Saeros, Finduilas, Brandir guide entries ───────────────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. SAEROS — The guide says he "mocked Morwen at the king's table".
//    The Silmarillion (Ch. 21, "Of Túrin Turambar") says: "If the Men of
//    Hithlum are so wild and fell, of what sort are the women of that
//    land? Do they run like deer clad only in their hair?" — a general
//    taunt about the women of Hithlum, not Morwen specifically. Morwen
//    was not in Doriath at the time; she was in Dor-lómin. Fix the safe
//    summary to reflect the actual taunt.
//
// 2. FINDUILAS — The guide says "nailed to a tree".
//    The Silmarillion (Ch. 22, "Of the Ruin of Doriath") says: "Finduilas
//    they pinned to a tree with a spear." Fix "nailed" → "pinned...with a
//    spear" in the safe summary.
//
// 3. BRANDIR — The guide says "Brandir died innocent".
//    The Silmarillion (Ch. 22) says: "But Brandir made his way back to Nen
//    Girith, to bring tidings to the people; and he met Dorlas in the
//    woods, and slew him: the first blood that ever he had spilled, and
//    the last." Brandir killed Dorlas before Túrin killed him. He was not
//    "innocent" of blood. Fix the deep ending to reflect this.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-43",
  title: "Guide entries: fix Saeros, Finduilas, Brandir",
  scope:
    "Correct three guide entries: Saeros taunted the women of Hithlum generally (not Morwen specifically); Finduilas was pinned to a tree with a spear (not nailed); Brandir killed Dorlas before being slain by Túrin (not innocent).",

  characters: {
    "saeros": [
      "s",
      "The proud counsellor of Doriath who taunted the women of Hithlum at the king's table. Túrin stripped him and drove him naked through the woods at sword-point — and Saeros ran himself off a cliff.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods to settle it. Túrin mastered him, took his sword and his clothes, and whipped him naked into the trees as a hunted deer — and Saeros, terror-mad, leapt a stream and dashed his head on the rocks below. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."
    ],

    "finduilas": [
      "s",
      "Orodreth's daughter of Nargothrond, loved by Gwindor and by Túrin, who could not see it. She was taken by orcs and pinned to a tree with a spear; her grave-mound is the Haudh-en-Elleth.",
      "When Nargothrond fell she was driven out with the captives and called to Túrin by name as the column passed — but Túrin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Túrin's doom might yet have been turned if he had saved her."
    ],

    "brandir": [
      "s",
      "The gentle, lame healer of the House of Haleth, who loved Nienor and could not stop the doom that took her.",
      "As Glaurung died his spell broke, and Nienor's memory returned on the cliff-edge; Brandir heard everything from the one witness and tried to tell Túrin gently. Túrin, maddened with grief, killed the messenger where he stood. But Brandir was not innocent of blood: earlier, returning to Nen Girith, he met Dorlas in the woods and slew him — the first blood he had ever spilled, and the last. The Haladin raised a mound over him, the last chief of their house."
    ],
  },

  // Empty collections for the fields this pack does not touch.
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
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