// ─── Night-shift pack 02 ───────────────────────────────────────
// Places of Númenor & the Second Age
// New places of the Second Age — the drowned island, its haven-cities, and the realms of Men in the West.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-02",
  title: "Places of Númenor & the Second Age",
  scope: "All places of the drowned island of Númenor and the Second Age realms of Men in the West.",
  places: [
    ["andustar", "Andustar", "region", "s", "The west promontory of Númenor, fertile and wooded, where the havens of Andúnië and Eldalondë lay. The Faithful dwelt here, and their ships sailed to Middle-earth."],
    ["andunie", "Andúnië", "city", "s", "The great western port of Númenor and seat of the Lords of Andúnië, ancestors of Elendil. From its quays the Faithful watched the fleets of Ar-Pharazôn sail west."],
    ["armenelos", "Armenelos", "city", "s", "Armenelos the Golden, the capital of Númenor, lying inland near the eastern foot of the Meneltarma. Here stood the King's palace and the White Tree."],
    ["eldalonde", "Eldalondë", "city", "s", "Eldalondë the Green, a western haven on the Bay of Eldanna where the Elves of Tol Eressëa often landed, bearing gifts from Valinor."],
    ["emerie", "Emerië", "region", "s", "The rolling pastoral downs in southern Mittalmar, famous for sheep-herding and the white flocks that grazed under the shadow of the Meneltarma."],
    ["forostar", "Forostar", "region", "s", "The rocky, windswept northern promontory of Númenor, where the stars shone bright and the lighthouse of Sorontil stood."],
    ["hyarnustar", "Hyarnustar", "region", "s", "The south-western region of Númenor, known for vineyards, warm coasts, and the haven of Eldalondë."],
    ["hyarrostar", "Hyarrostar", "region", "s", "The south-eastern region of Númenor, famed for its vast timber plantations used for shipbuilding."],
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "s", "The sacred central mountain of Númenor, where Eru Ilúvatar was worshipped in the Hallow at its summit. No building stood upon its slopes."],
    ["mittalmar", "Mittalmar", "region", "s", "The central inland region of Númenor surrounding the Meneltarma, the heart of the island's agriculture and the seat of the King's domain."],
    ["nindamos", "Nindamos", "city", "s", "A fishing town in the southern marshes of Hyarrostar near the mouth of the Siril, where the river's waters met the sea."],
    ["nisimaldar", "Nísimaldar (Fragrant Trees)", "region", "s", "The region surrounding Eldalondë, planted with immortal trees brought from Eldamar, whose fragrance never faded."],
    ["ondosto", "Ondosto", "city", "s", "A stone-quarrying city in the northern region of Forostar, where the stone for the King's buildings was hewn."],
    ["orrostar", "Orrostar", "region", "s", "The cool, grain-growing eastern promontory of Númenor, stretching from the foot of the Meneltarma to the sea."],
    ["romenna", "Rómenna", "city", "s", "The chief eastern port and shipbuilding centre of Númenor, from which Elendil's ships escaped the Downfall. Here the Faithful kept their ships ready."],
    ["sorontil", "Sorontil", "headland", "s", "A steep northern headland of Forostar where great eagles nested, watching over the sea toward Middle-earth."],
  ],
  placeRegions: {
    // The one Númenor heading on the contents page: the island itself, its
    // provinces, and the havens the Faithful kept in Middle-earth.
    "Númenor (Westernesse)": [
      "numenor", "umbar", "oromet",
      "andustar", "andunie", "armenelos", "eldalonde", "emerie",
      "forostar", "hyarnustar", "hyarrostar", "meneltarma",
      "mittalmar", "nindamos", "nisimaldar", "ondosto",
      "orrostar", "romenna", "sorontil"
    ]
  },
  placeDeep: {
    "andustar": "The land was drowned in the Downfall; the havens of Andúnië and Eldalondë are fathoms deep, and the woods of Andustar sleep under the waves.",
    "andunie": "The great western port is gone; the Faithful's quays are fathoms deep, and the stone of the Lords of Andúnië lies under the sea.",
    "armenelos": "The Golden City was swallowed; the King's palace and the White Tree were lost, and no diver finds its golden domes.",
    "eldalonde": "The Green Haven is drowned; the immortal trees of Nísimaldar are seaweed now, and the Elves of Tol Eressëa come no more.",
    "emerie": "The sheep-folds are gone; the downs are seabed, and the white flocks graze in the memory of the Faithful.",
    "forostar": "The Northlands are under the waves; the lighthouse of Sorontil is a reef, and the eagles nest no more on its cliffs.",
    "hyarnustar": "The vineyards are sea; the sweet wine of Númenor is salt, and the sunken vines are coral.",
    "hyarrostar": "The timber plantations are salt-marsh; the great oaks and pines that built the fleets are stone beneath the waves.",
    "meneltarma": "The Pillar of Heaven stands yet, some say, a lonely peak above the waves where the Hallow was; but no mortal foot has trod it since the Downfall.",
    "mittalmar": "The heart of Númenor is seabed; the King's roads are ocean currents, and the halls of the Kings are drowned.",
    "nindamos": "The fishing town is a reef; the nets rot in the deep, and the Siril's mouth is a salt marsh.",
    "nisimaldar": "The Fragrant Trees are seaweed now; their perfume is salt, and the sea winds carry no scent of Eldamar.",
    "ondosto": "The quarries are flooded; the stone for the King's towers is coral, and the picks of the masons rust in the dark.",
    "orrostar": "The grain-lands are salt-marsh; the golden wheat of Orrostar feeds only fish, and the granaries are silt.",
    "romenna": "The eastern port is drowned; the shipyards that built the Faithful's escape are coral, and the Straight Road begins elsewhere now.",
    "sorontil": "The eagle's headland is a reef; the eagles have flown west, and the lighthouse is a memory in the foam."
  },
  placeAliases: {
    "andustar": [],
    "andunie": ["Haven of the West"],
    "armenelos": ["Armenelos the Golden"],
    "eldalonde": ["Eldalondë the Green"],
    "emerie": [],
    "forostar": [],
    "hyarnustar": [],
    "hyarrostar": [],
    "meneltarma": ["Pillar of Heaven", "Hallow of Meneltarma"],
    "mittalmar": [],
    "nindamos": [],
    "nisimaldar": ["Fragrant Trees"],
    "ondosto": [],
    "orrostar": [],
    "romenna": ["Rómenna the Great Haven"],
    "sorontil": ["Eagle's Headland"],
  },
};