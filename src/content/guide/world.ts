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
  ["orodreth", "finarfin", "father", "the published Silmarillion makes him Finarfin's son; the older texts (the History of Middle-earth) make him Angrod's son, Finarfin's grandson"], ["galadriel", "finarfin", "father"],
  ["orodreth", "angrod", "kin", "in the older texts he is Angrod's son, Finarfin's grandson — the Silmarillion calls him Finarfin's son"],
  ["idril", "turgon", "father"],
  ["maeglin", "eol", "father"], ["maeglin", "aredhel", "mother"],
  ["celebrimbor", "curufin", "father"],
  ["gil-galad", "fingon", "father", "The published Silmarillion names {{gil-galad}} as [[fingon]]'s son (p. 340). However, Tolkien’s later drafts and letters suggest instead he was the son of [[orodreth]] (of the house of [[finarfin]]). Readers interested in the evidence should compare The Silmarillion (Index of Names: Gil-galad), with Tolkien’s letters #347 and The Peoples of Middle-earth (HoMe XII pp. 350–353). The Westmarch guide follows published Silmarillion convention, but both lineages occur in canon."],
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
  ["eowyn", "faramir", "spouse", "given in marriage to him by [[aragorn]] (The Return of the King, 'The Last Ride of the Marsh King'); when [[denethor-ii]] died with the fall of Minas Tirith, he succeeded him as Lord Steward, and when [[aragorn]] was crowned King he received the Lordship of the Western Lands, holding Ithilien as a free fief for his house (Appendix A)"],
  ["faramir", "imrahil", "uncle", "his mother's brother"],
  ["bergil", "beregond", "father"],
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
    ["tirion", "Tirion", "city", "s", "The city of the Noldor in Valinor, raised on the hill of Túna beneath the Two Trees, its white towers crowned by Mindon Eldaliéva, the Tower of the Elves. [[finwe]] ruled there, and [[feanor]]'s people left it in anger in the Flight of the Noldor; the Vanyar and the Noldor who did not follow him stayed behind, and the light of the Trees never fell on it again. (The Silmarillion, 'Of Eldamar and the Princes of the Elves'.)"],
    ["alqualonde", "Alqualondë", "city", "s", "The haven of the swan-ships, home of the Sea-Elves. Here the Kinslaying — Elves murdering Elves for their ships — began the Noldor's long curse."],
    ["formenos", "Formenos", "fortress", "s", "Fëanor's northern stronghold in Valinor, where he hoarded the Silmarils after his quarrel with the gods. Morgoth came, killed Finwë at its doors, and took them."],
    ["helcaraxe", "Helcaraxë", "region", "s", "The Grinding Ice — the deadly strait between Valinor and Middle-earth, which Fingolfin's people crossed on foot when the ships were gone. Many did not make it."],
    ["angband", "Angband", "fortress", "s", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "s", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["doriath", "Doriath", "realm", "s", "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
    ["menegroth", "Menegroth", "city", "s", "The Thousand Caves — Thingol's city inside the hills of Doriath, carved by Dwarves, lit with starlight crystals, and holding a Silmaril in its treasury at the end."],
    ["nargothrond", "Nargothrond", "city", "s", "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
    ["narog", "Narog", "river", "s", "The river that ran through the eastern mountains of Beleriand north to the Sea, its name remembered chiefly because of Nargothrond, Finrod's hidden realm in its clefts and hollows (*The Silmarillion*, \"Of Nargothrond\"). Its valley was also a road into the city: when Glaurung came up the river from the south and the dam was broken, the clefts were drowned and Nargothrond was lost to the water it had sheltered (*The Silmarillion*, \"The Fall of Nargothrond\"). In the tale of *The Children of Húrin*, Túrin crosses the Ford of the Narog, where Eöl the Dark Elf kept his dim halls and watch-fires; and on the Ford their company first saw the shape of the doom that followed them."],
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
    ["nogrod", "Nogrod", "city", "s", "One of the two great Dwarf-cities of the Blue Mountains, twin to [[belegost]] (*The Silmarillion*, \"Of Doriath\"). Its folk, quarrelsome with the Elves, came into Doriath to trade and sowed the feud that ended the realm: over the Nauglamír, the mail of stars that [[thingol]] asked them to make to match his Silmaril, the Dwarves broke the law of the king, slew the watch, and fled with the Silmaril — the crime that broke the kingdom."],
    ["belegost", "Belegost", "city", "s", "The twin Dwarf-city of [[nogrod]] in the Blue Mountains, home of the house of [[azaghal]] the eldest of the Seven Fathers. When the enmity of Dwarves and Elves burst into open war over the Blue Mountains, Belegost's folk marched on the side of the Noldor, and it was with their aid that the last great Worm, [[glaurung]], was at last brought down (*The Silmarillion*)."],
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
    ["khand", "Khand", "region", "l", "The south-eastern land of the Variags, a horseman people who rode out of the East's long silence to serve Mordor. They allied with the Wainriders and the men of Near Harad in the Year 1951 of the Third Age, crushing King Ondoher and his sons at the Morannon and nearly destroying Gondor; a southern army of the House of [[aragorn]]'s line drove them back. At the Pelennor Fields they fought alongside Easterlings and Southrons, and broke before the Rohirrim's charge. When Barad-dûr fell, the Variags made peace with King Elessar, [[aragorn]] himself, and kept it — as far east as his writ ran, which was never as far as their maps claimed (*The Lord of the Rings*, Appendix B, \"The Kings of Gondor\")."],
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
    "ered-luin", "nogrod", "belegost", "narog",
  ],
  // The island of Númenor gets one heading, never two: the session-02 pack
  // files the island's provinces under the same key, and the two lists are
  // unioned, so the hand-written places below keep their place under it.
  "Númenor (Westernesse)": ["numenor", "oromet"],
  "Harad, Khand & Rhûn": ["harad", "far-harad", "khand", "rhun"],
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
    "gondor", "minas-tirith", "osgiliath", "ithilien",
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

**1. The Hobbit.** A children's book in the best sense: a cosy start, one dragon, one ring nobody understands yet. It teaches you the world's basics — wizards, dwarves, elves, goblins — while staying small and warm. Read it first. It is short.

**2. The Lord of the Rings.** The masterpiece, and a direct sequel to The Hobbit. Six books in three volumes: The Fellowship of the Ring, The Two Towers, The Return of the King. Do not stop at the movies' ending — the books have a sixth of their length still to go, and the last chapter is the point of everything.

**3. The Silmarillion.** The deep lore: the creation of the world, the gods, the First Age of heroes like Fëanor, Lúthien and Húrin. It reads more like myth than novel — chapters, not scenes. Most people fail on the first try and succeed on the second. Start with the chapter 'Of Beren and Lúthien' or 'Of Túrin Turambar' if the early chapters feel slow; they are the most novel-like.

After that: Unfinished Tales (more depth on Númenor and the First Age), and The Children of Húrin as a standalone book.

**One warning:** this guide is written to be spoiler-gentle, but the fight arena is not. Play it after reading, or accept that some duels will tell you who dies.`
  },
  {
    slug: "the-three-ages",
    title: "The Three Ages, In One Page",
    kicker: "the whole history, briefly",
    body: `Tolkien's history is enormous, but the frame is simple.

**Before the sun and moon:** the world is made. The gods dwell in Valinor; the Two Trees light the age. Morgoth, the first Dark Lord, destroys the Trees with the spider Ungoliant and steals the Silmarils — three jewels of that lost light.

**Years of the Trees in Middle-earth:** the Elves who rebel leave paradise to pursue Morgoth. This is The Silmarillion's heart: Fëanor's oath, Lúthien and Beren, the hidden cities of Gondolin and Nargothrond, the dragon Glaurung, and the drowning of Beleriand at the war's end.

**The Second Age:** Morgoth is gone; his lieutenant Sauron rises. In the west, the island of Númenor grows mighty and drowns in pride. In Middle-earth, Elves and Sauron forge the Rings of Power — and Sauron makes the One Ring to rule them. The Last Alliance of Elves and Men defeats him, but Isildur keeps the Ring, and everything after follows from that choice.

**The Third Age:** three thousand quiet years while the Ring waits. Then a hobbit finds it, a wizard learns what it is, and the story you know begins: The Hobbit is the doorstep, The Lord of the Rings is the house.

Everything in this guide is tagged with where it appears — so you can read about anything here without jumping ahead of the books, mostly.`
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
    body: `Long before the story you know, the Elven-smiths of Eregion — the Gwaith-i-Mírdain — forged rings of power around SA 1500, learning craft and lore from [[sauron]] himself, who came to them in a fair shape and called himself Annatar, the Lord of Gifts (*The Silmarillion*, "Of the Rings of Power and the Third Age"; *The Lord of the Rings*, Appendix B, "The Second Age"). He gave them counsel to make many rings of power, intending to bring them all under one master.

**The Three** were made last, about SA 1590, and in secret by [[celebrimbor|Celebrimbor]] alone, without [[sauron]]'s aid or touch: Narya the Ring of Fire (set with a ruby), Nenya the Ring of Water or Adamant (made of mithril, with a white stone), and Vilya the Ring of Air (of gold, with a blue sapphire — the mightiest of the Three). Because Sauron's hand had never touched them, they were unsullied and made to heal, understand, and preserve rather than to dominate — yet because they were crafted with the lore he had taught, they remained bound to the One (*The Silmarillion*, "Of the Rings of Power and the Third Age"; *The Return of the King*, "The Grey Havens").

**The Seven and the Nine** were made with Sauron's counsel and tainted by his hand. After he seized them in the War of the Elves and Sauron (SA 1693–1697), he distributed them to the other peoples: **Seven** to the Dwarf-lords (though Durin's Folk held that the Ring of Durin III had been given to him directly by the Elven-smiths, not by Sauron — *Appendix A*, III, "Durin's Folk") and **Nine** to lords of mortal Men.

Then, around SA 1600, [[sauron]] returned to Mordor and forged the **One Ring** in the fires of Orodruin, the volcanic mountain of Mount Doom, pouring the greater part of his native power into it (*The Silmarillion*, "Of the Rings of Power and the Third Age"; *The Lord of the Rings*, Appendix B). While he wore it, he could see and bend the thoughts of every other ring-bearer. As soon as he set it on his hand and spoke the Ring-verse, the Elves heard him and perceived his treachery. They took off the Three and hid them; war followed, and in SA 1697 Eregion was laid waste and [[celebrimbor|Celebrimbor]] was slain.

**The Nine** utterly enslaved their bearers. Those Men — mighty kings, sorcerers, and warriors of old, including three great lords of Númenórean race — did not die at their appointed time, but faded into wraiths under the dominion of the One: the Nazgûl, who first appeared in Middle-earth about SA 2251 (*The Silmarillion*, "Of the Rings of Power and the Third Age"; *The Lord of the Rings*, Appendix B). Only one is ever named in Tolkien's writings: Khamûl, the Shadow of the East, second in command (*Unfinished Tales*, "The Hunt for the Ring").

**The Seven** fared otherwise. Dwarves were made hard to master or unmake, and their rings did not turn them into wraiths or grant them unnaturally long lives; instead, they inflamed their desire for gold and treasure, bringing dragons and ruin upon them (*The Silmarillion*, "Of the Rings of Power and the Third Age"; *Appendix A*, III, "Durin's Folk"). Four of the Seven were consumed by dragon-fire, and Sauron recovered the rest. The last was taken from [[thrain-ii|Thráin II]] of Durin's line in TA 2845, when Sauron's servants seized him and imprisoned him in the dungeons of Dol Guldur — where [[gandalf-the-grey|Gandalf]] found him dying five years later (*The Lord of the Rings*, Appendix A, III, "Durin's Folk"; Appendix B).

**The keeping of the Three.** Before Eregion fell, [[celebrimbor|Celebrimbor]] sent Nenya to [[galadriel|Galadriel]] of Lothlórien, and both Narya and Vilya to High King [[gil-galad|Gil-galad]] in Lindon; Gil-galad later entrusted Narya to [[cirdan|Círdan the Shipwright]] at the Grey Havens and Vilya to [[elrond|Elrond]] of Rivendell (*The Lord of the Rings*, Appendix B; *Unfinished Tales*, "The History of Galadriel and Celeborn"). When the Istari arrived from the West about TA 1000, Círdan secretly passed Narya, the Ring of Fire, to [[gandalf-the-grey|Gandalf]], recognizing the greatest spirit among them (*Appendix B*, "The Third Age"). Through the long centuries while the One lay lost after [[isildur|Isildur]]'s fall, the Three quietly kept Lothlórien and Rivendell from the weariness and decay of time.

## The fate of the Rings — spoilers for the ending

**The unmaking.** When the One Ring was finally cast into the fire of Orodruin at the end of the Third Age, its unmaking broke Sauron's power — because it held his own strength set outside himself, undoing it undid him. At that same moment, the power of the Three failed, and what they had long preserved began to fade (*The Return of the King*, "Mount Doom"; "The Grey Havens"; *The Silmarillion*, "Of the Rings of Power and the Third Age"). As [[galadriel|Galadriel]] had foretold in Lothlórien, the Elves faced a bitter choice: if the One survived, they would be laid bare to Sauron; if it fell, their havens would pass into memory (*The Fellowship of the Ring*, "The Mirror of Galadriel").

**The Last Riding.** In TA 3021, the Keepers of the Three — [[elrond|Elrond]], [[galadriel|Galadriel]], and [[gandalf-the-grey|Gandalf]] — took ship from the Grey Havens with the last Ring-bearers and passed over the Sea, bringing the Third Age and the dominion of the Rings to an end (*The Return of the King*, "The Grey Havens"; Appendix B).

**What the books do not say.** Tolkien never names the seven Dwarf-lords who first bore the Seven Rings (aside from the tradition of Durin III), nor eight of the nine Men who became the Nazgûl. Whether the Ring of Durin III really came straight from Celebrimbor rather than through Sauron's hand is reported as the Dwarves' own belief — the narrator never settles it outright.`
  },
  {
    slug: "little-dictionary",
    title: "A Little Dictionary of the Deep Words",
    kicker: "small keys to the deep words",
    body: `The words the tales keep using, in one place. Each is a door; every name here links to its own page. For the full index of every person, place and word in the book, see the Glossary.

**Arda** — the whole world, made by the Valar for the Children of Ilúvatar.
**Valar** — the Powers; the great spirits who shaped Arda and govern it.
**Maia** (plural Maiar) — the lesser spirits who serve the Valar. Sauron, the Balrogs, and the five Wizards are all Maiar.
**Eldar** — the Elves; properly, those who set out on the Great Journey toward the West at the world's beginning.
**Edain** — the Three Houses of Men who were friends of the Elves in the First Age; their descendants are the Dúnedain.
**Dúnedain** — the Men of the West: Númenor's descendants, long-lived and tall, Aragorn's people.
**Númenórean** — of Númenor, the great island-kingdom of Men that drowned.
**Silmarils** — the three jewels Fëanor made, holding the light of the Two Trees. Most of the First Age is fought over them.
**Two Trees** — Telperion the silver and Laurelin the gold, the lights of Valinor before the Sun and Moon.
**Melkor** (Morgoth) — the first Dark Lord; the Vala who marred the world. Sauron was his servant.
**Balrog** — a Maia of fire and shadow corrupted by Morgoth; they were in the host that broke Gondolin, and one woke under Moria.
**Nazgûl** — the Ringwraiths: the nine Men who wore the Nine rings until they faded.
**Istari** — the Wizards: five Maiar sent in the Third Age to counsel and resist Sauron — Gandalf, Saruman, Radagast, and the two who went East.
**Palantír** — the seven seeing-stones, brought out of drowned Númenor by Elendil's folk, by which far-off places could be spied and wills could touch.
**Mithril** — the true-silver of Moria, lighter than a feather and harder than dragon-scale, worth more than gold.
**Half-elven** — the lines in which Elf and Man mingled: Eärendil's children, given the choice of which kindred to belong to.
**Halfling** — the name in Gondor for the hobbits.
**Kinslaying** — the Noldor's first and greatest crime: the slaying of Elf for Elf at Alqualondë, for the swan-ships.
**First Age** — the age of the Silmarils and Beleriand, ended by the War of Wrath.
**Second Age** — Númenor rises and drowns; the rings are made and Sauron falls to the Last Alliance.
**Third Age** — the long watch of the Wizards and the Rings, ending with the War of the Ring.`,
  },
  {
    slug: "white-tree-of-gondor",
    title: "The White Tree of Gondor",
    kicker: "the living sign of the Kings' line",
    body: `The White Tree of Gondor was the living token of the Kings of Gondor, a descendant of Nimloth, the White Tree of Númenor, which in turn was a seedling of Telperion the Silver Tree of Valinor. It stood in the Court of the Fountain before the Tower of Ecthelion in Minas Tirith, and its fortunes were bound to the line of the Kings.

**The line of the Tree** — In the Second Age, [[sauron]] the Deceiver stirred Ar-Pharazôn, the last King of Númenor, to burn Nimloth, the White Tree of Númenor, in the King's Court at Armenelos, and the Tree was set on fire in the court (*The Silmarillion*, "Of the Akallabêth"). But [[isildur]], at great risk, stole a fruit from the Tree before it was burned; from it he grew a seedling. When Númenor drowned, [[isildur]] brought the seedling to Middle-earth and planted it in Minas Ithil, the Tower of the Rising Moon, as a memorial to his brother [[anarion]] (*The Silmarillion*, "Of the Akallabêth"). That Tree was burned when Sauron took Minas Ithil in SA 3429 (the Tale of Years records: "Sauron attacks Gondor, takes Minas Ithil and burns the White Tree"). Isildur escaped down the Anduin with a second seedling, which he planted in Minas Anor, the Tower of the Setting Sun.

**The Third Age chronicle** — The Tree in Minas Anor — later renamed Minas Tirith — flourished for centuries. In TA 1636 the Great Plague took King Telemnar and his children; the White Tree died with him, and King Tarondor planted a seedling in its place (*The Lord of the Rings*, Appendix B, "The Kings of Gondor"). For nearly nine hundred years that Tree stood, until TA 2852 when the Steward Belecthor II died and the Tree died also; no seedling could be found, and the dead Tree was left standing in the Court of the Fountain — a withered token of a kingdom without a King, which stood dead through the stewardships of Turgon, Ecthelion II, and [[denethor-ii]]. At the War of the Ring, [[denethor-ii]] looked at the dead Tree and said: "Even if such a Tree grew, I would not wait for it. My line ends here" (*The Return of the King*, "The Last Debate").

## After the King's return — spoilers for the ending

**The flowering** — When [[aragorn]], the heir of [[isildur]], returned as King Elessar, he went up to the mountain of Mindolluin and found a sapling of the White Tree growing in a hidden hallow on the snows of the mountain, where it had been set by the Kings of old (*The Return of the King*, "The Field of Cormallen"). He brought it down and planted it in the Court of the Fountain; and "it flowered and bore fruit, and the people of Gondor saw it and were glad". The standard of the King bore the White Tree in blossom under a silver crown and seven stars — the token of Elendil, which no Man had borne openly since the Last Alliance.

**What the books do not say** — Whether the Tree on Mindolluin was the direct descendant of the original Nimloth, or a separate planting by the Kings of old, is not told. The fate of the dead Tree that stood so long in the Court — whether it was removed or left as a relic — is likewise unrecorded. The books give no description of the Tree's blossom beyond "it flowered and bore fruit"; whether its flowers were white as Telperion's or golden as Laurelin's is not said.`
  },
  {
    slug: "shire-messenger-service",
    title: "The Shire's Messenger Service",
    kicker: "the Postmaster, the Messengers, and the Watch",
    body: `The Shire had no standing army and no police force in the usual sense. Its old emergency institutions -- the Shire-moot and the Muster of the Shire -- were, the Prologue says, held only in times of emergency, "which no longer occurred" (*The Lord of the Rings*, Prologue, "Of the Ordering of the Shire"). What was left in working order was small: a Thain to stand in for the long-vanished King, a Master of Buckland for the Eastfarthing, and the one elected office, the Mayor of Michel Delving. Under him the whole public service was two bodies, the Messenger Service and the Watch -- and the Messengers were the more numerous, and much the busier of the two.

**The Postmaster.** The Mayor was elected every seven years at the Free Fair on the White Downs, and the mayoralty carried the offices of Postmaster and First Shirriff with it (Prologue, "Of the Ordering of the Shire"). By no means all hobbits were lettered, but those who were "wrote constantly to all their friends (and a selection of their relations) who lived further off than an afternoon's walk" (Prologue). Carrying that steady flood of letters across the four Farthings and out beyond the Shire's borders, as far as [[Bree]], kept the Messengers on the roads all year: the Shire's peace was famous, but its post never stopped.

**The Watch.** The Shirriffs -- the Shire's own word for its police -- were few: twelve in all, three to each Farthing, "more concerned with the strayings of beasts than of people" (Prologue). Their ordinary work was stray livestock and fence-lines. The Watch also faced outward: the Shirriffs who patrolled the borders were called Bounders, and in the last years before the War of the Ring their number had to be greatly increased, for there were "many reports and complaints of strange persons and creatures prowling about the borders, or over them" (Prologue). The Bounders were the first hobbits to see the shape of the coming trouble -- and the last to be believed.

**Why it matters.** A country that elects its postmaster and guards its borders with twelve keepers of stray cows is a real country, not a painted backdrop. The Messenger Service is one of the small, deep-landed details by which Tolkien makes the Shire a place the whole War of the Ring is worth fighting to save: its order is not grand, but it is the hobbits' own, made and kept by themselves. And the Prologue ties those small offices into one: the Mayor of Michel Delving was the Postmaster and the First Shirriff, so the same hobbit who kept the Shire's letters kept its Watch (*The Return of the King*, Prologue, 'Of the Ordering of the Shire').

## After the War -- spoilers for the ending

**The Chief's Shire.** When [[Saruman]] came north, ruined and spiteful, under the name of Sharkey, and his ruffian Men took the Shire over, its small offices were the first casualties (*The Return of the King*, "The Scouring of the Shire"). The Mayor, [[Will Whitfoot]], was arrested and thrown into the Lockholes, the first hobbit to be imprisoned there. The Messenger Service was bent to the Chief's business, and the Watch was ordered about by Men who were no hobbits at all: the Shirriffs sent to bring [[Frodo Baggins]] in were ashamed hobbits doing as they were told, while the borders were held by the Chief's Men.

**The restoration.** After the Battle of [[Bywater]] the Shire set itself back on its own lines, and its old offices mattered again. [[Will Whitfoot]] was let out of the Lockholes; in SR 1427 the Shire chose [[Samwise Gamgee]] as Mayor (*The Lord of the Rings*, Appendix B, "Later events"); and even [[Lobelia Sackville-Baggins]] -- once the least-loved hobbit of [[Hobbiton]] -- had faced the ruffians down with her umbrella, done her own time in the Lockholes, and left her money to help mend what the Chief's Men had broken.

**The three great offices.** The restored Shire kept its old offices, and the Fellowship of the Ring held them: [[samwise-gamgee|Samwise Gamgee]] as Mayor from SR 1427 -- and with the Mayoralty, by the Prologue's account, went the Postmastership and the First Shirriffship, so the hobbit who had carried the Ring's weight kept the Shire's letters and its Watch -- [[meriadoc-brandybuck|Meriadoc Brandybuck]] as Master of Buckland after his father Saradoc's death, and [[peregrin-took|Peregrin Took]] as Thain in his father Paladin's place, the first Thain of that name in the long line of the Tooks of the Smials (*The Return of the King*, Appendix B, 'Later Events Concerning the Members of the Fellowship of the Ring').

**What the books do not say.** No Mayor before Will Whitfoot is named anywhere in the books, and when the Postmastership began is nowhere recorded: the Prologue's brief account of the Shire's offices is the only charter they give, and the Tale of Years is silent on the Service's founding. How many Messengers rode the roads at once -- and whether any letters moved at all under the Chief's Men -- is likewise untold. Tolkien gives the institution, and the Shire's recovery, and leaves the ledgers unwritten; the nearest the books come to the Service's early history is the Prologue's brief survey of the Shire's offices (*The Lord of the Rings*, Prologue, 'Of the Ordering of the Shire').`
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
