// ─── Night-shift pack 06 ───────────────────────────────────────
// Places of the Far East, Far South & Outer World
// The edges of the world — the lands beyond the maps of the Third Age, and the ancient lands of the beginning.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-06",
  title: "Places of the Far East, Far South & Outer World",
  scope: "The lands beyond the known maps — the Far East, Far South, and the ancient lands of the beginning of Arda.",
  places: [
    ["almaren", "Almaren", "island", "s", "The first dwelling of the Valar on an island in the Great Lake in the centre of Middle-earth, before the fall of the Two Lamps. Destroyed by Melkor."],
    ["burnt-lands-of-the-sun", "Burnt Lands of the Sun", "region", "s", "The scorching equatorial lands in the far south of Arda, where the Sun passes overhead and nothing green grows."],
    ["cuivienen", "Cuiviénen (Water of Awakening)", "bay", "s", "The bay on the Inland Sea of Helcar where the Elves first awoke under the stars, and where Oromë found them."],
    ["dark-land", "Dark Land (Hyarmenor)", "continent", "s", "The uninhabited southern continent separated from Middle-earth by the South Sea, also called Hyarmenor."],
    ["dorwinion", "Dorwinion", "region", "s,l", "The fertile land on the north-western shores of the Sea of Rhûn, famous for its potent wine traded to Laketown and the Woodland Realm."],
    ["far-harad", "Far Harad", "region", "s", "The deep southern lands of jungles and deserts, home of the Mûmakil (oliphaunts), far beyond the reach of Gondor."],
    ["harondor", "Harondor (South Gondor)", "region", "s,l", "The disputed desert region between the rivers Poros and Harnen, claimed by Gondor but held by the Haradrim."],
    ["helcar", "Helcar (Inland Sea of)", "sea", "s", "The vast inland sea created when the northern Lamp Illuin fell, on whose shore Cuiviénen lay."],
    ["hildorien", "Hildórien", "region", "s", "The Land of the Followers, the eastern region of Middle-earth where Men first awoke in the First Age."],
    ["near-harad", "Near Harad", "region", "s,l", "The northern desert regions of Harad directly south of Harondor and Umbar, whence the Haradrim came to war."],
    ["orocarni", "Orocarni (Red Mountains)", "mountains", "s", "The great mountain range in the far east of Middle-earth, where the Elves awoke and the Dwarves had their eastern mansions."],
    ["rhun-sea", "Rhûn (Sea of Rhûn)", "sea", "s,l", "The large inland sea in eastern Middle-earth around which the Easterlings dwelt, fed by the River Running (Carnen)."],
    ["walls-of-the-sun", "Walls of the Sun", "mountains", "s", "The easternmost mountain range of Arda bordering the Ekkaia (Encircling Sea), where the Sun rises."],
  ],
  placeRegions: {
    "The Far East, Far South & Outer World": [
      "almaren", "burnt-lands-of-the-sun", "cuivienen", "dark-land",
      "dorwinion", "far-harad", "harondor", "helcar", "hildorien",
      "near-harad", "orocarni", "rhun-sea", "walls-of-the-sun"
    ]
  },
  placeDeep: {
    "almaren": "The island was shattered when Melkor overthrew the Lamps; the Great Lake is gone, the Valar departed to Aman, and no trace of Almaren remains in Middle-earth.",
    "burnt-lands-of-the-sun": "The scorching waste endures; the Sun passes overhead, no green thing grows, and the maps of the Third Age end at its borders.",
    "cuivienen": "The bay is dried or changed; the Inland Sea of Helcar is altered, the Elves awoke here long ago, and the stars they first saw still shine.",
    "dark-land": "The southern continent lies empty; no ship of the Third Age reached it, the South Sea separates it, and its secrets are untold.",
    "dorwinion": "The wine still flows; the vines grow on the shores of the Sea of Rhûn, the Dorwinion merchants trade with Laketown, and the vintage is famous.",
    "far-harad": "The jungles and deserts are vast; the Mûmakil roam, the Men are strange, and no Gondorian foot has trod these lands since the kings.",
    "harondor": "The disputed land is Gondor's again; King Elessar reclaimed it, the Poros and Harnen are borders of the Reunited Kingdom, and the Haradrim made peace.",
    "helcar": "The inland sea is changed; the fall of Illuin made it, the Elves awoke on its shore, and its waters are altered by the Changing of the World.",
    "hildorien": "Men awoke here and fled west; the Shadow found them early, the Easterlings remain, and the land of their waking is far in the East.",
    "near-harad": "The desert folk made peace; the Corsairs of Umbar are broken, the Southron armies are gone, and the King's writ runs to the Harnen.",
    "orocarni": "The Red Mountains stand in the East; the Dwarves' eastern mansions are deep, the Elves awoke in their shadow, and the Sun rises red behind them.",
    "rhun-sea": "The inland sea endures; the Easterlings dwell on its shores, the River Running feeds it, and the Blue Wizards' work is untold.",
    "walls-of-the-sun": "The easternmost mountains stand; the Ekkaia surrounds them, the Sun rises through the Gates of Morning, and the world ends here."
  },
  placeAliases: {
    "almaren": [],
    "burnt-lands-of-the-sun": ["Burnt Lands of the Sun"],
    "cuivienen": ["Cuiviénen", "Water of Awakening", "Koivië-néni"],
    "dark-land": ["Hyarmenor", "South Land"],
    "dorwinion": [],
    "far-harad": [],
    "harondor": ["South Gondor"],
    "helcar": ["Helcar", "Inland Sea of Helcar", "Sea of Helcar"],
    "hildorien": ["Hildórien", "Land of the Followers"],
    "near-harad": [],
    "orocarni": ["Red Mountains", "Orocarni"],
    "rhun-sea": ["Sea of Rhûn", "Rhûn"],
    "walls-of-the-sun": [],
  },
};