// ─── Book-attribution corrections (batch 151) ───────────────────────────────
// Corpus-verified fixes to book tags across characters and places.
// Rule: copy current text in full; only change the books tag.
// Verified against .tmp-books/*.txt corpus (LotR main text + appendices + Silmarillion).
// Hobbit corpus not available; h-tags left unchanged.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-151",
  title: "Book-attribution corrections: character & place tag fixes (batch 1)",
  scope:
    "Fix mablung-of-ithilien over-claim (l,s→l); fix 5 Silmarillion-place under-claims (s→l,s) for Valimar, Ilmarin, Taniquetil, Pelóri; fix Núrnen over-claim (s→l).",

  // ─── Characters ────────────────────────────────────────────────────────────
  // mablung-of-ithilien: tagged "l,s" but Mablung of Ithilien (Third Age Ranger)
  // appears only in LotR. The Silmarillion mentions Mablung of Doriath (First Age
  // Elf) — a different character. Corrected: "l,s" → "l".
  characters: {
    "mablung-of-ithilien": [
      "l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."
    ],
  },

  // ─── Places ────────────────────────────────────────────────────────────────
  // Silmarillion-only places that also appear in LotR appendices/main text.
  // Original session-01 tags them "s"; corpus shows LotR mentions → "l,s".
  // Núrnen (session-14) tagged "s" but appears in LotR appendices, not Silmarillion → "l".
  places: [
    // valimar: appears in Namárië poem (LotR) and appendices index
    ["valimar", "Valimar (Valimar)", "city", "l,s",
      "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar. Named in Galadriel's lament: 'Sí vanwa ná, Rómello vanwa, Valimar!' — 'Now lost, lost to those from the East is Valimar!'"],
    // ilmarin: appears in Namárië poem (LotR) and appendices index
    ["ilmarin", "Ilmarin", "hall", "l,s",
      "The dwelling of Manwë and Varda on the summit of Taniquetil, from whose windows they look out over all Arda. Named in Galadriel's lament: 'beneath the Hill of Ilmarin / in Ilmarin on Mountain sheer'."],
    // taniquetil: appears in LotR appendices index
    ["taniquetil", "Taniquetil (Oiolossë)", "mountain", "l,s",
      "The highest mountain in Arda, the White Peak, throne of Manwë and Varda. From its summit the Powers look over all Arda. Indexed in the LotR appendices: 'Taniquetil (the Mountain) 235'."],
    // calacirya: already fixed in maint-140 to "l,s" — skip
    // pelori: appears in LotR appendices as "Mountain Wall (= Pelóri) 236"
    ["pelori", "Pelóri", "mountains", "l,s",
      "The immense mountain range raised by the Valar to fence Valinor from the east, highest of all mountains save Taniquetil, and pierced only by the Calacirya. The LotR appendices index lists 'Mountain Wall (= Pelóri) 236'."],
    // nurn: appears in LotR appendices, not in Silmarillion. Tagged "s" in session-14.
    ["nurn", "Núrnen", "sea", "l",
      "The bitter inland sea that lay amidmost in Gorgoroth, fed by rivers running down from the Ephel Dúath and the Ered Lithui. 'That is L\'ien!' cried Sam, misunderstanding the name—'the Great River...that is L\'ien.' 'No,' said Frodo. 'It is not that. That is N\'rnen.' The water of Núrnen was foul and brackish, not fit for drinking, yet it served as the source of irrigation for whatever crops Sauron's slaves could coax from the ashen soil. The sea lay between Gorgoroth and the southern wastes, and its shores were worked by forced labour. Ships and boats plied upon it, carrying ore and supplies to the forges of Mordor. Gandalf's counsel to Théoden noted that Mordor's bounds extended 'to the borders of N\'rnen,' marking the extent of the Enemy's dominion. The dead waters reflected neither moon nor star, only the sullen red glare of Orodruin. Indexed in the LotR appendices."],
  ],

  // ─── Regions for new/overridden places ───────────────────────────────────
  // valimar, ilmarin, taniquetil, pelori belong to Valinor (session-01 region)
  // nurn belongs to Mordor (session-05 region)
  placeRegions: {
    "Valinor & the Blessed Realm": ["valimar", "ilmarin", "taniquetil", "pelori"],
    "Mordor": ["nurn"],
  },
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