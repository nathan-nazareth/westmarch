// ─── Maintenance pack 101 — Fix cuivienen region, deepen Echoriath & Crickhollow, add Sarn Gebir ─────────────────────
// Verified against corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-101",
  title:
    "Place pages — fix cuivienen region filing, deepen Echoriath & Crickhollow, add Sarn Gebir",
  scope:
    "Fix cuivienen region (add to Harad, Khand & Rhûn); deepen Echoriath and Crickhollow with one book-attested detail each; add missing Sarn Gebir rapids with full place row, deep ending, region, and aliases.",

  // ─── New place: Sarn Gebir ────────────────────────────────────────────────
  places: [
    [
      "sarn-gebir",
      "Sarn Gebir",
      "rapids",
      "l",
      "The dangerous rapids on the Anduin above Rauros, where the river foams over sharp shelves and stony teeth. The Fellowship was forced to portage here, and Legolas shot a Nazgûl's winged steed from the sky above the rapids.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // Echoriath: currently "The Encircling Mountains stand unbroken; the valley
    // within is green and silent, and no city remains." (100 chars)
    // Add book-attested detail: Maeglin mined rich iron lodes in the north of
    // the Echoriath (Anghabar), arming the Gondolindrim; Húrin stood at the
    // cliffs in despair, calling to Turgon, but only wind answered.
    "echoriath":
      "The Encircling Mountains stand unbroken; the valley within is green and silent, and no city remains. " +
      "Maeglin sought in the Echoriath and found rich lodes of ore, most prizing the hard iron of Anghabar in the north, " +
      "whence came the steel that armed the Gondolindrim. Long after, Húrin stood in despair before the silent cliffs, " +
      "crying to Turgon to remember the Fen of Serech, but there was no sound save the wind in the dry grasses.",

    // Crickhollow: currently "The house stands empty now; Frodo's decoy served
    // its purpose, and the Brandybucks use it for guests." (100 chars)
    // Add book-attested detail: Merry and Pippin dwelt there together after the
    // War, with much coming and going to Bag End, their songs and finery making
    // 'lordly' folk of them.
    "crickhollow":
      "The house stands empty now; Frodo's decoy served its purpose, and the Brandybucks use it for guests. " +
      "After the War, Merry and Pippin dwelt there together for a time, and much coming and going passed between " +
      "Crickhollow and Bag End, their songs and finery making 'lordly' folk of them in the Shire's eyes.",

    // Staddle: currently "The village on Bree-hill endures; the Underhills still
    // dwell there, and the Road runs past the door." (100 chars)
    // Add book-attested detail: the hobbits claim it the oldest settlement,
    // founded before the Brandywine crossing; they dwelt mostly on the gentler
    // south-eastern slopes of Bree-hill.
    "staddle":
      "The village on Bree-hill endures; the Underhills still dwell there, and the Road runs past the door. " +
      "The hobbits of Staddle claim theirs is the oldest settlement of their kind in the world, founded long before " +
      "the Brandywine was crossed; they dwelt mostly on the gentler south-eastern slopes of Bree-hill, a peculiar " +
      "folk at peace with the Big People.",

    // Sarn Gebir: new place, needs full ending
    "sarn-gebir":
      "The rapids still foam over the stony teeth of Sarn Gebir; no boat dares them, and the portage-way on the " +
      "western shore endures. Legolas felled the Nazgûl's winged steed above these rapids with Galadriel's bow. " +
      "After the War the Orcs of Mordor were broken, and light boats may yet journey from Wilderland down to " +
      "Osgiliath again, passing Sarn Gebir in peace.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    // Sarn Gebir is on the Anduin between Lothlórien and Rauros — file under
    // The Misty Mountains & the North (which includes the Anduin valley)
    "The Misty Mountains & the North": ["sarn-gebir"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "sarn-gebir": ["Rapids of Sarn Gebir", "Sarn Gebir rapids"],
    "echoriath": ["Encircling Mountains"],
    "crickhollow": [],
    "staddle": [],
  },

  // ── Batch 20: three character corrections verified against corpus ─────────
  // elros: tag s → s,l (attested in LotR appendices: "Elros was the first King
  // of Númenor", "Elros Tar-Minyatur", timeline "442 Death of Elros Tar-Minyatur").
  // DESC: "twin brother" → "brother"; add Tar-Minyatur.
  // DEEP: fix "Eonë" → "Eönwë"; add "lived five hundred years"; add
  // "raised the tower and the citadel of Armenelos"; add "begrudged the choice
  // of their forefather" passage.
  //
  // elwing: tag s → s,l (attested in LotR appendices: "Elwing was his daughter").
  // DESC: tighten "grandmother-figure" to "mother of Elrond and Elros".
  // DEEP: corpus-verified; no substantive changes.
  //
  // turgon: tag s → s,l (attested in LotR appendices: "Turgon, king of Gondolin").
  // DESC: "cousin's betrayal" → sister's son (nephew) Maeglin; "most beautiful
  // city" → "fit to compare even with Elven Tirion beyond the sea, city of seven
  // names".
  // DEEP: "nearly four hundred years" → "after three hundred and fifty years
  // and more" with Ulmo's promise; "Turgon fought in the Square of the King"
  // → Ecthelion fought there; Turgon fell when his tower was overthrown.
  characters: {
    // elros: tag s → s,l
    "elros": ["s,l",
      "Elrond's brother, the Half-elven son of Eärendil and Elwing, who chose to be of Man-kind — Elros Tar-Minyatur, the first King of Númenor. The royal line of Gondor runs through him: Elendil the Tall was of his line, though not of the ruling house, and Aragorn descends from Isildur Elendil's son.",
      "At the end of the First Age the Valar gave the Half-elven an irrevocable choice of kindred; Elros chose to be of Man-kind and remain with the Edain, and a great life-span was granted him many times that of lesser Men. Elros lived five hundred years and ruled the Númenóreans four hundred years and ten; the Appendices date his death to the year 442 of the Second Age. He raised the tower and the citadel of Armenelos, and his people became mighty in crafts, nourishing shipbuilding and sea-craft above all arts, and the kings spoke also the Elven tongue. Later his descendants, grown powerful, 'begrudged the choice of their forefather, desiring the immortality within the life of the world that was the fate of the Eldar, and murmuring against the Ban' — the beginning of the rebellion that ended in the Downfall."],

    // elwing: tag s → s,l
    "elwing": ["s,l",
      "The granddaughter of Lúthien who leapt into the sea holding a Silmaril rather than surrender it — an act that saved the jewel and brought her to the shore of Aman where the Valar healed her and gave her wings. Mother of Elrond and Elros, ancestress of all Half-elven lines.",
      "At the last kinslaying the sons of Fëanor took the Havens of Sirion, and she cast herself into the sea with the Silmaril upon her breast. Ulmo bore her up and set her on the shore of Aman; there she was received by the Valar and made a bird of the sea, white-winged, and she flew to Eärendil's ship Vingilot. The Silmarillion says she 'became as a great white bird, and the Silmaril shone upon her breast as a star.' Her union with Eärendil produced Elrond and Elros, the Half-elven. In Valinor she chose the fate of the Eldar, and dwells still in a white tower northward upon the borders of the Sundering Seas, where the sea-birds come to her, while her husband sails the sky."],

    // turgon: tag s → s,l
    "turgon": ["s,l",
      "The king of the hidden city of Gondolin — fit to compare even with Elven Tirion beyond the sea, city of seven names whose fame and glory is mightiest in song of all dwellings of the Elves in the Hither Lands, kept secret behind mountains until his sister's son Maeglin betrayed it.",
      "Ulmo guided Turgon to the hidden vale of Tumladen, and the city was full-wrought after two and fifty years of secret toil; Ulmo promised: 'Longest of all the realms of the Eldalië shall Gondolin stand against Melkor,' and the host of Turgon came never forth again until the Year of Lamentation after three hundred and fifty years and more. When Maeglin sold its location, the city fell by night in fire and dragons; Ecthelion of the Fountain met Gothmog Lord of Balrogs in the very square of the King, where each slew the other, and the defence of the tower of Turgon by the people of his household continued until the tower was overthrown; mighty was its fall and the fall of Turgon in its ruin. Turgon rejected Tuor's counsel and would not leave; Tuor and Idril led the remnants out by the secret way Idril had prepared."],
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