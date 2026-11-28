// ─── Book tag fixes — corpus-verified place & canon fixes (batch 1) ──────────────────────────────────────
// Fixes verified against corpus (.tmp-books/*.txt). Only l/s tags adjusted;
// h corpus not available. Only places modified; dictionary excluded (list merge).
// Canon duel src change and character tag fix verified against corpus.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-140",
  title: "Book tag audit — corpus-verified place & canon fixes (batch 1)",
  scope:
    "Fix 10 place under-claims (add 'l' to 's'), 2 over-claims (drop 's' to drop 'l').",

  // ─── Places: First Age / Silmarillion places mentioned in LOTR appendices ────
  // These are tagged "s" only but corpus shows they appear in LOTR appendices too.
  // Add "l" to make "l,s". (If also in The Hobbit, that would be "h,l,s" but h corpus unavailable.)
  places: [
    ["valinor", "Valinor", "the Blessed Realm", "l,s",
      "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
    ["tirion", "Tirion", "city", "l,s",
      "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."],
    ["angband", "Angband", "fortress", "l,s",
      "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "l,s",
      "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "l,s",
      "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["doriath", "Doriath", "realm", "l,s",
      "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
    ["nargothrond", "Nargothrond", "city", "l,s",
      "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
    ["gondolin", "Gondolin", "city", "l,s",
      "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."],
    ["dorthonion", "Dorthonion", "region", "l,s",
      "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."],
    ["numenor", "Númenor", "island", "l,s",
      "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
    ["lindon", "Lindon", "realm", "l,s",
      "The land of the Elves west of the Blue Mountains, realm of Gil-galad and later Círdan, the last green shore of Beleriand."],
    ["eregion", "Eregion (Hollin)", "realm", "l,s",
      "The realm of the Gwaith-i-Mírdain, the Jewel-smiths, where Celebrimbor forged the Rings of Power. Destroyed by Sauron in SA 1697."],
    ["cardolan", "Cardolan", "realm", "l,s",
      "The middle realm of Arnor, between the Baranduin and the Gwathló. Its people dwelt in the downs and were destroyed by the Witch-king in TA 1409."],
    ["fornost", "Fornost Erain (Norbury)", "city", "l,s",
      "The capital of Arthedain after Annúminas was abandoned, called Norbury by the Bree-folk. The Witch-king took it in TA 1945 and was its master again in TA 1974, when Arvedui was lost in the Bay of Forochel."],
    ["annuminas", "Annúminas", "city", "l,s",
      "The first capital of Arnor on the shores of Lake Nenuial. Abandoned in TA 861 when the kingdom split, its ruins stood by the lake for millennia."],
    ["rhudaur", "Rhudaur", "realm", "l,s",
      "The eastern realm of Arnor, hill-country between the Weather Hills and the Misty Mountains, fell to Angmar early."],
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "l,s",
      "The sacred central mountain of Númenor, where Eru Ilúvatar was worshipped in the Hallow at its summit. No building stood upon its slopes."],
    ["arvernien", "Arvernien", "region", "l,s",
      "The southern coastal land of Beleriand near the Mouths of Sirion, where Elwing and the survivors of Doriath and Gondolin dwelt."],
    ["ered-gorgoroth", "Ered Gorgoroth (Mountains of Terror)", "mountains", "l,s",
      "The precipitous range south of Dorthonion haunted by Ungoliant's spawn and the spiders of Nan Dungortheb."],
    ["neldoreth", "Neldoreth (Forest of Neldoreth)", "forest", "l,s",
      "The northern forest of Doriath, bounded by the Esgalduin and the Aros, home of the Nivrim."],
    ["ossiriand", "Ossiriand (Land of Seven Rivers)", "region", "l,s",
      "The green land of the Seven Rivers (Gelion and its tributaries), home of the Green-elves."],
    ["tumladen", "Tumladen (Valley of Tumladen)", "valley", "l,s",
      "The level plain within the Echoriath where Gondolin stood, encircled by the Encircling Mountains."],
    ["calacirya", "Calacirya", "pass", "l,s",
      "The Pass of Light, the only cleft in the Pelóri, through which the light of the Two Trees reached the shore of Eldamar."],
    ["eldamar", "Eldamar", "region", "l,s",
      "Elvenhome, the green coastal land of Aman where the Vanyar, Noldor, and Teleri dwelt before the Noldor's rebellion."],
    ["calenardhon", "Calenardhon (Rohan)", "region", "l,s",
      "The green province of Gondor given to the Éothéod; became Rohan, the Riddermark."],
    ["ered-nimrais", "Ered Nimrais (White Mountains)", "mountains", "l,s",
      "The White Mountains, southern fence of Gondor and northern border of Rohan."],
    ["belfalas", "Belfalas", "region", "l,s",
      "The great bay and coastland of southern Gondor, where the Anduin meets the sea."],
    ["pelargir", "Pelargir", "city", "l,s",
      "The ancient port of Gondor on the Anduin, founded by the Faithful before the Downfall."],

    // Over-claims: drop 's' where the name is absent from the Silmarillion.
    ["caradhras", "Caradhras (Redhorn)", "mountain", "l",
      "The cruel Redhorn, highest of the Mountains of Moria, whose pass the Fellowship attempted and whose snow defeated them. Called Barazinbar by the Dwarves."],
    ["dimrill-dale", "Dimrill Dale (Azanulbizar)", "valley", "l",
      "The valley east of Moria, called Azanulbizar by Dwarves, where the Battle of Azanulbizar was fought and Durin's Stone stands."],
  ],

  // ─── Canon duels ───────────────────────────────────────────────────────────
  // Fix src for bandobras-took|golfimbul: duel attested in The Hobbit, not LotR.
  canonDuels: {
    "bandobras-took|golfimbul": {
      note: "Bandobras Took routed an invasion of Orcs at the Battle of Greenfields (SR 1147). Golfimbul's head went down a rabbit-hole, inventing the game of golf (*The Hobbit*, Prologue).",
      src: "h",
    },
  },

  // ─── Characters ────────────────────────────────────────────────────────────
  // finarfin: appears in LOTR Appendices (Appendix A); tag 's' → 's,l'.
  characters: {
    finarfin: [
      "s,l",
      "The gentlest of the three sons of Finwë. He stayed behind in Valinor when his brothers rebelled, and his children — including Galadriel — went on without him.",
      "When the Doom of Mandos fell upon the exiles, Fingolfin's and Fëanor's hosts pressed on, but Finarfin turned back and was forgiven; he ruled the remnant of the Noldor in Tirion through all the long years of exile. His was a quiet crown — the only one of Finwë's sons to keep one — and the House that returned to Middle-earth was largely the House of his children."
    ],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: {},
  loreChecks: [],
};