// Maintenance pack 173: book-attribution corrections (batch)
// Fix corpus-verified book tags for three entries with clear over/under-claims.
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:

// erendis: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
// tar-aldarion: appears ONLY in LotR Appendices; not in Silmarillion — tag s → l
// thrain-i: appears ONLY in LotR Appendices; NOT in Silmarillion or The Hobbit — tag h,l → l

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-173",
  title: "Book-attribution corrections: erendis, tar-aldarion, thrain-i",
  scope: "Fix corpus-verified book tags for three entries; only change the books tag.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Batch 48: corpus-verified book-tag corrections ──
    // erendis: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
    "erendis": ["",
      "Erendis, wife of [[tar-aldarion]] and mother of [[tar-ancalime]], was the Lady of the Star-brow: Aldarion gave her a diamond, which she wore in a silver fillet across her brow.",
      "Erendis was the daughter of Beregar of the House of Bëor and was long attached to Emeriú in western Númenor. In *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' Tolkien recounts how she met the young Aldarion at the feast when he was named heir, and how she brought him an oiolairë even though his family was forbidden to bless his departure. He gave her a diamond in gratitude; she set it in a silver fillet and became known as Tar-Elestirnë, the Lady of the Star-brow. Their marriage was marred by Aldarion's repeated voyages to Middle-earth. Erendis took their daughter [[tar-ancalime]] to her farm in Emeriú and did not return to court. The tale does not settle their final meeting: the surviving account says that, hearing of Aldarion's last return, the aged Erendis went secretly to Rómenna and there 'perished in the water.' **Book source:** *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' ed. Christopher Tolkien."
    ],

    // tar-aldarion: appears ONLY in LotR Appendices; not in Silmarillion — tag s → l
    "tar-aldarion": ["l",
      "The Mariner — a restless shipbuilding king who loved the sea more than his queen and laid the foundations (and grudges) of Númenor's fall.",
      "He felled the forests of Númenor for his fleets and its queen fought him with silence; their daughter was Tar-Ancalimë, who learned coldness from both parents. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer — and the sea-mastery he loved was the first stone of the island's ruin."
    ],

    // thrain-i: appears ONLY in LotR Appendices; NOT in Silmarillion or The Hobbit — tag h,l → l
    "thrain-i": ["l",
      "A king of Durin's folk whose people fled Khazad-dûm after the Balrog killed his grandfather and father, Thráin established the kingdom of Erebor. In Third Age 1999 he became its first King under the Mountain, and his people found the Arkenstone in the mountain's roots (*The Lord of the Rings*, Appendix A, III, 'Durin's Tale'; Appendix B, 'The Third Age').",
      "Thráin reigned for 209 years, dying in 2190 at the age of 256; his son Thorin I succeeded him. His long line included Thrór and Thráin II and eventually [[thorin-oakenshield]]. The kingdom established at Erebor outlived him by 271 years, until [[smaug]] seized its halls in 2461 (*The Lord of the Rings*, Appendix A, III, 'Durin's Tale'; Appendix B, 'The Third Age'; *The Hobbit*, Book I, chapter 2, 'The Lonely Mountain')."]
  },

  // Places: [slug, name, type, books, description] — override by slug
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
