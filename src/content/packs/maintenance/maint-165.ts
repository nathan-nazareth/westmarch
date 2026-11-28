// ─── Place pages: fix Helcar/Cuivienen & Ethir Anduin regions, deepen Pelargir & Lossarnach, add Brandywine River ─────────
// Verified against .tmp-books/*.txt (Hobbit, LotR, Silmarillion, appendices).
// Helcar & Cuivienen: lie far off in the east of Middle-earth and northward; *The Silmarillion*, "Of the Coming of the Elves".
// Ethir Anduin (Mouths of Anduin): the delta is in Gondor (Bay of Belfalas), not Mordor.
// Pelargir: add the capture of the Corsair fleet by Aragorn and the Dead Men (*The Return of the King*, "The Battle of the Pelennor Fields").
// Lossarnach: add Forlong the Fat's death at the Battle of the Pelennor (*The Return of the King*, "The Battle of the Pelennor Fields").
// Brandywine River (Baranduin): new place with description, deep ending, region, and aliases.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-165",
  title: "Place pages: fix Helcar/Cuivienen & Ethir Anduin regions, deepen Pelargir & Lossarnach, add Brandywine River",
  scope:
    "Fix helcar/cuivienen region to Harad, Khand & Rhûn (canon: far east/north); fix ethir-anduin region to Rohan & Gondor (delta in Gondor, not Mordor); deepen Pelargir (Corsair fleet capture) and Lossarnach (Forlong's death); add Brandywine River with placeDeep, placeRegions, placeAliases.",

  places: [
    ["baranduin", "Brandywine River (Baranduin)", "river", "h,l", "The great river that forms the eastern border of the Shire, crossed by the Brandywine Bridge on the East Road from Bree. The Fallohide brothers Marcho and Blanco first crossed it in TA 1601, marking Year One of the Shire-reckoning. The Withywindle flows out of the Old Forest into the Brandywine below Haysend; the High Hay hedge runs from the Bridge to Haysend. The folk of the Marish dwell along its southern reaches, and the Bucklanders of the Eastmarch boat upon it from the far shore."],
  ],

  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Rohan & Gondor": ["ethir-anduin"],
    "The Shire & Eriador": ["baranduin"],
  },

  placeDeep: {
    "cuivienen": "The bay on the Inland Sea of Helcar where the Elves first awoke under the stars, and where Oromë found them, and the stars were reflected in its waters. Its waters were altered by the Changing of the World; Cuiviénen is gone from the maps of the Third Age, but the memory of the starlit mere where the Firstborn opened their eyes endures in the oldest songs of the Eldar. *The Silmarillion*, \"Of the Coming of the Elves\" recounts: \"it lay far off in the east of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar\".",
    "helcar": "The vast inland sea created when the northern Lamp Illuin fell; on its shore lay Cuiviénen where the Elves first awoke. Its waters were altered by the Changing of the World, and the Lamps of the Valar were set upon it before their fall. No map of the Third Age shows it; the sea covers its bed. The crash of Illuin formed this sea, and the Orocarni mountains rose about its eastern shore. *The Silmarillion*, \"Of the Coming of the Elves\".",
    "ethir-anduin": "The delta endures; the sea-birds still wheel over the green and silver channels, and the Great River still empties into the Bay of Belfalas. After the War the corsairs of Umbar were driven from its mouths, and the ships of Gondor sail freely to the Harlond. *The Fellowship of the Ring*, \"The Mirror of Galadriel\"; *The Return of the King*, \"The Steward and the King\".",
    "pelargir": "The great port is Gondor's again; the Corsairs are broken, the fleet of the King sails, and the Anduin flows to the Sea. At Pelargir the Heir of Isildur came with the Dead Men and captured the Corsair fleet, fifty great ships, and sailed them up the Anduin to relieve Minas Tirith (*The Return of the King*, \"The Battle of the Pelennor Fields\").",
    "lossarnach": "The Flower-vales bloom; the White Tree's scion grows, the fruit is sweet, and the people of Gondor love this land. Forlong the Fat, Lord of Lossarnach, led two hundred men to the Battle of the Pelennor and fell as he fought alone on foot (*The Return of the King*, \"The Battle of the Pelennor Fields\").",
    "baranduin": "The Bridge still carries the East Road; the Bucklanders still boat on its eastern shore, and the Brandywine still marks the boundary where the Shire ends and the wild begins. In the Fourth Age the King's writ runs to the river and beyond, but the hobbits' ancient habit — mistrusting boats and deep water — endures unchanged. The crossing of the Brandywine in 1601 remains Year One of the Shire-reckoning. *The Fellowship of the Ring*, Prologue; *The Return of the King*, Book VI, ch. 8.",
  },

  placeAliases: {
    "baranduin": ["Baranduin", "Brandywine", "Brandywine River"],
  },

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