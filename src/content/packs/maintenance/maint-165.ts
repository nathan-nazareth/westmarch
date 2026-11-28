// ─── Maintenance pack 165: book-tag corrections for four characters ──────────────────────
// Verified against .tmp-books/*.txt (LotR, Silmarillion, Appendices).
// FIXES:
// 1. mablung-of-ithilien: tag l,s → l (the Silmarillion Mablung is a different person — an Elf of Doriath;
//    the guide_deep already states this correctly: "The epithet 'of the Heavy Hand' is not his either —
//    it belongs to the elf Mablung of Doriath")
// 2. barahir: tag s → s,l (appears in LotR: Aragorn's song of Beren and Lúthien in FotR Book I ch. 11)
// 3. elros: tag s → s,l (appears in LotR Appendices: "The Line of Elros", kings of Númenor list, TA 2720 death)
// 4. anarion: tag s → s,l (appears in LotR Appendices: "The Southern Line: Heirs of Anárion", kings of Gondor list,
//    palantír of Anárion, Council of Gondor "heirs of Meneldil son of Anárion")

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-165",
  title: "Book-tag corrections: mablung-of-ithilien, barahir, elros, anarion",
  scope: "Fix incorrect book tags: remove 's' from Ithilien Mablung (different person from Silmarillion Mablung); add 'l' to Barahir, Elros, Anárion where they appear in LotR/Appendices.",

  characters: {
    "mablung-of-ithilien": [
      "l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."
    ],
    "barahir": [
      "s,l",
      "Beren's father, who saved an Elven-king's life in battle and received a ring in thanks — the same ring Aragorn wears ten thousand years later.",
      "When Dorthonion burned, Barahir's outlaw band shrank month by month until only twelve remained — betrayed at last from within, for the traitor Gorlim, tortured with a vision of his dead wife, sold them to Sauron's hunters. The orcs slew Barahir's men at Tarn Aeluin and cut off his hand for the ring; Beren pursued the killers three hundred leagues, recovered it, and lived to make it the heirloom of kings. In *The Fellowship of the Ring*, Book I, chapter 11, Aragorn sings of Beren son of Barahir and Lúthien Tinúviel, naming Barahir as slain by the Enemy."
    ],
    "elros": [
      "s,l",
      "Elrond's twin brother, who chose mortality and became the first King of Númenor. From him descended the royal line that gave Gondor its kings and, after many ages, Aragorn.",
      "*The Silmarillion*, “The History of the Kings of Númenor,” recounts that Manwë allowed [[elrond]] and Elros to choose their kindreds; Elros chose Men, and Eonë brought him to Middle-earth. As Tar-Minyatur he founded and ruled the island-kingdom for four hundred and ten years. The account says he was the first king to die of his own will, establishing the royal custom later kept by the Faithful of Númenor. It traces his descendants through Elendil to the kings of Gondor and Arnor, and ends the line with [[ar-pharazon]], the Golden. “Of the Voyage of Eärendil” further identifies Eärendil as the son of Tuor and Idril and thus the grandson of Elrond, binding Elros's house by kinship to the last alliance with the West. In *The Lord of the Rings* Appendices, “The Line of Elros” lists him as first King of Númenor (Tar-Minyatur), gives his death in SA 442 (TA 2720 in Númenórean reckoning), and traces the line of the Kings of Gondor from him."
    ],
    "anarion": [
      "s,l",
      "Elendil's younger son, who ruled Minas Anor and met his end in the siege of Barad-dûr. The Stewards of Gondor trace their line to him.",
      "He and Isildur held the south-realm while their father ruled the north, and Anárion defended Osgiliath and Minas Anor through the war's worst years. In the last siege of Barad-dûr a stone cast from the tower struck his helm and killed him, SA 3440; his line ruled Gondor until the last king, and the Stewards served in his name for a thousand years. In *The Lord of the Rings* Appendices, “The Southern Line: Heirs of Anárion” lists the kings of Gondor descended from him; the palantír of Minas Tirith is called the palantír of Anárion; and the Council of Gondor declares that the crown belongs to 'the heirs of Meneldil, son of Anárion'."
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