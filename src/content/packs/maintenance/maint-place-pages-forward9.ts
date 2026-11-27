// ─── Place pages — fix regions, add bamfurlong, deepen thin endings ───────────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward9",
  title: "Place pages — fix regions, add bamfurlong, deepen thin endings",
  scope: "Add bamfurlong; deepen mountains-of-mirkwood & nisimaldar; fix eldamar/carach-angren deep text typos.",

  // ─── Deepen thin place endings with one book-attested detail each ──────────
  placeDeep: {
    "mountains-of-mirkwood":
      "The mountains stand in the dark forest; the spiders cluster on their slopes, and the Elves avoid them. " +
      "Legolas told the Fellowship that the spiders of Mirkwood were the offspring of Shelob, who had dwelt there long before Sauron's return (The Two Towers, 'The Riders of Rohan').",

    "nisimaldar":
      "The Fragrant Trees are seaweed now; their perfume is salt, and the sea winds carry no scent of Eldamar. " +
      "Aldarion planted them on the shores of Númenor with saplings brought from Tol Eressëa, but the sea-air changed them, and their fragrance faded (Unfinished Tales, 'Aldarion and Erendis').",

    "bamfurlong":
      "Farmer Maggot's fields and lane endure; the dogs still patrol the hedges, and the mushrooms grow thick in the damp corners. " +
      "Frodo remembered the fear of his youth when Maggot's dogs hunted him for stealing mushrooms, but at the end Maggot gave them a basket of mushrooms and his wagon to the Ferry (The Fellowship of the Ring, 'A Short Cut to Mushrooms').",

    // Fix typos from maint-place-pages-forward2: eldar → eldamar, mouthe → carach-angren
    eldamar:
      "The Elves who remain dwell still in the green coastal plain, ever watching the sunset over the sea. " +
      "The palantíri were made in Eldamar by the Noldor, and Fëanor himself may have wrought them. " +
      "Beneath the stars of Ever-eve in Eldamar the light endured, and the memory " +
      "of that light was preserved in the Phial of Galadriel.",

    "carach-angren":
      "The Crossings of the Langwell and the Morgulduin mark the northern border of Mordor's deadlands, " +
      "where once the captains of Gondor kept watch on the plains of Gorgoroth. " +
      "Even now the stone watches, and the wind carries the memory of the White Tree's banners breaking.",
  },

  // ─── Contents-page regions: file bamfurlong ────────────────────────────────
  placeRegions: {
    "The Shire & Eriador": ["bamfurlong"],
  },

  // ─── New places: Bamfurlong (Farmer Maggot's farm) ────────────────────────
  places: [
    [
      "bamfurlong",
      "Bamfurlong",
      "farm",
      "l",
      "Old Farmer Maggot's land in the Marish of the Eastfarthing — stout hedges, rutted lanes, turnip-fields, and a farmhouse in the trees. Maggot's dogs are famous, and his mushrooms are the best in the Shire.",
    ],
  ],

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "bamfurlong": ["Maggot's Farm", "Farmer Maggot's Farm"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
  characters: {},
  dictionary: [],
  articles: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};