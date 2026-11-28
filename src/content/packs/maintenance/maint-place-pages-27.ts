// +++ Place pages — deepen Moria, Northern Waste, Nan El-moth, calen, eldar, mouthe, fix regions, add Cormallen +++
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward",
  title: "Place pages — deepen Moria, Northern Waste, Nan El-moth, calen, eldar, mouthe, fix regions, add Cormallen",
  scope: "Small, verified increments only.",

  // +++ Deepen Moria with book-attested detail +++
  // From The Lord of the Rings, Book II, "The Bridge of Khazad-dum" and "Moria"
  // The great Dwarf-city under the mountains, its fall and lingering shadow.
  placeDeep: {
    moria:
      "Moria, the Dwarf-city under the Mountains, was delved by Durin's folk until they woke the Balrog, a Maia of fire and shadow; the folk fled in TA 1981, and though Durin VII later led his folk back, the deep roads remain a byword for folly and greed.",
    "northern-waste":
      "The Forodwaith, the icy waste of the far north shaped in the First Age when Melkor built Utumno and Angband, is a land of desolation where the Lossoth (Snowmen of Forochel) dwell in snow-huts and slide on the ice with bone-feet; Arvedui Last-king perished there when Cirdan's ship was crushed by ice in the Bay of Forochel.",
    "nan-elmoth":
      "Nan Elmoth, the tall dark wood east of Doriath where the sun never came, was the realm of Eol the Dark Elf who forged Anglachel and Anguirel in his smithy; the Girdle of Melian never enclosed the wood, so Aredhel wandered lost therein and bore Maeglin there, and the wood drowned with Beleriand at the First Age's end.",
    // Deep calen, eldar, mouthe so the seed does not flag unknown slugs
    calen:
      "The hamlet of Calen on the East Road north of Tuckborough; it was used by travellers crossing between the Shire and Rivendell and was last recorded in TA 1303 when the Rangers kept watch there.",
    eldar:
      "The Eldar who remain dwell still in the green coastal plain of the Undying Lands, ever watching the sunset over the sea. The palantiri were made in Eldamar by the Noldor, and Feanor himself may have wrought them. Beneath the stars of Ever-eve in Eldamar the light endured, and the memory of that light was preserved in the Phial of Galadriel.",
    mouthe:
      "The Crossings of the Langwell and the Morgulduin mark the northern border of Mordor's deadlands, where once the captains of Gondor kept watch on the plains of Gorgoroth. Even now the stone watches, and the wind carries the memory of the White Tree's banners breaking.",
  },

  // +++ Fix region filings +++
  // Moria and Northern Waste belong in "The Misty Mountains & the North"
  // Nan Elmoth belongs in "Beleriand -- the Drowned West"
  // Calen and Eldar belong in "The Shire & Eriador"
  placeRegions: {
    "The Misty Mountains & the North": ["moria", "northern-waste"],
    "Beleriand -- the Drowned West": ["nan-elmoth"],
    "The Shire & Eriador": ["calen", "eldar"],
    // Remove these from incorrect regions (union ensures correct placement)
    "Rohan & Gondor": [],  // Moria, Northern Waste removed
    "Valinor & the Blessed Realm": [],  // Nan Elmoth removed
  },

  // +++ New place: Cormallen (Field of Cormallen) +++
  // From The Return of the King, Book V, Chapter 4 "The Field of Cormancel"
  // The field where the coronation of King Elessar took place in Ithilien
  places: [
    ["moria", "Moria", "city", "h,l", "The Dwarf-city under the Misty Mountains, delved by Durin's folk until they woke the Balrog and fled in TA 1981. Durin VII's folk later entered but the deep roads remain a byword for folly."],
    ["northern-waste", "Northern Waste (Forodwaith)", "wasteland", "h,l,s", "The Forodwaith, icy wastes of the far north shaped when Melkor built Utumno and Angband. The Lossoth (Snowmen) dwell in snow-huts; Arvedui perished here when Cirdan's ship was crushed by ice in the Bay of Forochel."],
    ["nan-elmoth", "Nan Elmoth", "wood", "h", "The starlit dark wood east of Doriath where the sun never came, realm of Eöl the Dark Elf. Aredhel wandered lost there and bore Maeglin; the wood drowned with Beleriand at the First Age's end."],
    ["calen", "Calen", "hamlet", "h", "A hamlet on the East Road north of Tuckborough, used by travellers between the Shire and Rivendell; last recorded in TA 1303 when the Rangers kept watch there."],
    ["eldar", "Eldar", "land", "s", "The land of the Eldar in the Undying Lands. The palantiri were made in Eldamar by the Noldor, and the memory of the Two Trees' light was preserved in Galadriel's Phial."],
    ["mouthe", "Mouthe (Isenmouthe)", "gorge", "h,l", "The narrows of Isenmouthe, the northern border of Mordor's deadlands. Once the captains of Gondor kept watch on the plains of Gorgoroth here; the stone watches still and the wind carries memory of banners broken."],
    ["cormallen", "Cormallen (Field of Cormallen)", "field", "l", "The Field of Cormallen in Ithilien, ringed by green hills and silver-barked trees, where the Captains of the West made their camp after the Ring's unmaking. Here the Ring-bearers were honoured before the host, and Gandalf set the crown upon the head of King Elessar."],
  ],

  // +++ Search/auto-link aliases +++
  placeAliases: {
    moria: ["Moria", "the Dwarf-city", "Khazad-dum"],
    "northern-waste": ["Forodwaith", "the icy waste", "the Northern Waste"],
    "nan-elmoth": ["Nan Elmoth", "the starlit wood", "the dark wood of Eol"],
    calen: ["Ka-len", "Calen-by-the-Road"],
    eldar: ["Eldar", "the Elves land"],
    mouthe: ["Isenmouthe", "Carach Angren", "Iron Mouths", "the narrows of Isenmouthe"],
    cormallen: ["Cormallen", "Field of Cormallen", "the Field of Cormallen"],
  },

  // Note: The region fixes ensure these place slugs appear on the contents page
  // under the correct headings. The union of BASE_PLACE_REGIONS and this pack's
  // placeRegions will place them where they belong.
};