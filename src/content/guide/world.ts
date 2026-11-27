// ─── Guide: relations, groups, places, articles ─────────────────────────────

// [viewer, other, relation, note?] — read as "other is viewer's {relation}".
// Reverse relations are derived automatically (father ↔ child, slayer ↔ slain-by…).
import { PACK_RELATIONS, PACK_GROUPS, PACK_PLACES, PACK_PLACE_REGIONS, PACK_PLACE_ALIASES, PACK_ARTICLES } from "../packs/index.js";
import FREE_FAIR from "./free-fair.js";

const BASE_RELATIONS: [string, string, string, string?][] = [
  // House of Finwë
  ["feanor", "finwe", "father"],
  ["fingolfin", "finwe", "father"],
  ["finarfin", "finwe", "father"],
  ["maedhros", "feanor", "father"], ["maglor", "feanor", "father"], ["celegorm", "feanor", "father"],
  ["caranthir", "feanor", "father"], ["curufin", "feanor", "father"], ["amrod", "feanor", "father"], ["amras", "feanor", "father"],
  ["fingon", "fingolfin", "father"], ["turgon", "fingolfin", "father"], ["aredhel", "fingolfin", "father"],
  ["finrod-felagund", "finarfin", "father"], ["aegnor", "finarfin", "father"], ["angrod", "finarfin", "father"],
  ["orodreth", "finarfin", "father"], ["galadriel", "finarfin", "father"],
  ["idril", "turgon", "father"],
  ["maeglin", "eol", "father"], ["maeglin", "aredhel", "mother"],
  ["celebrimbor", "curufin", "father"],
  ["gil-galad", "fingon", "father"],
  ["elrond", "earendil", "father"], ["elros", "earendil", "father"],
  ["elrond", "elwing", "mother"], ["elros", "elwing", "mother"],
  ["elwing", "dior-eluchil", "father"],
  ["dior-eluchil", "beren", "father"], ["dior-eluchil", "luthien", "mother"],
  ["luthien", "thingol", "father"], ["luthien", "melian", "mother"],
  ["beren", "barahir", "father"],
  ["finduilas", "orodreth", "father"],
  ["thranduil", "oropher", "father"], ["legolas", "thranduil", "father"],
  ["amroth", "amdir", "father"],
  ["arwen", "elrond", "father"], ["elladan", "elrond", "father"], ["elrohir", "elrond", "father"],
  ["olwe", "thingol", "sibling", "Thingol's brother, king of Alqualondë"],
  ["galadriel", "celeborn", "spouse"],
  ["arwen", "aragorn", "spouse"],
  ["idril", "tuor", "spouse"],
  ["luthien", "beren", "spouse"],
  ["earendil", "elwing", "spouse"],
  ["melian", "thingol", "spouse"],
  ["galadriel", "melian", "mentor", "studied in Doriath under her Girdle"],
  ["maeglin", "turgon", "kin", "his sister's son — trusted, then betrayed him"],

  // Houses of Men (First Age)
  ["hurin", "galdor-the-tall", "father"], ["huor", "galdor-the-tall", "father"],
  ["galdor-the-tall", "hador-lorindol", "father"],
  ["hador-lorindol", "marach", "ancestor"],
  ["turin", "hurin", "father"], ["nienor", "hurin", "father"],
  ["turin", "morwen", "mother"], ["nienor", "morwen", "mother"],
  ["hurin", "morwen", "spouse"],
  ["tuor", "huor", "father"],
  ["barahir", "beor", "ancestor"],
  ["brandir", "haleth", "kin", "of the House of Haleth"],
  ["ulfang-the-black", "uldor-the-accursed", "father"],

  // Númenor & Gondor
  ["isildur", "elendil", "father"], ["anarion", "elendil", "father"],
  ["aragorn", "isildur", "ancestor", "heir of the line, many generations on"],
  ["boromir", "denethor-ii", "father"], ["faramir", "denethor-ii", "father"],
  ["eowyn", "faramir", "spouse"],
  ["faramir", "imrahil", "uncle", "his mother's brother"],
  ["beregond", "bergil", "father"],
  ["brand", "bard-the-bowman", "ancestor"],
  ["bard-the-bowman", "girion", "ancestor"],
  ["theodred", "theoden", "father"],
  ["eomer", "theoden", "uncle", "his sister's children"],
  ["eowyn", "theoden", "uncle"],
  ["helm-hammerhand", "eorl", "ancestor"],
  ["wulf", "helm-hammerhand", "enemy", "took Edoras in the Long Winter"],

  // Dwarves of Durin's line
  ["thorin-oakenshield", "thrain-ii", "father"], ["thrain-ii", "thror", "father"],
  ["fili", "thorin-oakenshield", "uncle", "sons of his sister Dís"],
  ["kili", "thorin-oakenshield", "uncle"],
  ["dain-ironfoot", "nain", "father"], ["nain", "gror", "father"],
  ["gror", "thror", "sibling"],
  ["dain-ironfoot", "thorin-oakenshield", "cousin", "came from the Iron Hills to his aid and was also his rightful heir"],
  ["dwalin", "balin", "sibling"],
  ["gloin", "oin", "sibling"],
  ["gimli", "gloin", "father"],
  ["nori", "dori", "sibling"], ["ori", "dori", "sibling"],
  ["bombur", "bofur", "sibling"], ["bifur", "bofur", "cousin"],
  ["azog", "bolg", "father"],
  ["thorin-oakenshield", "thranduil", "enemy", "imprisoned his whole company in Mirkwood"],

  // Hobbits
  ["frodo-baggins", "bilbo-baggins", "kin", "cousin and adopted heir"],
  ["peregrin-took", "meriadoc-brandybuck", "cousin", "first cousins both descended from the Old Took"],
  ["samwise-gamgee", "hamfast-gamgee", "father"],
  ["samwise-gamgee", "rosie-cotton", "spouse"],
  ["gollum", "deagol", "kin"],
  ["gollum", "deagol", "slayer", "murdered him for the Ring on his birthday"],
  ["bilbo-baggins", "gerontius-took", "grandfather", "his mother Belladonna was the Old Took's daughter"],
  ["peregrin-took", "gerontius-took", "ancestor"],
  ["peregrin-took", "bandobras-took", "ancestor", "of the Took line"],
  ["lobelia-sackville-baggins", "bilbo-baggins", "kin", "coveted Bag End for decades"],
  ["fatty-bolger", "frodo-baggins", "companion", "held the decoy house at Crickhollow"],

  // Beornings, wild men & Easterlings
  ["grimbeorn", "beorn", "father"],
  ["ulfang-the-black", "bor-the-faithful", "enemy", "the Easterlings' oath and its betrayal"],
  ["haleth", "brandir", "kin"],

  // Servants & foes of the Enemy
  ["sauron", "melkor-prime", "servant", "greatest lieutenant of the first Dark Lord"],
  ["witch-king-of-angmar", "sauron", "servant", "greatest of the Nine"],
  ["nazgul", "sauron", "servant"],
  ["mouth-of-sauron", "sauron", "servant"],
  ["thuringwethil", "sauron", "servant", "his messenger at Tol-in-Gaurhoth"],
  ["saruman", "sauron", "servant", "in thrall by the War of the Ring"],
  ["grima", "saruman", "servant", "Wormtongue, his agent in Rohan"],
  ["grima", "theoden", "enemy", "whispered a great king into decline"],
  ["shagrat", "sauron", "servant"],
  ["gorbag", "sauron", "servant"],
  ["morgoth-diminished", "fingolfin", "enemy", "their duel at Angband's gate"],
  ["melkor-prime", "feanor", "enemy", "thief of the Silmarils"],
  ["hurin", "morgoth-diminished", "enemy", "defied him from the chair for twenty-eight years"],
  ["luthien", "morgoth-diminished", "enemy", "sang his whole court to sleep"],
  ["sauron", "luthien", "enemy", "yielded his isle to her and Huan"],
  ["sauron", "isildur", "enemy"],
  ["isildur", "sauron", "slayer", "cut the Ring from his hand"],
  ["sauron", "gil-galad", "slayer", "the king burned in his grasp"],
  ["sauron", "elendil", "slayer", "fell beneath him as he fell"],
  ["sauron", "celebrimbor", "slayer", "Sauron tortured Celebrimbor for the hiding of the Seven Rings, shot him with arrows, and set his body on a pole (Silmarillion)"],
  ["gandalf", "sauron", "enemy", "sent to Middle-earth to oppose him"],
  ["gandalf", "saruman", "enemy"],
  ["gandalf-the-grey", "durins-bane", "slayer", "broke the Bridge of Khazad-dûm and slew the Balrog on Zirakzigil"],
  ["gandalf", "gandalf-the-grey", "same being", "returned greater after the Bridge of Khazad-dûm"],
  ["gandalf-the-grey", "gandalf", "same being", "the Grey who became the White after the Bridge"],
  ["saruman", "theoden", "enemy"],
  ["glorfindel", "witch-king-of-angmar", "enemy", "the wraith fled from him at Fornost"],
  ["eowyn", "witch-king-of-angmar", "slayer", "as foretold — with Merry's aid"],
  ["meriadoc-brandybuck", "eowyn", "companion", "stood with her against the Witch-king"],
  ["gandalf", "durins-bane", "slayer", "fell on the Bridge, victorious"],
  ["durins-bane", "glorfindel", "slayer", "they fell together at Gondolin"],
  ["gothmog", "feanor", "slayer", "surrounded him with Balrogs at Dagor-nuin-Giliath"],
  ["gothmog", "fingon", "slayer", "at the Nirnaeth Arnoediad"],
  ["ecthelion", "gothmog", "slayer", "drove his helm-spike home as they fell into the fountain"],
  ["turin", "glaurung", "slayer", "the black sword in the ravine at Cabed-en-Aras"],
  ["azaghal", "glaurung", "enemy", "stabbed him unto death as he died"],
  ["huan", "carcharoth", "slayer", "fated duel — both died of it"],
  ["huan", "draugluin", "slayer"],
  ["carcharoth", "beren", "enemy", "bit off the hand holding the Silmaril"],
  ["huan", "beren", "companion"], ["huan", "luthien", "companion"],
  ["finrod-felagund", "beren", "ally", "the oath he swore to him, and kept"],
  ["maedhros", "fingon", "ally", "rescued from Thangorodrim"],
  ["beleg", "turin", "companion", "his dearest friend, slain by mischance"],
  ["androg", "turin", "companion", "of the Gaurwaith outlaws"],
  ["mim", "turin", "enemy", "sold his band to the orcs of Morgoth"],
  ["hurin", "mim", "slayer", "in the ruined halls of Nargothrond"],
  ["mim", "androg", "enemy", "cursed the bow that slew his son Khîm"],
  ["turin", "brandir", "slayer", "the doom of the Children of Húrin"],
  ["azog", "thror", "slayer", "beheaded him in Moria — the war began"],
  ["dain-ironfoot", "azog", "slayer", "at Azanulbizar, a stripling in the reckoning of the Dwarves"],
  ["azog", "thorin-oakenshield", "enemy"],
  ["beorn", "bolg", "slayer", "in bear-shape at the Five Armies"],
  ["bandobras-took", "golfimbul", "slayer", "the head went down a rabbit-hole"],
  ["smaug", "girion", "slayer", "the ruin of Dale"],
  ["bard-the-bowman", "smaug", "slayer", "the Black Arrow to the bare patch"],
  ["smaug", "thorin-oakenshield", "enemy", "took his Mountain and his gold"],
  ["shelob", "samwise-gamgee", "enemy", "stung and driven off by the Phial and Sting"],
  ["gollum", "shelob", "servant", "worshipped her as Her Ladyship"],

  // Wizards, eagles, horses
  ["frodo-baggins", "gandalf", "mentor"],
  ["aragorn", "gandalf", "mentor"],
  ["bilbo-baggins", "gandalf", "mentor"],
  ["gandalf", "cirdan", "ally", "Círdan gave him Narya, the Ring of fire"],
  ["gandalf", "gwaihir", "ally", "rescued from Orthanc and from Zirakzigil"],
  ["gandalf", "shadowfax", "companion", "Gandalf's mount; no man could handle him"],
  ["gandalf", "radagast", "kin", "fellow Istari"],
  ["bilbo-baggins", "beorn", "ally"],
  ["treebeard", "quickbeam", "kin"], ["treebeard", "skinbark", "kin"], ["treebeard", "leaflock", "kin"],
  ["aragorn", "elrond", "kin", "fostered in Rivendell from childhood"],
];

// Groups whose members all become companions of one another.
const BASE_GROUPS: { name: string; members: string[] }[] = [
  { name: "The Fellowship of the Ring", members: ["frodo-baggins", "samwise-gamgee", "meriadoc-brandybuck", "peregrin-took", "gandalf", "aragorn", "boromir", "legolas", "gimli"] },
  { name: "Thorin and Company", members: ["thorin-oakenshield", "fili", "kili", "balin", "dwalin", "oin", "gloin", "dori", "nori", "ori", "bifur", "bofur", "bombur", "bilbo-baggins", "gandalf"] },
];

// ─── Places ──
const BASE_PLACES: [string, string, string, string, string][] =
  // [slug, name, type, books, description]
  [
    ["valinor", "Valinor", "the Blessed Realm", "s", "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
    ["tirion", "Tirion", "city", "s", "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."],
    ["alqualonde", "Alqualondë", "city", "s", "The haven of the swan-ships, home of the Sea-Elves. Here the Kinslaying — Elves murdering Elves for their ships — began the Noldor's long curse."],
    ["formenos", "Formenos", "fortress", "s", "Fëanor's northern stronghold in Valinor, where he hoarded the Silmarils after his quarrel with the gods. Morgoth came, killed Finwë at its doors, and took them."],
    ["helcaraxe", "Helcaraxë", "region", "s", "The Grinding Ice — the deadly strait between Valinor and Middle-earth, which Fingolfin's people crossed on foot when the ships were gone. Many did not make it."],
    ["angband", "Angband", "fortress", "s", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "s", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["doriath", "Doriath", "realm", "s", "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
    ["menegroth", "Menegroth", "city", "s", "The Thousand Caves — Thingol's city inside the hills of Doriath, carved by Dwarves, lit with starlight crystals, and holding a Silmaril in its treasury at the end."],
    ["nargothrond", "Nargothrond", "city", "s", "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
    ["gondolin", "Gondolin", "city", "s", "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."],
    ["hithlum", "Hithlum", "region", "s", "The misty northern land where the House of Hador held the marches against Angband — Húrin's homeland, and after the great defeat, a prison-land for its conquered people."],
    ["dor-lomin", "Dor-lómin", "region", "s", "Húrin's own country within Hithlum, given to his House. After the Nirnaeth, Easterlings took it, and Morwen and Nienor lived there unbowed."],
    ["dorthonion", "Dorthonion", "region", "s", "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."],
    ["anfauglith", "Anfauglith", "plain", "s", "The Gasping Dust — the green plain before Angband, burned to desert by dragon-fire in a single night. Húrin sat chained on a stone hill above it and watched the world go wrong."],
    ["nan-elmoth", "Nan Elmoth", "forest", "s", "The tall dark wood east of Doriath, where the sun never came and the trees grew the tallest and darkest in all Beleriand. Eöl the Dark Elf kept his smithy and his dim halls in its depths; Aredhel wandered lost in its shadows and bore Maeglin there; and in a glade open to the stars Thingol found Melian among the nightingales."],
    ["tol-in-gaurhoth", "Tol-in-Gaurhoth", "fortress", "s", "The Isle of Werewolves — once Finrod's watchtower on Tol Sirion, the first of the many towers called Minas Tirith, long before Gondor built its own. Corrupted by Sauron, thrown down at last by Lúthien and Huan."],
    ["amon-rudh", "Amon Rûdh", "hill", "s", "The bald hill of the petty-dwarf Mîm, where Túrin's outlaws hid in his caverns — 'the house of ransom' — until the orcs came."],
    ["brethil", "Brethil", "forest", "s", "The birch-forest of the House of Haleth, where Brandir the Lame healed, and where the Children of Húrin ended at the ravine of Cabed-en-Aras."],
    ["havens-of-sirion", "Havens of Sirion", "city", "s", "The last refuge at the river-mouth, where Elwing held a Silmaril and the survivors of two kinslayings gathered — the cradle of Eärendil's voyage."],
    ["ered-luin", "The Blue Mountains", "mountains", "h,s,l", "Ered Luin — the western wall of the old world. Behind them lay Beleriand, which drowned. The Dwarf-cities of Nogrod and Belegost emptied into them; Thorin's folk wandered them in exile."],
    ["nogrod", "Nogrod", "city", "s", "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."],
    ["belegost", "Belegost", "city", "s", "The other Dwarf-city of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    ["numenor", "Númenor", "island", "s", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
    ["khazad-dum", "Moria (Khazad-dûm)", "city", "h,l,s", "The greatest Dwarf-city ever delved, under the Misty Mountains — halls, stairways and mithril beyond price. They dug too deep, woke the Balrog, and a thousand years later the Fellowship walks in with torches and finds Balin's tomb. 'They have taken the bridge.'"],
    ["mirkwood", "Mirkwood", "forest", "h,l", "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
    ["dol-guldur", "Dol Guldur", "fortress", "h,l", "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
    ["erebor", "Erebor (The Lonely Mountain)", "mountain", "h,l", "The Lonely Mountain — the Dwarf-kingdom under the Mountain, rich past counting, taken by Smaug, reclaimed by Thorin, defended again by Dáin in the War of the Ring."],
    ["dale", "Dale", "city", "h,l", "The city of Men beneath Erebor's gates, burned by Smaug, rebuilt by Bard the Bowman, and held by his grandson Brand at the very end of the age."],
    ["esgaroth", "Laketown (Esgaroth)", "city", "h", "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],
    ["iron-hills", "The Iron Hills", "region", "h,s", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["grey-mountains", "The Grey Mountains", "mountains", "s,l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,s", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
    ["the-shire", "The Shire", "region", "h,l", "The hobbits' country — green, comfortable, oblivious, with its own police (they carry no swords) and its own politics (mostly about mushrooms and family trees). Gandalf knows it is worth all the towers in the world."],
    ["hobbiton", "Hobbiton", "town", "h,l", "The hobbit-village at the Shire's heart, with Bag End on the Hill above it. Every great and terrible story of the age starts at a door here."],
    ["bag-end", "Bag End", "dwelling", "h,l", "Bilbo's hole in the Hill — the most famous front door in literature. 'Not a nasty, dirty, wet hole... it means comfort.' It is inherited, lost to Lobelia, raided by Saruman, and swept out at the end."],
    ["bywater", "Bywater", "town", "l", "The Shire's second town, home of the Green Dragon inn and, at the very end, of the Battle of Bywater — the hobbits' own small and complete war."],
    ["bree", "Bree", "town", "l,h", "The crossroads town of Men and hobbits at the meeting of the great roads, where the Prancing Pony stands and a hooded Ranger watches the door."],
    ["prancing-pony", "The Prancing Pony", "inn", "l,h", "Barliman Butterbur's inn at Bree — the finest beer between the Shire and the mountains, and the place where a letter that would have explained everything sat forgotten in a drawer."],
    ["old-forest", "The Old Forest", "forest", "l", "The hostile wood beyond the Shire's hedge, where the trees watch and Old Man Willow sings travelers to sleep. Tom Bombadil is its master, which is its problem and its blessing."],
    ["barrow-downs", "The Barrow-downs", "region", "l", "The grassy graves of old kings east of the Old Forest. A barrow-wight traps the hobbits here, and the swords they take from the mound matter much later — one kills the Witch-king."],
    ["weathertop", "Weathertop (Amon Sûl)", "hill", "l", "The watch-hill where a great tower once held the chief Palantír. Frodo is stabbed here by the Witch-king's Morgul-knife, and Aragorn's fire holds the Nine off until dawn."],
    ["rivendell", "Rivendell (Imladris)", "city", "h,l,s", "Elrond's valley — the Last Homely House, hidden in a cleft of the mountains, where food is good, songs run late, and councils decide the fate of rings. Bilbo retires here; Frodo recovers here twice."],
    ["misty-mountains", "The Misty Mountains", "mountains", "h,l", "The great spine of the age — goblins under, giants on top, eagles above, and the High Pass where Bilbo got lost and found the Ring."],
    ["moria-gate", "The West-gate of Moria", "landmark", "l", "The elven doors on the dark lake that open with a single word — 'speak, friend, and enter' — which Gandalf finally solves on a bad night, laughing at his own blindness, just as something stirs in the water."],
    ["lothlorien", "Lothlórien", "realm", "h,l", "The golden wood of Galadriel and Celeborn, where time runs slow and the trees hold memory like light. The Fellowship rests here between Moria and the river, and leaves changed."],
    ["anduin", "The Anduin", "river", "h,l", "The Great River — the whole story sails down it for weeks: the Argonath, the Falls of Rauros, the choices at Amon Hen. Gollum follows its banks, and the Breaking of the Fellowship happens on it."],
    ["argonath", "The Argonath", "landmark", "l", "The Pillars of the Kings — two colossal statues of Isildur and Anárion facing north down the river, swords raised. The frontier of old Gondor; nobody passes them unmoved."],
    ["amon-hen", "Amon Hen", "hill", "l", "The Hill of the Eye, with the Seat of Seeing on top. Boromir falls defending the hobbits in its woods, and Frodo chooses to go on alone from its slopes."],
    ["rauros", "Rauros", "landmark", "l", "The great falls of the Anduin, whose roar covers a funeral: Boromir in an elven boat, down the river to the sea."],
    ["tol-brandir", "Tol Brandir", "island", "l", "The tall, steep-sided island in the midst of Nen Hithoel, standing between Amon Hen and Amon Lhaw. The Men of Gondor called it the Isle of the Voice and set no foot on it, for an ancient doom lay on it: none who landed there returned. From its height came the voice that cried 'Take it off!' when Frodo wore the Ring on Amon Hen."],
    ["rohan", "Rohan", "realm", "l", "The kingdom of the Horse-lords — the Riddermark, grass to the horizon, given to Eorl by Gondor a thousand years before. Its cavalry wins the war's biggest battles; its capital is Edoras."],
    ["edoras", "Edoras", "city", "l", "Rohan's hill-top capital, with the golden hall of Meduseld and the mounds of the first kings. 'Where now the horse and the rider?'"],
    ["meduseld", "Meduseld", "hall", "l", "The golden hall of the Kings of Rohan, where a dazed old Théoden sits listening to Wormtongue until Gandalf wakes him with lightning in his voice."],
    ["helms-deep", "Helm's Deep", "fortress", "l", "The fortress in the gorge of the White Mountains named for Helm Hammerhand — where a night-long siege of ten thousand orcs breaks at dawn on the horns of Erkenbrand, the Ents' Huorns, and old-fashioned courage."],
    ["fangorn", "Fangorn Forest", "forest", "l", "The old forest of the Ents — Treebeard's country, older than memory, where the trees have opinions. Merry and Pippin walk in as firewood and walk out as a war council."],
    ["isengard", "Isengard", "fortress", "h,l", "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."],
    ["gondor", "Gondor", "realm", "l,s", "The great southern kingdom of the Dúnedain — the west's bulwark against Mordor for three thousand years, ruled by Stewards since the last king rode away. 'The banners of the kings returned.'"],
    ["minas-tirith", "Minas Tirith", "city", "l", "The White City — seven circles carved into a mountain-wall, the Tower of Guard, with the Hall of the Kings and a dead tree in its courtyard. The siege it survives is the centre of The Return of the King."],
    ["osgiliath", "Osgiliath", "city", "l", "Gondor's old capital between its two tower-cities, ruined and retaken again and again as the border slides west. Its bridges are gone; its stone remembers."],
    ["minas-morgul", "Minas Morgul", "fortress", "l,s", "The Tower of Sorcery — once Minas Ithil, the twin of Minas Tirith, taken by the Nazgûl. A city that glows wrong. Frodo and Sam pass under its gate to climb to the spider's pass."],
    ["ithilien", "Ithilien", "region", "l", "The garden-land between the river and Mordor's mountains — overrun, ambush-ridden, still beautiful. Faramir's Rangers hold it, and Gollum catches fish in its pools."],
    ["cirith-ungol", "Cirith Ungol", "pass", "l", "The spider's stair — the secret way into Mordor, past Shelob's lair and the tower where orcs quarrel over Frodo's mithril-shirt. 'The Tower of the Moon.' Sam's finest and worst hour."],
    ["mordor", "Mordor", "realm", "l", "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],
    ["barad-dur", "Barad-dûr", "fortress", "l,s", "The Dark Tower — Sauron's fortress of iron and shadow, rebuilt with the Ring's power and falling when it falls. The Eye on its summit sees everything except the one small thing that ends it."],
    ["mount-doom", "Mount Doom (Orodruin)", "mountain", "l,s", "The fire-mountain where the Ring was made — 'one Ring to rule them all' — and the only fire hot enough to unmake it. The whole War of the Ring is a very long walk to this crater."],
    ["black-gate", "The Black Gate (Morannon)", "landmark", "l", "Mordor's iron front door, two towers flanking an unbreachable wall. Aragorn brings seven thousand men here to die as a distraction — and then the sky opens."],
    ["dagorlad", "Dagorlad", "plain", "l,s", "The battle-plain before the Black Gate, where the Last Alliance broke Sauron's host three thousand years before Frodo's story. Its Dead Marshes hold the drowned dead, still visible below the water."],
    ["dead-marshes", "The Dead Marshes", "region", "l", "The fen between Dagorlad and Mordor, where bog-pools show ancient faces. Gollum knows the safe paths; 'don't follow the lights.'"],
    ["pelennor", "The Pelennor Fields", "plain", "l", "Gondor's farmland under Minas Tirith's walls — and the field of the greatest battle of the age: the charge of the Rohirrim at dawn, the death of Théoden, Éowyn and the Witch-king, and the black sails that turn out to be friends."],
    ["dol-amroth", "Dol Amroth", "city", "l", "The swan-knight city on Gondor's southern coast, Imrahil's princedom — sea-bells, silver banners, and the closest thing to Camelot the south has."],
    ["dunharrow", "Dunharrow", "fortress", "l", "The refuge in the hills above Rohan, where the Dead wait beneath the Dark Door — and where Éowyn is told, for the last time, to stay behind."],
    ["paths-of-the-dead", "The Paths of the Dead", "pass", "l", "The haunted road under the White Mountains that Aragorn dares to take with the Grey Company — summoning the Dead to fulfil their ancient oath at the stone of Erech."],
    ["grey-havens", "The Grey Havens (Mithlond)", "city", "h,l,s", "Círdan's harbours at the edge of the world, where the ships leave for Valinor. The last scene of the whole story happens on its quay, and if you don't cry, read it again."],
    ["harad", "Harad", "region", "l", "The sun-scorched south — the Haradrim with their mûmakil and serpent banners, who march in Sauron's wars and fall like everyone else. Gondor's old rival."],
    ["umbar", "Umbar", "city", "l,s", "The great haven of the southern corsairs — Black Númenórean in origin, pirate in practice, and Aragorn's private war before the Ring War."],
    ["khand", "Khand", "region", "l", "The south-eastern land of the Variags, a horseman people who rode out of the East's long silence to serve Mordor. They allied with the Wainriders and Near Harad in 1944, crushing King Ondoher and his sons at the Morannon and nearly destroying Gondor; Eärnil's southern army drove them back. At the Pelennor Fields they fought alongside Easterlings and Southrons, and broke before the Rohirrim's charge. When Barad-dûr fell, the Variags made peace with King Elessar and kept it — as far east as his writ ran, which was never as far as their maps claimed."],
    ["rhun", "Rhûn", "region", "l,s", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],
    ["forodwaith", "Forodwaith", "region", "l,s", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],
  ];

// Editorial grouping for the contents page (region → place slugs).
// Every place MUST appear here; seed throws if a slug is missing.
const BASE_PLACE_REGIONS: Record<string, string[]> = {
  "Valinor & the Blessed Realm": ["valinor", "tirion", "alqualonde", "formenos", "kortirion", "almaren"],
  "Beleriand — the Drowned West": [
    "helcaraxe", "angband", "thangorodrim", "beleriand", "doriath", "menegroth",
    "nargothrond", "gondolin", "hithlum", "dor-lomin", "dorthonion", "anfauglith",
    "nan-elmoth", "tol-in-gaurhoth", "amon-rudh", "brethil", "havens-of-sirion",
    "ered-luin", "nogrod", "belegost",
  ],
  // The island of Númenor gets one heading, never two: the session-02 pack
  // files the island's provinces under the same key, and the two lists are
  // unioned, so the hand-written places below keep their place under it.
  "Númenor (Westernesse)": ["numenor", "oromet"],
  "Harad, Khand & Rhûn": ["harad", "far-harad", "khand", "rhun", "umbar"],
  "The Shire & Eriador": [
    "the-shire", "hobbiton", "bag-end", "bywater", "bree", "prancing-pony",
    "old-forest", "barrow-downs", "weathertop", "rivendell", "grey-havens",
  ],
  "The Misty Mountains & the North": [
    "misty-mountains", "moria-gate", "khazad-dum", "fangorn", "isengard",
    "lothlorien", "mirkwood", "dol-guldur", "mount-gundabad", "grey-mountains",
    "forodwaith", "erebor", "dale", "esgaroth", "iron-hills",
    "orthanc", "woodland-realm",
    "icebay-of-forochel", "beorn-house", "caradhras", "caras-galadhon",
    "celebdil", "cerin-amroth", "derndingle", "dimrill-dale", "dimrill-stair",
    "durin-tower", "east-bight", "fanuidhol", "framsburg", "gladden-fields",
    "goblin-town", "high-pass", "mirrormere", "mountains-of-mirkwood",
    "redhorn-gate", "rhosgobel", "silverlode", "the-carrock",
    "wellinghall", "withered-heath", "woodland-realm",
    "nimrodel", "ered-engrin"
  ],
  "Rohan & Gondor": [
    "rohan", "edoras", "meduseld", "helms-deep", "dunharrow", "paths-of-the-dead",
    "gondor", "minas-tirith", "osgiliath", "minas-morgul", "ithilien",
    "cirith-ungol", "dol-amroth", "pelennor", "anduin", "argonath", "amon-hen", "tol-brandir", "rauros",
  ],
  "Mordor": ["mordor", "barad-dur", "mount-doom", "black-gate", "dagorlad", "dead-marshes", "carach-angren"],
};

// Extra LINK phrases for places whose common names differ from their display
// name. Only unambiguous names belong here — these appear constantly in prose
// and deserve to link ("Balin ruled Moria…", "the Dark Tower", "Orodruin").
const BASE_PLACE_LINK_ALIASES: Record<string, string[]> = {
  "khazad-dum": ["Moria", "Khazad-dûm"],
  "erebor": ["the Lonely Mountain"],
  "rivendell": ["Imladris"],
  "grey-havens": ["Grey Havens"],
  "minas-tirith": ["the White City"],
  "minas-morgul": ["Minas Ithil"],
  "barad-dur": ["the Dark Tower"],
  "mount-doom": ["Orodruin"],
  "black-gate": ["Morannon"],
  "weathertop": ["Amon Sûl"],
  "moria-gate": ["the Doors of Durin"],
  "tol-brandir": ["the Isle of the Voice"],
  "helms-deep": ["the Hornburg"],
  "lothlorien": ["the Golden Wood"],
  "anduin": ["the Great River"],
  "khand": ["Variag Lands", "Land of the Variags", "Khand Plains"],
  "forodwaith": ["Northern Waste", "Land of the Forodwaith"],
  "nan-elmoth": ["Nan El-moth", "the starlit wood"],
};

// ─── Articles ──
const BASE_ARTICLES: { slug: string; title: string; kicker?: string; body: string }[] = [
  {
    slug: "start-here",
    title: "Start Here: Which Tolkien Book First?",
    kicker: "for the first-time reader",
    body: `If you have never read Tolkien, welcome. Here is the honest reading order — and why.

**1. The Hobbit.** A children's book in the best sense: a cosy start, one dragon, one ring nobody understands yet. Read it first. The action begins in “An Unexpected Party,” when Gandalf arrives at Bilbo Baggins's birthday, and the journey's real danger becomes clear in “Roast Mutton.” Tolkien's jokes, riddles and asides establish the habits of Middle-earth without making you learn its history first. The Ring begins merely as a curious birthday present.

**2. The Lord of the Rings.** Read the six books in their three volumes — The Fellowship of the Ring, The Two Towers and The Return of the King — in sequence. It is a sequel in plot to The Hobbit, but not a direct sequel in scale. The familiar company of Bilbo Baggins's relatives and friends becomes Frodo Baggins, Samwise Gamgee, Aragorn, Legolas and Gimli, and the brisk adventure rhythm deliberately slows. In The Fellowship of the Ring, “Concerning the Hobbits” supplies some history and “A Long-expected Party” gathers the quest's company.

Do not treat the films as a substitute for the books: they omit substantial material, especially from The Return of the King, and do not adapt the appendices. The letters also correct a common simplification. In Letter 154, written to Naomi Mitchison in 1954, Tolkien objected to reading the story as a simple contest of Good and Evil; he pointed to Boromir, Saruman and Denethor, and to conflict within both sides, as evidence that his imagined country and its peoples were more complicated than that.

**3. The Silmarillion.** Christopher Tolkien assembled and edited this book from his father's manuscripts after Tolkien's death; it appeared in 1977, not as a conventional novel but as a collection of linked narratives. “Of the Beginning of the Days” opens with the music of the Ainur, and later chapters recount Fëanor and the Noldor, the Silmarils, Beren and Lúthien, and the Narnil in Gondolin. It reads more like myth than novel — chapters, not scenes — so most readers find it easier on a second attempt. If the earliest chapters feel slow, the Beren and Lúthien tale and the later Children of Húrin material are the most novel-like portions.

**If you prefer the First Age as fiction.** Read The Children of Húrin (2007), Christopher Tolkien's prose expansion of the Narnil in Gondolin, before tackling the corresponding Silmarillion chapter. Beren and Lúthien (2017) similarly expands the story of Beren and Lúthien, while The Fall of Gondolin (2018) does the same for the destruction of Gondolin. These versions preserve the narrative shape but make it easier for a reader new to mythic storytelling.

**After the core three.** Unfinished Tales (1977) collects unfinished stories and essays, including “Of the Rings of Power and the Three Ages”; its treatment of Númenor and the First Age rewards readers who want to see the larger framework. The Nature of Middle-earth (2021) gathers later essays on the Ages, peoples and world of Middle-earth. The Battle of Maldon (2023) adds Tolkien's poetic retelling and notes for a poem already important to the history of the Third Age. The Letters of J. R. R. Tolkien are best sampled after the fiction: Letter 154, cited above, is an excellent first look at Tolkien answering a reader.

**One warning:** this guide is written to be spoiler-gentle, but the fight arena is not. Play it after reading, or accept that some duels will tell you who dies.`
  },
  {
    slug: "the-three-ages",
    title: "The Three Ages, In One Page",
    kicker: "the whole history, briefly",
    body: `Tolkien's history is enormous, but the frame is simple. One useful correction to the usual one-page version is that the Years of the Trees come **before** the First Age, not within it.

**Years of the Trees - before the First Age.** Eru Iluvatar began the making of Arda, and the Ainur entered it; the Valar shaped the world and dwelt in Valinor. Telperion and Laurelin lit Valinor while Yavanna and the Valar tended the land. Morgoth rebelled against the Valar, and with Ungoliant and Gothmog he destroyed the Two Trees and stole the Silmarils of Fëanor. (*The Silmarillion*, "Of the Beginning of Days," "Of the Sun and Moon," and "Of the Silmarils.")

**First Age - 590 years.** When the Sun first rose, the Noldor returned to Middle-earth and met the Exiles, while the other Elves remained in Beleriand under Thingol. The age's stories turn on Fëanor and his sons, the Oath of Fëanor, Beren and Lúthien, Turin Turambar, and the hidden realms of Gondolin and Nargothrond. In its final war the Host of the Valar overtook Morgoth, the War of Wrath ended, and Beleriand was drowned beneath the sea. (*The Silmarillion*, "Of Beleriand and the First Age" and the narrative chapters it opens.)

**Second Age - 3,500 years.** Númenor rose in the West, while Sauron, Morgoth's chief captain, became the dominant power in Middle-earth. The Great Storm destroyed Númenor; Elendil and his sons Anárion and Isildur escaped to Middle-earth. Elven-smiths forged the Rings of Power with Sauron's teaching, and he made the One Ring in Sammath Naur. When Sauron turned against his students, Gil-galad and Elendil formed the Last Alliance of Elves and Men. Sauron was overthrown, Isildur escaped with the One Ring, and the survivors of Númenor began their new age in Middle-earth. (*The Silmarillion*, "Of the Rings of Power" and "Of the Drowning of Anadûnê"; *The Lord of the Rings*, Appendix B.)

**Third Age - 3,021 years.** For most of the age the One Ring was lost or guarded, while Sauron rose again in Middle-earth and Elendil's folk built kingdoms in Arnor and Gondor. The Ring passed from Isildur's line to Déagol and then to Gollum; Bilbo Baggins found it and later gave it to Frodo Baggins. Gandalf recognized that the Ring had returned to Middle-earth, and the Fellowship set out to destroy it. The War of the Ring closed the age Tolkien had charted. (*The Hobbit*, Chapter 1; *The Fellowship of the Ring*, "The Shadow of the Past" and Book I; *The Lord of the Rings*, Appendix B.)

**A source trail.** The creation and the First Age come chiefly from *The Silmarillion*'s "Of the Beginning of Days," "Of the Sun and Moon," and "Of Beleriand and the First Age." The Rings, the Last Alliance, and the Drowning of Anadûnê come from "Of the Rings of Power" and "Of the Drowning of Anadûnê." The chronology and age-lengths are set out in *The Lord of the Rings*, Appendix B; the familiar opening belongs to *The Hobbit*, Chapter 1, and *The Fellowship of the Ring*, Book I.

**Spoiler boundary:** this page gives the large shape of the Ages only; it does not describe individual fates.`,
  },
  {
    slug: "how-to-say-the-names",
    title: "How to Say the Names",
    kicker: "a minute of pronunciation, from Appendix E",
    body: `Nobody is born knowing how to say Eärendil. Tolkien left exact guidance in the appendices of The Lord of the Rings, and it boils down to a few rules.

**The golden rules.** Stress the FIRST syllable of most names, unless they begin with a light word (the, ere, a). In Elvish, C is always hard (K), G is always hard (as in gold), and AI rhymes with pie. AE is two quick vowels run together (eye-ah). OE is oy. EI is ey (as in grey).

**Names you will actually say out loud:** the trickiest are the Elves and the places.

**Aragorn** (AIR-a-gorn). **Fëanor** (FAY-ah-nor) — the great smith. **Lúthien** (LOO-thee-en). **Tinúviel** (ti-NOO-vee-el), her song-name. **Eärendil** (ay-ah-REN-dil) — stress the third syllable here, an exception worth learning. **Galadriel** (ga-LAD-ree-el). **Glorfindel** (GLOR-fin-del). **Thingol** (THING-ol). **Maedhros** (MY-thros) — dh is a soft th as in this. **Húrin** (HOO-rin) and **Túrin** (TOO-rin). **Éowyn** (EH-oh-win) — three syllables, never YO-win. **Éomer** (EH-oh-mer).

**Places:** **Númenor** (NOO-men-or). **Beleriand** (bel-EE-ree-and). **Gondolin** (GON-do-lin). **Angband** (ANG-band). **Khazad-dûm** (KHAH-zah-doom) — kh is a rough, throaty k. **Erebor** (ERR-e-bor). **Lothlórien** (loth-LOR-ee-en).

**The one everybody argues about:** **Sauron** — THOUR-on, rhyming with tower, is the closest reading of Tolkien's own notes (OW as in loud). SOW-ron or SOR-on are common; the professor's own reading leans THOUR-on.

And **Smaug** rhymes with house (SMOWG), never SMOG. Say it right and the dragon stirs.`
  },
  {
    slug: "the-rings-of-power",
    title: "The Rings of Power, Briefly",
    kicker: "the one subject everyone thinks they know",
    body: `Long before the story you know, Elven-smiths in Eregion made rings of power — Sauron teaching them the craft in a fair shape, calling himself Annatar, Lord of Gifts.

**Three** were made last, and in secret, by Celebrimbor alone: Narya, Nenya and Vilya — fire, water and air. Untouched by Sauron, they could heal and preserve, never rule or ruin. **Seven** went to the Dwarf-lords in their halls of stone. **Nine** went to kings and lords of mortal Men.

Then Sauron went back to Mordor and forged the **One Ring** in the fires of Orodruin, pouring a great part of his own former power into it. While he wore it he could see and govern the thoughts of the other ring-bearers. The Elves heard him the moment it was on his finger, and hid the Three; war followed, and Eregion was destroyed.

The Nine bound their bearers. The great Men of old faded into wraiths — the Nazgûl, shadows whose lives ran out a thousand years before their shapes did.

The Seven fared otherwise. Dwarves prove hard to master or to unmake: the rings multiplied their gold and their greed, but made no ghosts of them. Dragon-fire consumed some of the Seven in the long wars, and Sauron gathered the rest — the last he took from Thráin in the pits of Dol Guldur.

Through the Third Age the Three were worn in hiding: Nenya by Galadriel, Vilya by Elrond, Narya given by Círdan to Gandalf. When the One fell, they lost their power too, and what they had long preserved began to fade.

Two things worth keeping straight. The One was not evil magic in itself — it was Sauron's own strength, set outside him, which is why undoing it undid him. And the Three, though made by Elves, were never his: that is why they could preserve Lothlórien and Rivendell, and why their passing is a grief rather than a relief.`,
  },
  {
    slug: "little-dictionary",
    title: "A Little Dictionary of the Deep Words",
    kicker: "small keys to the deep words",
    body: `The words the tales keep using, in one place. Each linked name opens its own page; the fuller index remains in the Glossary. This is a safe-reference key: it gives the setting and historical shape of each term without recounting individual fates.

**Arda** — the world in which the Valar and the Children of [[iluvatar]] dwell; Middle-earth is the broad region within Arda containing Beleriand and the lands of the Third Age. The Valar prepared Middle-earth for the Children, who entered it after the Valar had shaped it for them. (*The Silmarillion*, "Ainulindalë" and "Of the Valar".)

**Valar** — the Powers, the mightiest of the Ainur. They entered Arda and shaped it for the Children of Ilúvatar; their several charges are given in "Of the Valar". [[manwe]] is their king, while [[melkor-prime]] was once among them before becoming Morgoth. (*The Silmarillion*, "Ainulindalë" and "Of the Valar".)

**Maia** (plural **Maiar**) — lesser Ainur who entered Arda as servants of the Valar. [[sauron]], the Balrogs, and the Istari were Maiar. Gandalf explains the difference to [[frodo-baggins]]: Sauron was a Maia whose power was great among the servants of Morgoth, while he himself was also a Maia sent into Middle-earth. (*The Silmarillion*, "Of the Valar"; *The Fellowship of the Ring*, II.2, "The Council of Elrond".)

**Eldar** — properly, the name for all who joined the Great Journey from Valinor to the West. It includes the Elves and also the Maiar and Vanyë who went with them, not merely every being of Elven kind. (*The Silmarillion*, "Of the Great Journey" and "Of the Elves".)

**Edain** — the Men of the Three Houses who came into Beleriand and became allies of the Elves. The word also came to include their descendants; the western branch of that kindred was called the Dúnedain. (*The Silmarillion*, "Of Beleriand and Its Realms"; *The Lord of the Rings*, Appendix B.)

**Dúnedain** — the Men of the West, renowned among Men for their long lives and tall stature. They included the Men of Númenor, and [[aragorn]] belonged to their line though he was not descended from the kings of [[elendil]]. (*The Silmarillion*, "Of the Rings of Power and the Three Heavens"; *The Return of the King*, "The Steward and the King".)

**Númenórean** — of Númenor, the western island realm founded by the Edain and raised to a power and glory that ended in the Downfall. (*The Silmarillion*, "Akallabêth: The Downfall of Númenor".)

**Silmarils** — the three jewels made by [[feanor]] in Valinor, holding the light of the Two Trees. Their making and the wars for them form the central narrative of *The Silmarillion*. (*The Silmarillion*, "Of the Silmarils" and "Of the Children of Fëanor".)

**Two Trees** — Telperion the silver and Laurelin the gold, the lights of Valinor before the Sun and Moon were made. Their light was preserved in the Silmarils. (*The Silmarillion*, "Of the Sun and Moon" and "Of the Silmarils".)

**Melkor** (also called **Morgoth**) — the first Dark Lord, an Ainur who was one of the Valar before his defeat and escape. [[sauron]] was his chief servant. (*The Silmarillion*, "Ainulindalë", "Of the Valar", and "Of the Darkening of Valinor".)

**Balrog** — a Maia of fire and shadow corrupted by Morgoth and made his servant. Gandalf tells Frodo that the creature he met beneath Moria was one of these; the fuller account of their making and service is given in *The Silmarillion*. (*The Silmarillion*, "Of Balrogs"; *The Fellowship of the Ring*, II.3, "The Bridge of Khazad-dûm".)

**Nazgûl** — the Ringwraiths, nine Men who received Sauron's rings and became his servants. As their mortal lives ended, their spirits remained bound to the rings as wraiths. (*The Silmarillion*, "Of the Rings of Power"; *The Return of the King*, "The Black Gate Opens".)

**Istari** — the Wizards: five Maiar sent into Middle-earth in the Third Age to counsel the free peoples and oppose Sauron. [[gandalf]] and [[saruman]] are named among them; Gandalf also names Radagast the Brown and says that two others went east. (*The Fellowship of the Ring*, II.2, "The Council of Elrond"; *The Return of the King*, Appendix B.)

**Palantír** — the seven seeing-stones of the Númenóreans, saved by Elendil from the Downfall. They allowed those who could use them to see far away and, in some cases, to speak with one another in thought. (*The Silmarillion*, "Of the Rings of Power" and "Akallabêth: The Downfall of Númenor"; *The Return of the King*, "The Palantír and the Stone of Elendil".)

**Mithril** — the true-silver found in Moria, lighter than a feather and harder than dragon-scale, and valued above gold by Dwarves such as [[gimli]] and [[thorin-oakenshield]]. (*The Hobbit*, Chapter 19, "The History of the Kings of Erebor".)

**Half-elven** — the peculiar kinship of [[earendil]], a Man who married the Elf [[elwing]], and their children [[elrond]] and [[elros]]. Each child was permitted to choose the Elf or Man kindred rather than being bound to one. (*The Silmarillion*, "Of the Rings of Power and the Third Age" and "Of the Children of Lúthien".)

**Halfling** — the name used in Gondor for the folk Tolkien calls Hobbits; it is not a lesser kind of Man. (*The Fellowship of the Ring*, II.4, "A Journey in the Dark"; *The Return of the King*, "The Scouring of the Shire".)

**Kinslaying** — the Noldor's first and greatest crime: Elves killing Elves for the Swan-ships at Alqualondë. [[feanor]] set the kindred on the road to it, and the later Second Kinslaying was its echo. (*The Silmarillion*, "Of the Flight of the Noldor" and "Of the Second Kinslaying".)

**First Age** — the age of the Silmarils and the kingdoms in Beleriand, ending with the War of Wrath. (*The Silmarillion*, "Of the Days of the Eldar"; *The Lord of the Rings*, Appendix B.)

**Second Age** — the age in which the Rings were made, Númenor rose and was brought down, and Sauron was defeated in the Last Alliance of Elves and Men. (*The Silmarillion*, "Of the Rings of Power"; *The Lord of the Rings*, Appendix B.)

**Third Age** — the age of the long watch of the Istari and the Rings, ending with the War of the Ring. (*The Lord of the Rings*, Appendix B.)`,
  },
  {
    slug: "white-tree-of-gondor",
    title: "The White Tree of Gondor",
    kicker: "the living sign of the Kings' line",
    body: `The White Tree of Gondor was the emblem of kingship and renewal in Gondor. Its ancestry can be traced exactly: Yavanna made Galathilion as an image of Telperion, the Silver Tree of Valinor; a seedling planted on Tol Eressëa was an ancestor of Nimloth, the White Tree of Númenor. (The Silmarillion, "Of the Rings of Power and the Three Heavens".)

**Kings, exile, and fire.** Nimloth grew in the King's Court at Armenelos. Sauron urged Ar-Pharazôn to cut it down; the King at first refused, believing that his house's fortunes were bound to the Tree as Tar-Palantir had foretold. Before Sauron could prevail, Isildur entered the guarded court in disguise, took a fruit from the Tree, and fought his way out wounded. Amandil planted and blessed that fruit; when its first leaf opened, Isildur's wounds healed. Ar-Pharazôn later yielded to Sauron, and the Tree was felled. Its wood fed the first fire on Sauron's altar in Armenelos, and the smoke of that fire covered the land for seven days. (The Silmarillion, "Akallabêth: The Downfall of Númenor".)

After the Downfall, Isildur and his brother Anárion established Minas Ithil and Minas Anor. Isildur brought the White Tree's line to Middle-earth, and the Tree at Minas Ithil was burned when Sauron took the city in SA 3429. Boromir recalled that Isildur afterward planted the last sapling in Minas Anor in memory of Anárion; that was the beginning of the Tree's long succession in the City of the Kings. (The Return of the King, Appendix B, "The History of Gondor" and "The Tale of Years".)

**The Third Age chronicle.** The Tree in Minas Anor, later renamed Minas Tirith, flourished until the Great Plague took King Telemnar and his children in TA 1634; the White Tree withered and died with him. King Tarondor planted a seedling in TA 1636. It stood for more than twelve centuries until the Steward Belecthor II died in TA 2852 and the Tree died too. No seedling could be found, so the dead Tree was left standing in the Court of the Fountain, "until the King returns". It remained there through the Stewardships of Turgon, Ecthelion II, and Denethor II, a withered sign of a realm without a King. During the siege, Denethor looked at the dead Tree and said: "Even if such a Tree grew, I would not wait for it. My line ends here." (The Return of the King, "The Tree of Gondor"; Appendix B.)

**The flowering.** During the War of the Ring, Aragorn climbed into the snows of Mindolluin and found a sapling only three feet high. It already had young leaves, dark above and silver beneath, and one small cluster of flowers whose white petals shone like sunlit snow. Gandalf recognized it as a scion of Nimloth's line and said that its fruit must long have lain hidden there, its life sleeping until the appointed hour. He did not say who had planted it. Aragorn carried the sapling down to the Citadel. With reverence the withered Tree was uprooted, not burned, and laid to rest in the silence of Rath Dûnen. Aragorn planted the new Tree beside the fountain, and by June it was laden with blossom. (The Return of the King, "The Tree of Gondor".)

The King's standard displayed a White Tree in blossom beneath a shining crown and seven stars, the sign of the heirs of Elendil. (The Return of the King, "The Field of Cormallen".)

**What the books leave open.** Gandalf identifies the sapling's descent and says that a fruit must have been set in the hidden hallow before Gondor's kings failed or the court Tree withered, but he does not name its planter, its exact planting-place, or the path by which it came to Mindolluin. The fate of the older dead Tree is explicit, however: it was laid to rest in Rath Dûnen.`
  },
  {
    slug: "shire-messenger-service",
    title: "The Shire's Messenger Service",
    kicker: "the Postmaster, the Messengers, and the Watch",
    body: "The Shire had no standing army. In the Prologue's peaceful Shire, the old Shire-moot and Shire-muster -- the Thain's powers for emergencies -- were no longer summoned, because no emergency occurred. The Shire therefore had \"hardly any government\": families managed their own affairs, while the Mayor of Michel Delving (or of the Shire) was \"the only real official\". The Shire's practical officers were the Mayor, an office later held by [[will-whitfoot]], and the Thain, later [[peregrin-took]]. (*The Lord of the Rings*, Prologue, \"Of the Ordering of the Shire\".)\n\n**The mayoralty and its two services.** The Mayor was elected every seven years at the Free Fair on the White Downs at the Lithe, at Midsummer. In peaceful times his almost only duty was to preside at the frequent banquets given on Shire-holidays. The offices of Postmaster and First Shirriff were attached to the mayoralty, so that the Mayor managed both the Messenger Service and the Watch. The Prologue calls these \"the only Shire-services\", adding that the Messengers were the more numerous and \"much the busier of the two\". The books do not name the first Postmaster or First Shirriff, nor do they give the Mayor a legislative council. (*The Lord of the Rings*, Prologue, \"Of the Ordering of the Shire\".)\n\n**The Messenger Service.** By no means all Hobbits were lettered, but those who were \"wrote constantly to all their friends (and a selection of their relations) who lived further off than an afternoon's walk\". That is the fullest account Tolkien gives of the service. The Prologue supplies no roster, number of runners, route schedule, rate of pay, uniform, or hierarchy below the Postmaster. Nor does it establish separate post offices in every settlement. Its picture is of a small public correspondence network: messengers carried letters between households and kin beyond a comfortable day's walking distance, while most local business was handled face to face. (*The Lord of the Rings*, Prologue, \"Of the Ordering of the Shire\".)\n\n**The Watch.** \"The Shirriffs was the name that the Hobbits gave to their police, or the nearest equivalent that they possessed.\" They wore no uniforms beyond a feather in their caps and were, in practice, \"rather haywards than policemen\", more concerned with strayed beasts than with people. At the Prologue's date there were twelve Shirriffs for inside work in the whole Shire, three in each Farthing. A larger force, varying as need required, was employed to \"beat the bounds\" and ensure that Outsiders did not make themselves a nuisance. Those borderwardens were called Bounders, and their number had been greatly increased when the story opens because of reports of strange persons and creatures prowling about or over the borders. Thus the Watch was not simply twelve officers: it comprised the regular Inside Work in each Farthing and the additional, variable body of Bounders. (*The Lord of the Rings*, Prologue, \"Of the Ordering of the Shire\".)\n\n**Coercion and restoration.** During Sharkey's takeover, the Shire's small offices were put to malign use. Merry reports that the Chief's Men took old [[will-whitfoot]], the Mayor, among the first prisoners; some were beaten. Shirriffs collaborated with the occupation, some wearing black feathers and carrying whips and swords instead of staffs. Following the Battle of Bywater, Frodo acted as Deputy Mayor while [[will-whitfoot]] recovered his strength. His only recorded act as Deputy was to reduce the Shirriffs to their \"proper functions and numbers\"; Merry and Pippin completed the work of hunting the remaining ruffians. Frodo resigned at the next Free Fair, and Whitfoot had another seven years as Mayor. (*The Two Towers*, \"The Black Rider Rides Again\"; *The Fellowship of the Ring*, \"Many Partings\"; *The Return of the King*, Appendix B, \"The Tale of Years\".)\n\n**What the books leave open.** They do not describe the Messenger Service being suppressed and then restored during the occupation; the restoration they attest is of the lawful Shire government and the proper limits of the Shirriffs. They also do not supply a postal map, delivery timetable, or the identity of the Postmaster. The Prologue establishes a remarkably busy public service for a famously private people, but not a modern postal system with stamps, post boxes, or offices at every settlement."
  },

];

/** Relations: the hand-written set plus the night-shift packs'. */
export const RELATIONS: [string, string, string, string?][] = [...BASE_RELATIONS, ...PACK_RELATIONS];

/** Companion groups: the hand-written set plus the packs'. */
export const GROUPS: { name: string; members: string[] }[] = [...BASE_GROUPS, ...PACK_GROUPS];

/** Places: the hand-written set plus the packs'. Deduplicated by slug — later packs override earlier ones. */
export const PLACES: [string, string, string, string, string][] = (() => {
  const bySlug = new Map<string, [string, string, string, string, string]>();
  for (const p of BASE_PLACES) bySlug.set(p[0], p);
  for (const p of PACK_PLACES) bySlug.set(p[0], p);
  return [...bySlug.values()];
})();

/**
 * Contents-page regions: the hand-written set plus the packs'.
 *
 * A region is a heading with a list of places under it, so the sets are
 * UNIONED rather than replaced: a pack that files a place under a heading
 * the hand-written list also uses adds to that heading, and the places
 * already filed there keep their place on the contents page. The old
 * keyed merge let the later pack's list win outright, which silently
 * dropped every place the earlier list held — and it forced every pack to
 * restate the whole hand-written list by hand to keep its places visible.
 */
export const PLACE_REGIONS: Record<string, string[]> = (() => {
  const out: Record<string, string[]> = {};
  for (const [region, slugs] of Object.entries(BASE_PLACE_REGIONS)) out[region] = [...slugs];
  for (const [region, slugs] of Object.entries(PACK_PLACE_REGIONS)) {
    out[region] = [...new Set([...(out[region] ?? []), ...slugs])];
  }
  return out;
})();

/** Place link-aliases: the hand-written set plus the packs'. */
export const PLACE_LINK_ALIASES: Record<string, string[]> = { ...BASE_PLACE_LINK_ALIASES, ...PACK_PLACE_ALIASES };

/** Articles: the hand-written set plus the packs'. */
export const ARTICLES: { slug: string; title: string; kicker?: string; body: string }[] = [...BASE_ARTICLES, FREE_FAIR, ...PACK_ARTICLES];
