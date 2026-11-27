// Maintenance pack: book-attribution corrections (batch 23)
// Fixes clear over-claims and under-claims found by corpus sweep against
// .tmp-books/*.txt (LotR + Silmarillion; The Hobbit not in corpus).
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus:
// Place under-claims (add missing 's'):
//   Mordor:             Silmarillion names Mordor (Akallabêth) — add s → l,s
//   Anduin:             Silmarillion names Anduin the Great — add s → h,l,s
//   Gorgoroth:          Silmarillion names valley of Gorgoroth — add s → l,s
//   Isengard:           Silmarillion names Angrenost/Isengard (Of the Rings of Power) — add s → h,l,s
// Character under-claims (add missing 'l'):
//   Thorondor:          LotR appendices name Thorondor — add l → l,s
//   Húrin:              LotR appendices name Húrin (House of Húrin) — add l → l,s
// Character over-claims (remove incorrect 'l'):
//   Beleg:              LotR mentions 'Beleg' only as a king of Arthedain, not Beleg Strongbow — remove l → s
// NOTE: Dictionary over-claims (Tengwar, Quenya, Red Book) cannot be fixed via pack
// (dictionary is a list, not keyed; seed rejects duplicates). They require base file edits.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-106",
  title: "Book-attribution corrections: batch 23",
  scope: "Fix 7 book tags: 4 place under-claims (Mordor, Anduin, Gorgoroth, Isengard), 2 character under-claims (Thorondor, Húrin), 1 character over-claim (Beleg). Every row copied in full from the pack that owns it; only the books tag changed. Dictionary fixes (Tengwar, Quenya, Red Book) require base file edits since dictionary is a list merge.",

  // Places: keyed by slug; later packs override. Copy full [slug, name, type, books, description].
  places: [
    // Mordor: Silmarillion names Mordor (Akallabêth) — add s
    ["mordor", "Mordor", "realm", "l,s", "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],

    // Anduin: Silmarillion names Anduin the Great — add s
    ["anduin", "The Anduin", "river", "h,l,s", "The Great River — the whole story sails down it for weeks: the Argonath, the Falls of Rauros, the choices at Amon Hen. Gollum follows its banks, and the Breaking of the Fellowship happens on it."],

    // Gorgoroth: Silmarillion names valley of Gorgoroth — add s
    ["gorgoroth", "Gorgoroth", "plain", "l,s", "The dreadful plain lying beneath the Mountains of Shadow and north of Mount Doom. Before Frodo and Sam climbed into the Ephel Dúath, they saw beyond the Morgai 'the dreadful plain of Gorgoroth'—a land of fume and shadow, smoke rising from furnaces and volcanic vents, the ground blackened with ash. From their vantage on the Mountain's slope Sam looked back and saw it 'wrapped in fume and shadow,' dim below him, dotted with tiny fires. The valley was filled with the reeks of Mordor, and the sky above it held a canopy of cloud that blotted out the sun. This was the heart of Sauron's realm, where his armies mustered and his forges burned. The name Gorgoroth recalls the ancient 'Mountains of Terror'—the Ered Gorgoroth of Beleriand where Ungoliant once dwelt—and perhaps the dread of that older evil clung to the later plain as well."],

    // Isengard: Silmarillion names Angrenost/Isengard (Of the Rings of Power) — add s
    ["isengard", "Isengard", "fortress", "h,l,s", "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."],
  ],

  // Characters: keyed by slug; later packs override. Copy full [books, guide_desc, guide_deep].
  characters: {
    // Thorondor: LotR appendices name Thorondor — add l
    "thorondor": ["l,s",
      "The ancient king of eagles of the First Age, so vast he nested on the peaks above Gondolin. He scarred Morgoth's own face and carried Fingolfin's body down from the gates of Angband.",
      "Three times he served the great: the rescue of Maedhros from Thangorodrim, the bearing of Fingolfin's body from Angband's gates — Morgoth's face he scarred as he passed — and the carrying of Beren and Lúthien out of Angband itself when its halls were roused. When Gondolin fell, his eagles sheltered the flight of its survivors. He passed out of the tales at the First Age's end; his house diminished after, and by the Third Age his like were smaller — but the blood ran on in Gwaihir's line."],

    // Húrin: LotR appendices name Húrin (House of Húrin) — add l
    "hurin": ["l,s",
      "The mightiest warrior of mortal Men, called the Steadfast. At the Nirnaeth he cried 'Aurë entuluva!' seventy times as he hewed orcs, until taken alive. He defied Morgoth to his face and was set in a stone chair on Thangorodrim for twenty-eight years, forced to watch his children's ruin. Released, he brought the Nauglamír to Thingol, slew Mîm at Nargothrond's doors, and cast himself into the western sea.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."],

    // Beleg: LotR mentions 'Beleg' only as a king of Arthedain, not Beleg Strongbow — remove l
    "beleg": ["s",
      "The greatest archer of his age and Túrin's dearest friend — called Strongbow. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. They laid Beleg in a shallow grave beside Amon Rûdh, and placed beside him Belthronding, his great bow of black yew-wood; but Gwindor took the dread sword Anglachel. Túrin never wholly recovered, and neither did the blade, which lamented ever after."],
  },

  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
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