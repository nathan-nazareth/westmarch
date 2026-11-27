// ─── Place pages: deepen thin endings, add Brown Lands ───────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-3",
  title: "Place pages — deepen thin endings, add Brown Lands",
  scope: "Deepen Araman, Avallone, Oromet, Gardens of Lorien endings with book-attested details; add Brown Lands (Entwives' gardens) with region and aliases.",

  // ─── New place ────────────────────────────────────────────────────────────
  places: [
    ["brown-lands", "Brown Lands", "region", "l", "Vast desolate wolds between Southern Mirkwood and the Emyn Muil, where the Entwives' gardens once blossomed. Treebeard tells the hobbits: \"Men call them the Brown Lands now.\""],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    araman:
      "The cold coast was left behind when the Noldor crossed the Helcaraxe; no foot has trod its frosted sands since the First Age. " +
      "Morgoth and Ungoliant fled through its barren plains between the Pelori and the Great Sea, and the echoes of Morgoth's cry in Lammoth " +
      "still haunt the waste; Feanor abandoned Fingolfin here, burning the white ships at Losgar, and the Doom of the Noldor was pronounced " +
      "upon these northern shores.",

    avallone:
      "The Master-stone abides yet in the tower of Avallone; the haven still welcomes ships on the Straight Road. " +
      "It is the haven of the Eldar upon Eressea, easternmost of the Undying Lands, the first sight mariners behold drawing nigh to Valinor. " +
      "From here the White Tree's lineage came to Numenor — a seedling of Celeborn from Eressea, itself a seedling of Galathilion, the image of Telperion. " +
      "Ar-Pharazon's fleets encompassed it in his madness; after the Downfall it was taken away, yet Elendil gazed upon its tower from Emyn Beraid's palantir.",

    oromet:
      "Numenor drowned with all its hills; Oromet's tower is fathoms down, and no watcher gazes westward from it now. " +
      "Upon this hill near Andunie stood the ancient tower of King Minastir, whence Tar-Palantir gazed westward in yearning, " +
      "hoping to see some sail from the West; but no ship came ever again, and Avallone was veiled in cloud.",

    "lorien-gardens":
      "Irmo and Este tend the gardens still; the fountains flow, and the weary of Arda find rest there yet. " +
      "Here Miriel Finwe's wife laid down to sleep and her spirit departed to Mandos; here Finwe sat beneath the silver willows calling her names in vain. " +
      "Melian the Maia dwelt in these gardens before coming to Middle-earth, and the nightingales of Lorien taught her their song; " +
      "after Thingol's death she returned to these gardens to muse upon her sorrows, and this tale speaks of her no more.",

    "brown-lands":
      "Men call them the Brown Lands now, but once they were the gardens of the Entwives. Treebeard tells the hobbits " +
      "how the Entwives crossed the Great River and made gardens that blossomed richly, teaching Men the crafts of " +
      "order and plenty. When the Darkness came in the North, the Entwives' land was blasted; their gardens withered, " +
      "their fields wasted, and only desolate brown wolds remain between Southern Mirkwood and the Emyn Muil. " +
      "Ents remember the white blossoms of the Entwives' pear-trees, and the land was made barren as a warning " +
      "that the gardens of Men should not forget the gifts of the Earth.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    "The Misty Mountains & the North": ["brown-lands"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "brown-lands": ["the Brown Lands"],
    araman: [],
    avallone: ["Avallone"],
    oromet: [],
    "lorien-gardens": ["Gardens of Lorien", "Lorien gardens"],
  },
};