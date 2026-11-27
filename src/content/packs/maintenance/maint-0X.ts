// Maintenance pack: book-attribution corrections (batch 19)
// Fixes clear over-claims and under-claims found by corpus sweep against
// .tmp-books/*.txt (LotR + Silmarillion; The Hobbit not in corpus).
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus:
//   lothlorien:         Silmarillion "Of the Rings of Power" names Lothlórien — add s → h,l,s
//   minas-tirith:       Silmarillion names First Age Minas Tirith on Tol Sirion — add s → l,s
//   black-gate:         Silmarillion names "Black Gates of Mordor" — add s → l,s
//   harad:              Silmarillion names Haradrim — add s → l,s
//   rhun:               Silmarillion does NOT name Rhûn — remove s → l
//   forodwaith:         Silmarillion does NOT name Forodwaith — remove s → l
//   ungoliant-hungry:   LotR mentions Ungoliant (Shelob's mother) — add l → l,s
//   ungoliant-unlight:  LotR mentions Ungoliant — add l → l,s
//   ancagalon:          LotR mentions Ancalagon (Gandalf at Council of Elrond) — add l → l,s
//   gwaihir:            Silmarillion does NOT name Gwaihir — remove s → l
//   landroval:          Silmarillion does NOT name Landroval — remove s → l
//   bolg:               LotR appendices name Bolg — add l → h,l

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batch 19",
  scope: "Fix book tags for 6 places and 6 characters verified against corpus (.tmp-books/*.txt). Places: lothlorien, minas-tirith, black-gate, harad (add s); rhun, forodwaith (remove s). Characters: ungoliant-hungry, ungoliant-unlight, ancagalon (add l); gwaihir, landroval (remove s); bolg (add l). Every row copied in full from the pack that owns it; only the books tag changed.",

  // Places: keyed by slug; later packs override. Copy full [slug, name, type, books, description].
  places: [
    // lothlorien: Silmarillion "Of the Rings of Power and the Third Age" names Lothlórien
    // ("in Lothlórien, the hidden land between Celebrant and Anduin") — tag h,l → h,l,s
    ["lothlorien", "Lothlórien", "realm", "h,l,s", "The golden wood of Galadriel and Celeborn, where time runs slow and the trees hold memory like light. The Fellowship rests here between Moria and the river, and leaves changed."],

    // minas-tirith: Silmarillion names First Age Minas Tirith on Tol Sirion (Finrod's watchtower)
    // tag l → l,s
    ["minas-tirith", "Minas Tirith", "city", "l,s", "The White City — seven circles carved into a mountain-wall, the Tower of Guard, with the Hall of the Kings and a dead tree in its courtyard. The siege it survives is the centre of The Return of the King."],

    // black-gate: Silmarillion names "Black Gates of Mordor" (War of the Ring summary)
    // tag l → l,s
    ["black-gate", "The Black Gate (Morannon)", "landmark", "l,s", "Mordor's iron front door, two towers flanking an unbreachable wall. Aragorn brings seven thousand men here to die as a distraction — and then the sky opens."],

    // harad: Silmarillion names Haradrim ("Herumor and Fuinur, who rose to power among the Haradrim")
    // tag l → l,s
    ["harad", "Harad", "region", "l,s", "The sun-scorched south — the Haradrim with their mûmakil and serpent banners, who march in Sauron's wars and fall like everyone else. Gondor's old rival."],

    // rhun: Silmarillion does NOT name Rhûn — remove s
    // tag l,s → l
    ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],

    // forodwaith: Silmarillion does NOT name Forodwaith — remove s
    // tag l,s → l
    ["forodwaith", "Forodwaith", "region", "l", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],
  ],

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ungoliant-hungry: LotR mentions Ungoliant (Shelob's mother) in "Shelob's Lair"
    // tag s → l,s
    "ungoliant-hungry": ["l,s",
      "Ungoliant at her terrible peak, bloated with the stolen light of the Two Trees. Having devoured Laurelin and Telperion, she was a mountain of living shadow and hunger that even Morgoth feared.",
      "At Lammoth she overpowered Morgoth (diminished) and wrapped him in her webs; only the Balrogs' flames drove her off. She fled to the south, bred the monstrous spiders of Nan Dungortheb, and the tales say she ended by devouring herself in her own insatiable hunger."],

    // ungoliant-unlight: LotR mentions Ungoliant — add l
    // tag s → l,s
    "ungoliant-unlight": ["l,s",
      "Ungoliant in her shadow-weaver form, the mother of all spiders who spins webs of Unlight that drink light and hope alike. A creature of pure void and hunger.",
      "Before allying with Morgoth, she dwelt in the dark places of Arda, spinning her webs. She aided him in the darkening of Valinor, then turned on him when he withheld the Silmarils. Her Unlight is a thing that unravels light itself, but even it could not withstand the Balrogs' fire."],

    // ancagalon: LotR mentions Ancalagon (Gandalf at Council of Elrond: "not even Ancalagon the Black")
    // tag s → l,s
    "ancalagon": ["l,s",
      "The mightiest dragon ever bred, thrown against the gods at the end of the First Age — so vast that when Eärendil cast him down, his fall broke three mountains.",
      "He led the winged dragons' final storm against the host of Valinor, and the sky itself darkened; but Eärendil came down out of the dawn with the Silmaril's light about him, and slew him in the air. Thangorodrim broke beneath his fall, and Angband's host broke with it. No dragon half his size was ever made again."],

    // gwaihir: Silmarillion does NOT name Gwaihir (only Thorondor) — remove s
    // tag l,s → l
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing — the wizard once mended him of a wound — and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving — and the eagles came. So the tale of the Ring ends, lifted on wings."],

    // landroval: Silmarillion does NOT name Landroval — remove s
    // tag l,s → l
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazgûl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."],

    // bolg: LotR appendices name Bolg (son of Azog) — add l
    // tag h → h,l
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."],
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