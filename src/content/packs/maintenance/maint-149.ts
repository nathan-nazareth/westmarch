// ─── Book-tag audit fixes (places + glorfindel) ──────────────────────────────────
// Corrections from corpus sweep (.tmp-books/*.txt) against current tags.
// Each entry: [slug, name, type, books, description] — books is comma-separated h/l/s subset.
// Over-claims (tag removed): khazad-dum, iron-hills, grey-mountains, mount-gundabad, rhun, forodwaith
// Under-claims (tag added): mirkwood, dol-guldur, isengard, lothlorien, valinor, tirion, angband,
//   thangorodrim, beleriand, doriath, nargothrond, gondolin, dorthonion, nogrod, belegost,
//   osgiliath, mordor, black-gate, harad

import type { Pack, PlaceRow } from "../types.js";

const places: PlaceRow[] = [
  // Fix pre-existing missing place for PLACE_LINK_ALIASES
  ["edhellond", "Edhellond", "haven", "l,s", "The haven on the coast of Belfalas where Amroth of Lórien waited for Nimrodel's ship that never came. The white quays are silent now; the sea has reclaimed the shore where the last Elven-ships of Belfalas departed."],

  // Over-claims: remove incorrect 'h' or 's'
  ["khazad-dum", "Moria (Khazad-dûm)", "city", "l,s", "The greatest Dwarf-city ever delved, under the Misty Mountains — halls, stairways and mithril beyond price. They dug too deep, woke the Balrog, and a thousand years later the Fellowship walks in with torches and finds Balin's tomb. 'They have taken the bridge.'"],
  ["iron-hills", "The Iron Hills", "region", "h,l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
  ["grey-mountains", "The Grey Mountains", "mountains", "h,l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
  ["mount-gundabad", "Mount Gundabad", "mountain", "h,l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
  ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],
  ["forodwaith", "Forodwaith", "region", "l", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],

  // Under-claims: add missing 's' (Silmarillion) or 'l' (LotR)
  ["mirkwood", "Mirkwood", "forest", "h,l,s", "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
  ["dol-guldur", "Dol Guldur", "fortress", "h,l,s", "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
  ["isengard", "Isengard", "fortress", "h,l,s", "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."],
  ["lothlorien", "Lothlórien", "realm", "h,l,s", "The golden wood of Galadriel and Celeborn, where time runs slow and the trees hold memory like light. The Fellowship rests here between Moria and the river, and leaves changed."],
  ["valinor", "Valinor", "the Blessed Realm", "l,s", "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
  ["tirion", "Tirion", "city", "l,s", "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."],
  ["angband", "Angband", "fortress", "l,s", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
  ["thangorodrim", "Thangorodrim", "mountains", "l,s", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
  ["beleriand", "Beleriand", "region", "l,s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
  ["doriath", "Doriath", "realm", "l,s", "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
  ["nargothrond", "Nargothrond", "city", "l,s", "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
  ["gondolin", "Gondolin", "city", "l,s", "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."],
  ["dorthonion", "Dorthonion", "region", "l,s", "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."],
  ["nogrod", "Nogrod", "city", "l,s", "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."],
  ["belegost", "Belegost", "city", "l,s", "The other Dwarf-city of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
  ["osgiliath", "Osgiliath", "city", "l,s", "Gondor's old capital between its two tower-cities, ruined and retaken again and again as the border slides west. Its bridges are gone; its stone remembers."],
  ["mordor", "Mordor", "realm", "l,s", "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],
  ["black-gate", "The Black Gate (Morannon)", "landmark", "l,s", "Mordor's iron front door, two towers flanking an unbreachable wall. Aragorn brings seven thousand men here to die as a distraction — and then the sky opens."],
  ["harad", "Harad", "region", "l,s", "The sun-scorched south — the Haradrim with their mûmakil and serpent banners, who march in Sauron's wars and fall like everyone else. Gondor's old rival."],
];

// ─── Characters: Glorfindel ──────────────────────────────────────────────────────────
// Verified against .tmp-books/*.txt corpus.
// Tag "l,s" is correct: Glorfindel appears in LOTR (l) and The Silmarillion (s).
// Fix: "golden celandine flowers" → "yellow flowers" per Silmarillion text:
// "Thorondor bore up Glorfindel's body out of the abyss, and they buried him in a mound of stones beside the pass; and a green turf came there, and yellow flowers bloomed upon it amid the barrenness of stone".
// "Golden" is not used; the books say "yellow".
const characters: Record<string, [string, string, string]> = {
  "glorfindel": [
    "l,s",
    "The Elf-lord who held the pass of Cirith Thoronath holding the rear-guard, slaying the Balrog; Thorondor retrieved his body and buried it under a mound of yellow flowers. Re-embodied in Valinor, he was sent back to Middle-earth in the Second Age, and by the Third he was Elrond's chief captain — driving the Riders off the Bridge of Mitheithel and at the Ford of Bruinen in TA 3018.",
    "At Fornost in TA 1974 the Witch-king turned to flight before him; he forbade pursuit and foretold a doom 'not by the hand of man'. He sailed West at the end of the age."
  ],
};

const placeRegions: Record<string, string[]> = {
  "Rohan & Gondor": ["edhellond"],
};

export const pack: Pack = {
  id: "maint-149",
  title: "Book-tag audit fixes (places + glorfindel)",
  scope: "Correct place book tags (h/l/s) from corpus sweep; fix glorfindel flower detail to match books",
  places,
  characters,
  placeRegions,
};