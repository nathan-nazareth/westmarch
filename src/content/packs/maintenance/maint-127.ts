// Maintenance pack: guide corrections for Hador Lórindol and Ulfang the Black
// Corpus-verified against .tmp-books/*.txt (The Silmarillion).
// Issues fixed:
//   hador-lorindol: "goldenheaded" → "Goldenhead" (the epithet); corrected death circumstances —
//     Hador died at Eithel Sirion "but a little time before" Galdor was slain in the siege,
//     not "defending the rearguard of his lord Fingolfin" in the Battle of Sudden Flame
//     (Fingolfin died at Angband). Tightened "sixty and six" → "sixty-six".
//   ulfang-the-black: removed HoME citations ("The Grey Annals", "*The War of the Jewels*");
//     the Uldor detail is in the published Silmarillion; citation corrected to that only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-127",
  title: "Guide corrections: hador-lorindol, ulfang-the-black",
  scope: "Corpus-verified fixes for two First Age characters: Hador Lórindol epithet and death; Ulfang remove HoME citations",

  characters: {
    "hador-lorindol": ["s",
      "The golden-headed lord of Dor-lómin, called Hador Goldenhead — mightiest of the Houses of Men in their prime, whose folk were yellow-haired and blue-eyed, the whole house taking his name.",
      "Fingolfin gave him the lordship of Dor-lómin, and into that land he gathered most of the people of his kin, so that he became the mightiest of the chieftains of the Edain; his house was the greatest of the three, and the peer of the Elven-lords. He was the son of Hathol, son of Magor, son of Malach Aradan, of the people of Marach. His folk, hardy to endure cold and long wandering, sometimes went far north to keep watch upon the movements of the Enemy. In the siege of Eithel Sirion Hador Lórindol died at sixty-six years of age, but a little time before his son Galdor was slain by an arrow; and with him fell Gundor his younger son, pierced with many arrows; and they were mourned by the Elves. Then Galdor the Tall took the lordship of his father."
    ],

    "ulfang-the-black": ["s",
      "An Easterling chief who served Caranthir in East Beleriand while secretly remaining in Morgoth's service.",
      "Ulfang's sons carried that divided loyalty into betrayal at the Fifth Battle: when they went over suddenly to Morgoth, they drove in upon the rear of the sons of Fëanor, so the host of [[maedhros]] was assailed on three sides and scattered. [[hurin]] and Huor rallied a rearguard, but could not save the alliance. [[uldor-the-accursed]], whom *The Silmarillion* calls 'the leader in treason,' was slain by Maglor; the sons of Bór slew Ulfast and Ulwarth, then were themselves slain. The Silmarillion records that Uldor had summoned new strength of Men from the East and kept them hidden in the eastern hills, and that 'a great part of the sons of Men, whether of the people of Uldor or others new-come out of the east, marched with the Enemy; and the Elves do not forget it.' (*The Silmarillion*, 'Of the Ruin of Beleriand and the Fall of Fingolfin' and 'Of the Fifth Battle: Nirnaeth Arnoediad.')"
    ],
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