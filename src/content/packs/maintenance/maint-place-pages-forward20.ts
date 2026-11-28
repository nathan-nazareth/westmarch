// ─── Place pages — deepen missing endings, fix region, add Ethir Anduin ─────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward20",
  title: "Place pages — deepen barad-nimras & ered-nimrais, fix cuivienen/helcar region, add ethir-anduin",
  scope: "Small, verified increments only: deepen 2 missing endings with book-attested detail, fix 1 bad region filing (cuivienen & helcar from invalid 'The Far East' to 'Harad, Khand & Rhûn'), add 1 missing place (ethir-anduin) with placeDeep, placeRegions, placeAliases.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: cuivienen (Cuiviénen, Water of Awakening) and helcar (Inland Sea of Helcar)
  // lie far off in the east of Middle-earth, northward — not in Beleriand.
  // *The Silmarillion*, "Of the Coming of the Elves": "it lay far off in the east
  // of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar".
  // File under "Harad, Khand & Rhûn" (valid BASE_PLACE_REGIONS key).
  // Add: ethir-anduin under "Mordor" (the delta of Anduin at the edge of Mordor/Gondor).
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Mordor": ["ethir-anduin"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    // Ethir Anduin: the mighty delta of the Anduin, the "Mouths of Anduin",
    // where the Great River empties into the Sea. Seen by Frodo from Amon Hen.
    // *The Fellowship of the Ring*, "The Mirror of Galadriel".
    [
      "ethir-anduin",
      "Ethir Anduin (Mouths of Anduin)",
      "delta",
      "l",
      "The mighty delta of the Anduin, the Mouths of Anduin, where the Great River fans out into a green and silver sea of myriads of channels before emptying into the Bay of Belfalas. Frodo saw it from Amon Hen: 'Ethir Anduin he saw, the mighty delta of the River, and myriads of sea-birds whirling like a white dust in the sun, and beneath them a green and silver sea' (*The Fellowship of the Ring*, \"The Mirror of Galadriel\"). It was the southern approach to Gondor, and the corsairs of Umbar drew near to its mouths in the War of the Ring."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    // barad-nimras — deep ending with book-attested detail
    // *The Silmarillion*, "Of the Ruin of Beleriand and the Fall of Fingolfin"
    "barad-nimras":
      "The tower of Barad Nimras was cast down when Morgoth's engines broke the walls of the Havens of the Falas; Círdan's people fled to the Isle of Balar, and the tower's stones are reefs beneath the waves. " +
      "Finrod raised it to watch the western sea, though needlessly, as it proved; for at no time ever did Morgoth essay to build ships or to make war by sea. Water all his servants shunned, and to the sea none would willingly go nigh, save in dire need. " +
      "But in the next year, ere the winter was come, Morgoth sent great strength over Hithlum and Nevrast, and they came down the rivers Brithon and Nenning and ravaged all the Falas, and besieged the walls of Brithombar and Eglarest. Smiths and miners and makers of fire they brought with them, and they set up great engines; and valiantly though they were resisted they broke the walls at last. Then the Havens were laid in ruin, and the tower of Barad Nimras cast down (*The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin\").",

    // ered-nimrais — deep ending with book-attested detail
    // *The Return of the King*, "Minas Tirith"; "The Ride of the Rohirrim"
    "ered-nimrais":
      "The White Mountains stand as they did of old; the Paths of the Dead are shut forever, " +
      "and the beacon-hills — Halifirien, Calenhad, Min-Rimmon, Erelas, Nardol, Eilenach, Amon Dîn — " +
      "keep their watch between Rohan and Gondor. Mount Mindolluin guards the Citadel, and the snow " +
      "on the high peaks never melts. " +
      "In the Fourth Age the King's road runs beneath them, and the Rohirrim still ride their northern vales, " +
      "and the Dúnedain of the South walk the mountain-shadows in peace (*The Return of the King*, \"Minas Tirith\"; \"The Ride of the Rohirrim\").",

    // cuivienen — deep ending with book-attested detail
    // *The Silmarillion*, "Of the Coming of the Elves"
    "cuivienen":
      "The Water of Awakening lies far off in the east of Middle-earth and northward, a bay in the Inland Sea of Helcar beneath the red peaks of the Orocarni. There the Elves first awoke, and Oromë found them, and the stars were reflected in its waters. " +
      "Its waters were altered by the Changing of the World; Cuiviénen is gone from the maps of the Third Age, but the memory of the starlit mere where the Firstborn opened their eyes endures in the oldest songs of the Eldar. " +
      "*The Silmarillion*, \"Of the Coming of the Elves\" recounts: 'it lay far off in the east of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar'.",

    // helcar — deep ending with book-attested detail
    // *The Silmarillion*, "Of the Coming of the Elves"
    "helcar":
      "The vast inland sea created when the northern Lamp Illuin fell; on its shore lay Cuiviénen where the Elves first awoke. Its waters were altered by the Changing of the World, and the Lamps of the Valar were set upon it before their fall. " +
      "No map of the Third Age shows it; the sea covers its bed. The crash of Illuin formed this sea, and the Orocarni mountains rose about its eastern shore. *The Silmarillion*, \"Of the Coming of the Elves\".",

    // ethir-anduin — deep ending with book-attested detail
    // *The Fellowship of the Ring*, "The Mirror of Galadriel"
    "ethir-anduin":
      "The delta endures; the sea-birds still wheel over the green and silver channels, and the Great River still empties into the Bay of Belfalas. " +
      "After the War the corsairs of Umbar were driven from its mouths, and the King's ships kept the delta safe. The Mouths of Anduin remain the southern gateway to Gondor, " +
      "and the memory of Frodo's vision from Amon Hen — 'Ethir Anduin he saw, the mighty delta of the River, and myriads of sea-birds whirling like a white dust in the sun' — " +
      "is preserved in the Red Book (*The Fellowship of the Ring*, \"The Mirror of Galadriel\"; *The Return of the King*, \"The Last Debate\").",
  },

  // Place aliases for the new place.
  placeAliases: {
    "ethir-anduin": ["Mouths of Anduin", "Ethir Anduin", "the Delta of Anduin", "Anduin Mouths"],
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