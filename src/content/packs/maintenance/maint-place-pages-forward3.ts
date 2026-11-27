// ─── Maintenance: place pages forward 3 ───────────────────────────────────
// Adds Methedras (last peak of the Misty Mountains) with deep, region, aliases.
// Deepens withered-heath and icebay-of-forochel with book-attested details.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward3",
  title: "Place pages forward: Methedras + deepen thin entries",
  scope: "Add Methedras (book-attested peak); deepen withered-heath and icebay-of-forochel with corpus details.",

  places: [
    ["methedras", "Methedras (Last Peak)", "mountain", "l", "The last peak of the Misty Mountains, standing at the southern end of the range above Fangorn and Isengard. Its white head glimmers above the forest, and the Entwash springs from its green roots. Merry and Pippin saw it from the Wold, and the Fellowship glimpsed it from the river."],
  ],

  placeRegions: {
    "The Misty Mountains & the North": ["methedras"],
  },

  placeDeep: {
    "methedras": "Methedras endures as the southern sentinel of the Misty Mountains; the Entwash still leaps from its springs, and the white peak still watches the forest and the wizard's ring. When Saruman fell, the smoke of Isengard rose behind its shoulder, and the Ents' cleansing reached its feet. No tale tells of Dwarves returning to its slopes, but the Entwash runs clear and the mountain stands, the last of the range, keeping its ancient watch over the Gap of Rohan.",
    "withered-heath": "The cold-drakes are dead; the heath is cold, the dragons' bones are dust, and Smaug's shadow is gone. The Withered Heath lay in the Grey Mountains, where the great worms bred and Scatha the Worm had her hoard; Fram of the Éothéod slew Scatha and won the hoard, but the Dwarves claimed it and Fram sent them a necklace of Scatha's teeth — so the feud began. After the Dwarves fled the Grey Mountains in TA 2589, the heath lay empty, and the dragons' bones whitened in the wind; if any cold-drakes remain, the books do not say.",
    "icebay-of-forochel": "The ice still grips the bay; the Lossoth dwell on the floes, and Arvedui's crown is lost in the deeps. The Icebay of Forochel is the great inlet where the Lossoth, the Snowmen of Forochel, house in snow-huts and slide on the ice with bones on their feet. Arvedui Last-king of Arthedain fled here in TA 1974, but the Lossoth smelled danger and counselled him to wait for summer; he boarded Círdan's ship and the ice crushed it, drowning the king and the palantíri of Annúminas and Amon Sûl. The bay endures, frozen and silent, the Lossoth keeping their ancient ways on the Cape of Forochel, untouched by the King's writ.",
  },

  placeAliases: {
    "methedras": ["Last Peak", "Last Mountain"],
    "withered-heath": ["Dragons' Heath"],
    "icebay-of-forochel": ["Ice Bay of Forochel", "Forochel Bay"],
  },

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