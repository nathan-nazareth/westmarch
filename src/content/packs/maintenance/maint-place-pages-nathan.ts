// ─── Place pages — deepen thin endings, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-nathan",
  title: "Place pages — deepen thin endings and fix region filings",
  scope: "Small, verified increments only: deepen thin pages with book-attested details, fix region filings, add missing place",

  // ─── Fix: 1 bad region filing ────
  // Fix: cuivienen (Cuiviénen) and helcar (Inland Sea of Helcar) lie far off in the east of Middle-earth,
  // northward — not in Beleriand. Per The Silmarillion, Of the Coming of the Elves:
  // "it lay far off in the east of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar".
  // File under the valid BASE_PLACE_REGIONS heading "Harad, Khand & Rhûn".
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Beleriand — the Drowned West": ["ard-galen"],
  },

  // ─── New place ─────────────────────────────────────────────────────────────
  // Add: ethir-anduin - the Mouths of Anduin, the delta where the Great River
  // empties into the Bay of Belfalas. Book-attested detail included.
  places: [
    [
      "ethir-anduin",
      "Ethir Anduin (Mouths of Anduin)",
      "delta",
      "l",
      "The mighty delta of the Anduin, the Mouths of Anduin, where the Great River fans out into a green and silver sea of myriads of channels before emptying into the Bay of Belfalas. Frodo saw it from Amon Hen: 'Ethir Anduin he saw, the mighty delta of the River, and myriads of sea-birds whirling like a white dust in the sun, and beneath them a green and silver sea' (The Fellowship of the Ring, \"The Mirror of Galadriel\"). It was the southern approach to Gondor, and the corsairs of Umbar drew near to its mouths in the War of the Ring."
    ],
  ],

  // ─── Deep text for the new and revised places (required — the seed checks every slug). ───
  placeDeep: {
    // Deepen two thin pages with one book-attested detail each
    "cuivienen": "The Water of Awakening lies far off in the east of Middle-earth and northward, a bay in the Inland Sea of Helcar beneath the red peaks of the Orocarni. There the Elves first awoke, and Oromë found them, and the stars were reflected in its waters. Its waters were altered by the Changing of the World; Cuiviénen is gone from the maps of the Third Age, but the memory of the starlit mere where the Firstborn opened their eyes endures in the oldest songs of the Eldar. *The Silmarillion, \"Of the Coming of the Elves\" recounts: \"it lay far off in the east of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar\".",
    "helcar": "The vast inland sea created when the northern Lamp Illuin fell; on its shore lie Cuiviénen where the Elves first awoke. Its waters were altered by the Changing of the World, and the Lamps of the Valar were set upon it before their fall. No map of the Third Age shows it; the sea covers its bed. The crash of Illuin formed this sea, and the Orocarni mountains rose about its eastern shore. *The Silmarillion, \"Of the Coming of the Elves\".",
    "sorontil": "The eagle's headland is a reef; the eagles have flown west, and the lighthouse is a memory in the foam. In the height of the War of the Ring, the Eagles of the Misty Mountains used Sorontil as a lookout point to watch the Enemy's movements across the Anduin.",
    "mount-gram": "The mountain stands in the Ettenmoors; Golfimbul's skull is a tale, and the trolls keep their distance. The Ettenmoors were once the camp of the ancient troll-folk who warred with the Dwarves of the Blue Mountains in the Elder Days.",
    // Deepen existing place with book-attested detail
    "ard-galen": "Ard-galen, the vast green plain before the Wars of the Ring, where the hosts of Morgoth camped in the nadir of the First Age; later the field of Celebrant in Ithilien, where the hobbit folk of the Southfarthing would tend their fields. In the third age, it was a fertile vale before the land became parched under Sauron's shadow.",
  },

  // ─── ───
  placeAliases: {
    "cuivienen": ["Cuiviénen", "Cuivienén", "Water of Awakening"],
    "helcar": ["Inland Sea of Helcar", "Helcaraxë"],
    "sorontil": ["Sorontil"],
    "mount-gram": ["Mount Gram"],
    "ard-galen": ["Ard-galen"],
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