// Maintenance pack: character guide improvements (batch 2)
// Fixes clear factual errors and adds book-attested detail found by corpus sweep
// against .tmp-books/*.txt (Silmarillion).
// Rule: copy current text in full; only change guide_desc and guide_deep.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-114",
  title: "Character guide improvements: batch 2",
  scope: "Fix beor descendant error (Húrin/Túrin/Tuor are Hador's line, not Bëor's), add original name Balan. Fix haleth route (Mountains of Terror/Girdle of Melian, not Nan Dungortheb) and 'losing none to despair' error (some drowned themselves). Add hador-lorindol Goldenhead epithet and yellow-haired/blue-eyed detail.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── beor: fix descendant claim, add original name Balan ──────────────────
    // Corpus: "Bëor, whereas his name before had been Balan; for Bëor signified 'Vassal'"
    // Corpus: House of Bëor descendants include Beren, Morwen, Rían — Húrin, Túrin, Tuor are from Hador's house
    "beor": ["s",
      "The first Man the Noldor met in Beleriand — ancient, faithful, and ancestor of the greatest houses of the Edain. His name was Balan until Finrod Felagund gave him Bëor, 'Vassal', when he entered the King's service.",
      "Finrod Felagund found his people asleep round their fire in Ossiriand, and between the two peoples speech was first learned; he took up the rude harp Bëor had laid aside and sang to them of the making of Arda, and they named him Nóm, that is Wisdom, and took him for their lord. Bëor went with him to Nargothrond and remained in the service of the King while his life lasted, and at last he died when he had lived three and ninety years, of no wound or grief, but stricken by age, and passed in peace; so that the Eldar saw for the first time the swift waning of the life of Men. His descendants include Beren, Morwen (mother of Túrin), and Rían (mother of Tuor); his was the House that held Dorthonion to the last acre."],

    // ── haleth: fix route and 'losing none to despair' error ───────────────────
    // Corpus: "some cast themselves in the rivers and were drowned" — some lost to despair
    // Corpus: route was "between the Mountains of Terror and the Girdle of Melian", not Nan Dungortheb
    "haleth": ["s",
      "A woman who led her whole people through a land of monsters to safety, and they took her name as their own. The House of Haleth stands because of her.",
      "When her father Haldad and twin brother Haldar died in an orc-raid, Haleth held the Haladin together and marched them through the perilous land between the Mountains of Terror and the Girdle of Melian, losing some to despair who drowned themselves in the rivers. She settled her people in the forest of Brethil, between Teiglin and Sirion, and ruled them to her death; they raised a green mound over her, Tûr Haretha, the Ladybarrow."],

    // ── hador-lorindol: add Goldenhead epithet and yellow-haired detail ────────
    // Corpus: "greatest among them was the house of Hador Goldenhead... Yellow-haired they were for the most part, and blue-eyed"
    "hador-lorindol": ["s",
      "The goldenheaded lord of Dor-lómin, called Hador Goldenhead — mightiest of the Houses of Men in their prime, whose folk were yellow-haired and blue-eyed, the whole house taking his name.",
      "Fingolfin gave him the lordship of Dor-lómin, and into that land he gathered most of the people of his kin, so that he became the mightiest of the chieftains of the Edain; his house was the greatest of the three, and the peer of the Elven-lords. He was the son of Hathol, son of Magor, son of Malach Aradan, of the people of Marach. His folk, hardy to endure cold and long wandering, sometimes went far north to keep watch upon the movements of the Enemy. In the Battle of Sudden Flame he fell before the walls of Eithel Sirion, defending the rearguard of his lord Fingolfin, being then sixty and six years of age, and with him fell Gundor his younger son, pierced with many arrows; and they were mourned by the Elves. Then Galdor the Tall took the lordship of his father."],
  },

  // No places, dictionary, articles, roster, aliases, females, relations, groups,
  // canonDuels, or loreChecks changes in this batch.
};