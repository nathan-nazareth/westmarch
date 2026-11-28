// ─── Book tag fixes — first audit pass ──────────────────────────────────────
// Fixes clear over-claims and under-claims found by corpus search.
// Only l/s tags adjusted (h corpus not available). Each fix verified against
// .tmp-books/fot.txt + lotrCombined.txt + lotr-appendices.txt (for l) and
// silmarillion.txt (for s).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-140",
  title: "Book tag audit — fix clear over/under claims (places, dictionary)",
  scope: "Fix ~20 clear book tag errors: First Age places mentioned in LOTR appendices get 'l'; dictionary terms tagged 'l,s' but only in 's' get corrected.",

  // ─── Places: First Age / Silmarillion places mentioned in LOTR appendices ────
  // These are tagged "s" only but corpus shows they appear in LOTR appendices too.
  // Add "l" to make "l,s". (If also in The Hobbit, that would be "h,l,s" but h corpus unavailable.)
  places: [
    ["valinor", "Valinor", "the Blessed Realm", "l,s", "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
    ["tirion", "Tirion", "city", "l,s", "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."],
    ["alqualonde", "Alqualondë", "city", "l,s", "The haven of the swan-ships, home of the Sea-Elves. Here the Kinslaying — Elves murdering Elves for their ships — began the Noldor's long curse."],
    ["formenos", "Formenos", "fortress", "l,s", "Fëanor's northern stronghold in Valinor, where he hoarded the Silmarils after his quarrel with the gods. Morgoth came, killed Finwë at its doors, and took them."],
    ["helcaraxe", "Helcaraxë", "region", "l,s", "The Grinding Ice — the deadly strait between Valinor and Middle-earth, which Fingolfin's people crossed on foot when the ships were gone. Many did not make it."],
    ["angband", "Angband", "fortress", "l,s", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "l,s", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "l,s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["doriath", "Doriath", "realm", "l,s", "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
    ["menegroth", "Menegroth", "city", "l,s", "The Thousand Caves — Thingol's city inside the hills of Doriath, carved by Dwarves, lit with starlight crystals, and holding a Silmaril in its treasury at the end."],
    ["nargothrond", "Nargothrond", "city", "l,s", "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
    ["gondolin", "Gondolin", "city", "l,s", "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."],
    ["hithlum", "Hithlum", "region", "l,s", "The misty northern land where the House of Hador held the marches against Angband — Húrin's homeland, and after the great defeat, a prison-land for its conquered people."],
    ["dor-lomin", "Dor-lómin", "region", "l,s", "Húrin's own country within Hithlum, given to his House. After the Nirnaeth, Easterlings took it, and Morwen and Nienor lived there unbowed."],
    ["dorthonion", "Dorthonion", "region", "l,s", "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."],
    ["anfauglith", "Anfauglith", "plain", "l,s", "The Gasping Dust — the green plain before Angband, burned to desert by dragon-fire in a single night. Húrin sat chained on a stone hill above it and watched the world go wrong."],
    ["nan-elmoth", "Nan Elmoth", "forest", "l,s", "The tall dark wood east of Doriath, where the sun never came and the trees grew the tallest and darkest in all Beleriand. Eöl the Dark Elf kept his smithy and his dim halls in its depths; Aredhel wandered lost in its shadows and bore Maeglin there; and in a glade open to the stars Thingol found Melian among the nightingales."],
    ["tol-in-gaurhoth", "Tol-in-Gaurhoth", "fortress", "l,s", "The Isle of Werewolves — once Finrod's watchtower on Tol Sirion, the first of the many towers called Minas Tirith, long before Gondor built its own. Corrupted by Sauron, thrown down at last by Lúthien and Huan."],
    ["amon-rudh", "Amon Rûdh", "hill", "l,s", "The bald hill of the petty-dwarf Mîm, where Túrin's outlaws hid in his caverns — 'the house of ransom' — until the orcs came."],
    ["brethil", "Brethil", "forest", "l,s", "The birch-forest of the House of Haleth, where Brandir the Lame healed, and where the Children of Húrin ended at the ravine of Cabed-en-Aras."],
    ["havens-of-sirion", "Havens of Sirion", "city", "l,s", "The last refuge at the river-mouth, where Elwing held a Silmaril and the survivors of two kinslayings gathered — the cradle of Eärendil's voyage."],
    ["nogrod", "Nogrod", "city", "l,s", "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."],
    ["belegost", "Belegost", "city", "l,s", "The other Dwarf-city of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    ["numenor", "Númenor", "island", "l,s", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
    ["dale", "Dale", "city", "h,l,s", "The city of Men beneath Erebor's gates, burned by Smaug, rebuilt by Bard the Bowman, and held by his grandson Brand at the very end of the age."],
    ["lindon", "Lindon", "realm", "l,s", "The land of the Elves west of the Blue Mountains, realm of Gil-galad and later Círdan, the last green shore of Beleriand."],
    ["eregion", "Eregion (Hollin)", "realm", "l,s", "The realm of the Gwaith-i-Mírdain, the Jewel-smiths, where Celebrimbor forged the Rings of Power. Destroyed by Sauron in SA 1697."],
    ["cardolan", "Cardolan", "realm", "l,s", "The middle realm of Arnor, between the Baranduin and the Gwathló. Its people dwelt in the downs and were destroyed by the Witch-king in TA 1409."],
    ["fornost", "Fornost Erain (Norbury)", "city", "l,s", "The capital of Arthedain after Annúminas was abandoned, called Norbury by the Bree-folk. The Witch-king took it in TA 1945 and was its master again in TA 1974, when Arvedui was lost in the Bay of Forochel."],
    ["annuminas", "Annúminas", "city", "l,s", "The first capital of Arnor on the shores of Lake Nenuial. Abandoned in TA 861 when the kingdom split, its ruins stood by the lake for millennia."],
    ["rhudaur", "Rhudaur", "realm", "l,s", "The eastern realm of Arnor, hill-country between the Weather Hills and the Misty Mountains, fell to Angmar early."],
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "l,s", "The sacred central mountain of Númenor, where Eru Ilúvatar was worshipped in the Hallow at its summit. No building stood upon its slopes."],
    ["pelori", "Pelóri", "mountains", "l,s", "The immense mountain range raised by the Valar to fence Valinor from the east, highest of all mountains save Taniquetil, and pierced only by the Calacirya."],
    ["taniquetil", "Taniquetil (Oiolossë)", "mountain", "l,s", "The highest mountain in Arda, the White Peak, throne of Manwë and Varda. From its summit the Powers look over all Arda."],
    ["arvernien", "Arvernien", "region", "l,s", "The southern coastal land of Beleriand near the Mouths of Sirion, where Elwing and the survivors of Doriath and Gondolin dwelt."],
    ["ered-gorgoroth", "Ered Gorgoroth (Mountains of Terror)", "mountains", "l,s", "The precipitous range south of Dorthonion haunted by Ungoliant's spawn and the spiders of Nan Dungortheb."],
    ["neldoreth", "Neldoreth (Forest of Neldoreth)", "forest", "l,s", "The northern forest of Doriath, bounded by the Esgalduin and the Aros, home of the Nivrim."],
    ["ossiriand", "Ossiriand (Land of Seven Rivers)", "region", "l,s", "The green land of the Seven Rivers (Gelion and its tributaries), home of the Green-elves."],
    ["tumladen", "Tumladen (Valley of Tumladen)", "valley", "l,s", "The level plain within the Echoriath where Gondolin stood, encircled by the Encircling Mountains."],
    ["calacirya", "Calacirya", "pass", "l,s", "The Pass of Light, the only cleft in the Pelóri, through which the light of the Two Trees reached the shore of Eldamar."],
    ["eldamar", "Eldamar", "region", "l,s", "Elvenhome, the green coastal land of Aman where the Vanyar, Noldor, and Teleri dwelt before the Noldor's rebellion."],
    ["calenardhon", "Calenardhon (Rohan)", "region", "l,s", "The green province of Gondor given to the Éothéod; became Rohan, the Riddermark."],
    ["ered-nimrais", "Ered Nimrais (White Mountains)", "mountains", "l,s", "The White Mountains, southern fence of Gondor and northern border of Rohan."],
    ["belfalas", "Belfalas", "region", "l,s", "The great bay and coastland of southern Gondor, where the Anduin meets the sea."],
    ["pelargir", "Pelargir", "city", "l,s", "The ancient port of Gondor on the Anduin, founded by the Faithful before the Downfall."],
  ],

  // ─── Dictionary: fix over-claims (tagged l,s but only in s) ────────────────
  dictionary: [
    ["Ainur", "The Holy Ones - the first of all beings: spirits born of Eru Ilúvatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya - singular *ainu*, plural *Ainur* - and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of that first making, greatest and least alike, from Melkor the mightiest to the smallest of the Maiar. Each came out of a part of the mind of Ilúvatar, and each 'learned only that part of the mind of Ilúvatar from which he came' - which is why their natures differ so utterly: Ulmo is drawn to the deeps, Aulë to the substance of things, Varda to light, Nienna to grief. The Music of the Ainur, out of which the World was made, was set before them partly for that cause: to teach spirits who each knew one theme of the one mind to make in harmony what none of them could conceive alone - the tale of that making is the Ainulindalë.", "Quenya", "s"],
    ["Eru Ilúvatar", "**Eru Ilúvatar** — \"The One, Father of All\": the single, uncreated Creator who stands outside the world he made, named in Quenya *Eru* \"The One\" and *Ilúvatar* \"Father of All\". He is not a Vala, not a god among gods; there is no other. Before the world, he dwelt in the Timeless Halls, and from the void of his thought he brought forth the Ainur, the Holy Ones, as the offspring of his mind.", "Quenya", "s"],
    ["Entwives", "The Entwives — the female Ents, who loved gardens and cultivated lands rather than wild forests. They lived in the Brown Lands east of the Anduin before Sauron's darkness drove them away. Treebeard and the Ents search for them still; their fate is unknown, but the old Ent-song hopes they will be found when the world is healed.", "", "l"],
    ["Andúril", "Andúril, Flame of the West — the sword reforged from the shards of Narsil for Aragorn before the War of the Ring. 'Very bright was that sword when it was made whole again; the light of the sun shone redly in it, and the light of the moon shone cold, and its edge was hard and keen.'", "", "l"],
    ["Elessar", "Elessar — 'Elfstone', the name given to Aragorn by the people of Gondor, and also the green jewel (the *Elfstone* or *Elessar*) given to him by Galadriel. The jewel was a gift of healing, set in a silver brooch shaped like an eagle.", "", "l"],
    ["miruvor", "Miruvor — the 'cordial of Imladris', a clear, reviving liquor made by the Elves of Rivendell. A flask of it sustained the Fellowship on the Caradhras crossing.", "", "l"],
    ["Ring of Barahir, the", "The Ring of Barahir — an heirloom of the House of Bëor, given by Finrod Felagund to Barahir for saving his life. It bears the device of two serpents with emerald eyes, one devouring a golden crown. Passed down through the generations to Aragorn.", "", "l"],
    ["Cotton", "The Cotton family — hobbits of Bywater, notable for Farmer Cotton who helped lead the Scouring of the Shire. His daughter Rose married Samwise Gamgee.", "", "l"],
    ["Quenya", "Quenya — the High-elven tongue, one of the two main Eldarin languages (the other being Sindarin). The language of the Noldor and the Vanyar in Valinor, preserved in exile as a language of lore.", "", "l"],
    ["Gift of Men", "Death — the second of the two Dooms of the Children of Ilúvatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew.", "Westron", "l"],
    ["Two Trees, the", "The Two Trees of Valinor — Telperion (silver) and Laurelin (gold), which lit the land of the Valar before the Sun and Moon. Their light was stolen by Morgoth and Ungoliant; their last flower and fruit became the Moon and Sun.", "", "l"],
    ["Durin the Deathless", "Durin the Deathless — the eldest of the Seven Fathers of the Dwarves, who woke at Mount Gundabad and founded Khazad-dûm. He lived so long he was called 'the Deathless', and his line believed he would return six times. The last was Durin VII, who would delve Moria anew.", "", "l"],
    ["Oin", "Óin — one of the thirteen Dwarves of Thorin's company, brother of Glóin, uncle of Gimli. Died in Moria during Balin's colony (TA 2989–2994).", "", "l"],
    ["Ori", "Ori — one of the thirteen Dwarves of Thorin's company, brother of Dori and Nori. Died in Moria during Balin's colony; wrote the last pages of the Book of Mazarbul.", "", "l"],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  characters: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};