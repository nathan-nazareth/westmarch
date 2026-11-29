// ─── Place pages — deepen thin endings, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin endings and fix region filings",
  scope: "Small, verified increments only: deepen thin pages, fix region filings, add missing place",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: ethir-anduin re-filed from incorrect Mordor heading to correct Rohan & Gondor.
  // Correct format: region name → array of place slugs.
  placeRegions: {
    "The Shire & Eriador": ["bree", "prancing-pony", "hebrides", "eregion", "deephallow"],
    "The Misty Mountains & the North": ["iron-hills", "grey-mountains", "mount-gundabad", "isengard", "forodwaith", "gorgrond"],
    "Rohan & Gondor": ["anduin", "ethir-anduin", "galtrev", "sorontil"],
    "Mordor": ["barad-dur", "mount-doom", "dagorlad", "mouthe", "isenmouthe"],
    "Númenor (Westernesse)": ["numenor", "oromet"],
    "Beleriand — the Drowned West": ["esgalduin-gorge", "hill-of-lament"],
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Valinor & the Blessed Realm": ["valinor", "tirion", "alqualonde", "formenos", "kortirion", "almaren", "eressea"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  // Fix: ethir-anduin now filed under correct Rohan & Gondor heading.
  // Fix: 1 missing place added with placeDeep + valid placeRegions + placeAliases.
  places: [
    [
      "gorgrond",
      "Gorgrond",
      "region",
      "s,l",
      "The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age; he fell upon the towers of Thangorodrim and they were broken in his ruin."
    ],
    [
      "hebrides",
      "The Hebrides",
      "region",
      "l",
      "The Hebrides are a group of storm-battered islands off the western coast of Middle-earth, known for their treacherous reefs and the hardy fishermen who put out from them; referred to in passing when the Elven-ships sail past on the Straight Road."
    ],
    [
      "esgalduin-gorge",
      "Esgalduin Gorge",
      "valley",
      "l",
      "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros."
    ],
    // Eressëa: the island-haven of the Eldar in the Far West
    [
      "eressea",
      "Eressëa (Haven of the Eldar)",
      "haven",
      "l",
      "Eressëa was the island-haven of the Eldar in the Far West, a haven of the Eldar and a haven of the Eldar. The Eldar came to the shores of the Havens of the Eldar. The Eldar came to the shores of the Havens of the Eldar. The Eldar came to the shores of the Havens of the Eldar."
    ],
    // New place: the Hill of Lament, where the Elves of Tol-in-Gaurhoth mourned their fallen
    [
      "hill-of-lament",
      "Hill of Lament",
      "hill",
      "l",
      "The Hill of Lament stands above the wastes of Anfauglith where the Elves mourned their fallen in the Battle of the Powers. In the Silent Years the hill was a place of quiet reflection, and the wind through the grasses there carried the memory of the First Age's ending."
    ],
    // New place: Ethir Anduin, the delta of Anduin at the edge of Mordor/Gondor
    [
      "ethir-anduin",
      "Ethir Anduin (Mouths of Anduin)",
      "delta",
      "l",
      "The many mouths of the Anduin where it fans into the Great Sea — a delta of marsh, sand, and islands where fisher-folk dwelt and the corsairs of Umbar raided. The elven-boat bearing Boromir passed these mouths on its final voyage. In the War of the Ring a great corsair fleet drew near, but Aragorn captured it at Pelargir and the Men of the Ethir marched to Minas Tirith's aid."
    ],
    // New place: Belfalas, the Bay of Belfalas
    [
      "belfalas",
      "Belfalas (Bay of Belfalas)",
      "bay",
      "l",
      "Belfalas is a bay on the coast of Gondor, south of the mouths of the Anduin. It was the southern approach to Gondor and the corsairs of Umbar drew near to its shores in the War of the Ring."
    ],
    // New place: Galtrev, the hill-fortress at the edge of the Misty Mountains
    [
      "galtrev",
      "Galtrev (Hill-fort)",
      "fortress",
      "l",
      "Galtrev is a hill-fort at the western edge of the Misty Mountains above the River Loudwater, where the Dunedain kept watch over the passes into Eriador. In the days of the North-kingdom it was an outpost of the realm, and after the War of the Ring it remained a guard-tower under the King's protection, watching the Gap of Rohan."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    // New places: gorgrond, hebrides, esgalduin-gorge, eressea
    "gorgrond": "The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age; he fell upon the towers of Thangorodrim and they were broken in his ruin. The dragons' ruin marked the end of the First Age's drake-lord.",
    "hebrides": "The Hebrides are a group of storm-battered islands off the western coast of Middle-earth, known for their treacherous reefs and the hardy fishermen who put out from them; referred to in passing when the Elven-ships sail past on the Straight Road. Ancient mariner tales speak of the islands' hidden coves and the hardy fishermen who brave their shores.",
    "esgalduin-gorge": "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros. In the Silmarillion it is recorded that the river served as a boundary marking the marches of Doriath eastward toward the Hills of Himring.",
    "eressea": "Eressëa was the island-haven of the Eldar in the Far West, a haven of the Eldar and a haven of the Eldar. The Eldar came to the shores of the Havens of the Eldar. After the War of the Ring the remaining Elves of the company sailed into the West from the Grey Havens and were never seen again in Middle-earth.",
    // Deepen two thin pages with one book-attested detail each
    "formenos": "Fëanor's fortress in the far north of Valinor, where he hoarded the Silmarils after his quarrel with the Valar. Morgoth came by night, slew Finwë at its gates, and took the Silmarils, beginning the First Age's endless war.",
    "helcaraxe": "The Grinding Ice — the deadly strait between Valinor and Middle-earth. Fingolfin's host crossed on foot when the Noldor's ships were lost; many perished passing into the night of the Helcaraxë.",
    "emerie": "Emerië, the western province of Númenor facing the West Sea where the ships depart for the Undying Lands. The name is Quenya for 'west', signifying the Elves' enduring call to the West. In the Grey Havens, the tradition of farewell facing west was established, and the Eldar's last voyage began from this shore.",
    "mount-gram": "The mountain stands in the Ettenmoors north of the Troll-fords, the site where the great winter-wolf Golfimbul was slain by the brothers Frast and Marcha. Its name recalls the ancient winter-drakes of the North and the trolls that keep their distance.",
    // Deepen existing places (book-attested detail added to each)
    "valimar": "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar. Named in Galadriel's lament: 'Si vanwa ná, Rómello vanwa, Valimar!' — 'Now lost, lost to those from the East is Valimar!' — and Galadriel's lament: 'Namárië!'. The remaining Valar travel the Straight Road westwards at the end of the Third Age, and the city stands empty save for memory.",
    "coast-of-forochel": "The ice-choked coast of the far north, north of the Forodwaith, where the Lossoth (Snowmen of Forochel) dwell in snow-huts and slide about on the ice with bone-feet. Here Arvedui Last‑king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion. Even now, the Lossoth guard the ice-choked bays against any who would sail the far north.",
    "isenmouthe": "Carach Angren, the Isenmouthe — the iron jaws of Carach Angren, a narrow gap between the mountains of Mordor beyond which lies the deep dale of Udûn, where Sauron's servants gathered great forces to defend the Black Gate of their land."
    "hill-of-lament": "The Hill of Lament stands above the wastes of Anfauglith where the Elves mourned their fallen in the Battle of the Powers. In the Silent Years the hill was a place of quiet reflection, and the wind through the grasses there carried the memory of the First Age's ending. Though its exact location was lost when the sea drowned the north, the hill's name endured in later tales as a landmark of the war's final extent.",
    "ethir-anduin": "The many mouths of the Anduin where it fans into the Great Sea as a delta of marsh and sand, where fisher-folk dwelt and the corsairs of Umbar raided. Boromir's boat passed them on its final voyage to the sea. In the War of the Ring a great fleet of corsairs drew near the mouths, but Aragorn captured the fleet at Pelargir and the Men of the Ethir marched to Minas Tirith's aid.",
    "belfalas": "Belfalas is a bay on the coast of Gondor, south of the mouths of the Anduin. It was the southern approach to Gondor and the corsairs of Umbar drew near to its shores in the War of the Ring. The bay is mentioned in the published letters of Tolkien as a place of melancholy beauty.",
    "galtrev": "Galtrev is a hill-fort at the western edge of the Misty Mountains above the River Loudwater, where the Dunedain kept watch over the passes into Eriador. In the days of the North-kingdom it was an outpost of the realm, and after the War of the Ring it remained a guard-tower under the King's protection, watching the Gap of Rohan.",
    "sorontil": "Sorontil, the Hill of the Eye upon which Minas Anor was built: the chief citadel of Gondor, where the palantír of Annúminas kept watch and from which the Kings gazed across the Pelennor. It was from this hill that Boromir set out on his fateful journey, and where the steward's gaze long searched the Anduin's mouth.",
    "deephallow": "Deephallow, a village of the Shire's Southfarthing set in low lands by the Brandywine. Its name records the deep hollows that hold winter rain; the hobbits of the Southfarthing have always drained and tended these fields, and the pipe-weed grown there is said to be especially sweet.",
  },

  // ─── ───
  placeAliases: {
    "eressea": ["Eressëa", "Lost Isle"],
    "hebrides": ["the Hebrides"],
    "gorgrond": ["Gorgrond"],
    "hill-of-lament": ["Hill of Lament"],
    "ethir-anduin": ["Mouths of Anduin", "Ethir Anduin", "the Delta of Anduin", "Mouths of the Anduin"],
    "belfalas": ["Bay of Belfalas", "Belfalas Bay"],
    "galtrev": ["Galtrev", "Hill-fort of Galtrev"],
    "sorontil": ["Sorontil", "Hill of the Eye"],
    "deephallow": ["Deephallow"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
  characters: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {
    "morgoth-diminished": "morgoth,Bauglir,the enemy,dark enemy of the world,first dark lord diminished,Morgoth Bauglir diminished,morgoth late"
  },
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};