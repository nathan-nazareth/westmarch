// Maintenance pack: character guide corrections & tightening (batch 28)
// Verified against corpus: .tmp-books/*.txt (LotR + Silmarillion)
// Rule: copy current text in full; only change what needs fixing.
// VERIFIED against corpus:
// Batch 28 (characters):
//   maeglin: tag s confirmed (Silmarillion only; 0x in LotR). DESC tightened: clarify he
//     was brought to Gondolin by Aredhel, not 'fled'; specify 'Idril Celebrindal'.
//   eol: tag s confirmed (Silmarillion only; 0x in LotR). DESC fixed: 'married Aredhel
//     unwillingly' → 'wedded Aredhel' (book: 'It is not said that Aredhel was wholly
//     unwilling'). 'forbade his wife and son the sun' → 'commanded his wife to shun
//     the sunlight' (book: 'at Eöl's command she must shun the sunlight').
//   saeros: CORRECTION — guide_desc said 'mocked Morwen' but book says he mocked
//     Túrin (Ch. 16 'Of Maeglin': 'seated opposite to him [Túrin] at the board he taunted
//     him'). This was already fixed in maint-0X.ts batch 19 but the base guide still
//     has the error. Override with corrected version.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-108",
  title: "Character guide corrections & tightening: maeglin, eol, saeros (batch 28)",
  scope: "Fix factual error in saeros guide_desc (Morwen→Túrin), tighten maeglin/eol guide_desc phrasing to match Silmarillion wording. All tags verified: maeglin s, eol s, saeros s.",

  characters: {
    // maeglin: tag s confirmed (Silmarillion only; 0x in LotR).
    // DESC tightened: clarify he was brought to Gondolin by Aredhel, not 'fled';
    // specify 'Idril Celebrindal'.
    "maeglin": ["s",
      "Aredhel and Eöl's son, brought to Gondolin by his mother and welcomed by Turgon. He grew rich and trusted there — while secretly desiring his cousin Idril Celebrindal. When Morgoth captured him, he sold the city's location for her. His name became a byword for treachery among the Elves.",
      "Waylaid by orcs on a foray and carried to Angband, he bought his life with Gondolin's secret, Morgoth promising him Idril and lordship of the survivors. In the sack of the city he seized her in the smoke \u2014 and Tuor hurled him from the walls to be broken on the plain far below. His father's curse was fulfilled to the letter."],

    // eol: tag s confirmed (Silmarillion only; 0x in LotR).
    // DESC fixed: 'married Aredhel unwillingly' → 'wedded Aredhel' (book: 'It is not said
    // that Aredhel was wholly unwilling'). 'forbade his wife and son the sun' →
    // 'commanded his wife to shun the sunlight' (book: 'at Eöl's command she must
    // shun the sunlight').
    "eol": ["s",
      "The Dark Elf — not evil by blood, a moody smith who hated the Noldor. He forged the black sword Anglachel, wedded Aredhel, and cursed his own son Maeglin.",
      "He commanded his wife to shun the sunlight and forbade his son the Noldor all their lives. When they fled to Gondolin he pursued and killed Aredhel with a poisoned dart \u2014 and chose death for them both before Turgon's judgement: he was cast from the walls at Caragd\u00fbr, crying that his son should die the same death. Maeglin did, by the same gate."],

    // saeros: CORRECTION — guide_desc said 'mocked Morwen' but book says he mocked
    // Túrin (Ch. 16 'Of Maeglin': 'seated opposite to him [Túrin] at the board he
    // taunted him'). This was already fixed in maint-0X.ts batch 19 but the base guide
    // still has the error. Override with corrected version.
    "saeros": ["s",
      "The proud counsellor of Doriath who mocked [[turin]] at the king's table. Túrin stripped him and drove him naked through the woods at sword-point — the poke in the buttock — and Saeros ran himself off a cliff.",
      "He had needled T\u00farin in the king's hall for a year; next morning he waylaid him in the woods to settle it. T\u00farin mastered him, took his sword and his clothes, and whipped him naked into the trees as a hunted deer \u2014 and Saeros, terror-mad, leapt a stream and dashed his head on the rocks below. T\u00farin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],
  },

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