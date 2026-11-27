// Book-tag corrections (batch 1)
// Verified against corpus grep: places and characters that appear in both
// The Silmarillion and The Lord of the Rings (appendices/main text) but
// were tagged only 's', or tagged 'l' but appear only in Silmarillion/UT.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-104",
  title: "Book-tag corrections: places and characters (batch 1)",
  scope: "Fix clear under-claims (missing 'l' for Silmarillion places/people named in LotR appendices) and over-claims (wrong 'l' for Silmarillion-only entries).",

  // Places: add 'l' where the place is named in LotR appendices/text
  places: [
    ["helcaraxe", "Helcaraxë", "region", "l,s", "The Grinding Ice — the deadly strait between Valinor and Middle-earth, which Fingolfin's people crossed on foot when the ships were gone. Many did not make it."],
    ["angband", "Angband", "fortress", "l,s", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "l,s", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "l,s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["doriath", "Doriath", "realm", "l,s", "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
    ["nargothrond", "Nargothrond", "city", "l,s", "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
    ["gondolin", "Gondolin", "city", "l,s", "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."],
    ["dorthonion", "Dorthonion", "region", "l,s", "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."],
    ["nogrod", "Nogrod", "city", "l,s", "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."],
    ["belegost", "Belegost", "city", "l,s", "The other Dwarf-city of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    ["numenor", "Númenor", "island", "l,s", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
    ["taniquetil", "Taniquetil (Oiolossë)", "mountain", "l,s", "The highest mountain of the world, where Manwë and Varda dwell. Its peak looks out over the sea to the shores of Middle-earth."],
    ["arvernien", "Arvernien", "region", "l,s", "The coastal land west of Sirion's mouth where Elwing dwelt with the Silmaril, and where Eärendil built his ship Vingilot before sailing to Valinor."],
    ["ered-gorgoroth", "Ered Gorgoroth (Mountains of Terror)", "mountains", "l,s", "The Mountains of Terror north of Doriath, where Ungoliant settled after fleeing the Balrogs and where Eöl the Dark Elf made his home."],
    ["neldoreth", "Neldoreth (Forest of Neldoreth)", "forest", "l,s", "The northern forest of Doriath, bounded by Esgalduin and Aros, where Lúthien danced and where Beren first met her."],
    ["ossiriand", "Ossiriand (Land of Seven Rivers)", "region", "l,s", "The Land of Seven Rivers, Gelion and its tributaries, where the Green-elves dwelt in the protection of Ulmo's waters."],
    ["tumladen", "Tumladen (Valley of Tumladen)", "valley", "l,s", "The hidden valley within the Encircling Mountains where Gondolin stood — a green plain with a hill at its centre, fed by the river Sirion."],
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "l,s", "The sacred mountain at the centre of Númenor, where the Númenóreans worshipped Eru Ilúvatar. From its summit the farsighted could see Tol Eressëa."],
  ],

  // Characters: add 'l' where the character is named in LotR appendices/text
  characters: {
    "morgoth-diminished": ["l,s",
      "The Dark Lord after pouring his power into Arda; bound to a vulnerable physical form, lamish from Fingolfin's duel. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "Morgoth went ever halt of one foot after that day, and the pain of his wounds could not be healed. The Silmarils were lost to him, and he was thrust through the Door of Night at the War of Wrath. His shadow remains in the marred world."],
    "varda": ["l,s",
      "Queen of the Stars; the Elves cry her name in the dark. (*The Silmarillion*, Valaquenta; *The Lord of the Rings*, Fellowship Book II)",
      "She kindled the stars before the Firstborn awoke, and her light is the Elves' chief defence against the Shadow. In the Third Age Frodo invokes her in Shelob's lair: 'Aiya Eärendil elenion ancalima!' — hail Eärendil, brightest of stars, whose light comes from Varda's hallowing."],
    "gothmog": ["l,s",
      "Captain of Balrogs; twice besieged Gondolin. (*The Silmarillion*; *The Lord of the Rings*, Return of the King Book V)",
      "At the Nirnaeth Arnoediad he drove a dark wedge between the Elven-hosts and slew Fingon. In the fall of Gondolin he fought Ecthelion in the King's fountain and both drowned. In the Third Age a lieutenant of Morgul bore his name at the Pelennor Fields."],
    "melian": ["l,s",
      "Queen of Doriath; her girdle of shadow and bewilderment guarded the realm. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "She was a Maia who wed Thingol and bore Lúthien. Her Girdle protected Doriath until she withdrew in grief after Thingol's death. Her line, through Lúthien and Elwing, runs in Elrond, Aragorn and Arwen."],
    "finarfin": ["l,s",
      "The gentlest of Fëanor's kin; stayed in Valinor. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "He ruled the Noldor in Valinor after his brothers left. His daughter Galadriel and son Finrod carried his wisdom to Middle-earth. The house of Finarfin alone of the Noldor was not stained by the Kinslaying."],
    "finrod-felagund": ["l,s",
      "Wrestled Sauron in songs of power; died for Beren in the dark. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "He founded Nargothrond and was the first Elf to meet Men. In the pits of Tol-in-Gaurhoth he sang against Sauron and lost, but bought Beren's escape with his life. Galadriel and Orodreth were his kin."],
    "idril": ["l,s",
      "Wed the mortal Tuor; dug Gondolin's secret way out. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "She was Turgon's daughter and foresaw Gondolin's fall. Her tunnel saved the remnant of her people. Through her son Eärendil the line of the Half-elven began."],
    "ecthelion": ["l,s",
      "Fought Gothmog in the fountain; both went down. (*The Silmarillion*; *The Lord of the Rings*, Fellowship Book II, Return of the King Book V)",
      "Lord of the Fountain, he guarded Gondolin's great gate. At the fall of Gondolin he drove his spiked helm into Gothmog's breast and both drowned. In Minas Tirith the Tower of Ecthelion bears his name."],
    "mablung": ["l,s",
      "Chief huntsman of Thingol; hunted the wolf Carcharoth. (*The Silmarillion*; *The Lord of the Rings*, Two Towers Book IV)",
      "He led the hunt for Carcharoth after the wolf broke the Girdle of Melian. In the Third Age a Ranger of Ithilien bore his name, descended from the same house."],
    "thingol": ["l,s",
      "King of Doriath; saw the Light of the Trees before the Sun; slain by the Dwarves of Nogrod in Menegroth's treasury. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "He met Melian in Nan Elmoth and founded Doriath. His refusal to yield the Silmaril to the sons of Fëanor brought ruin. His line through Lúthien runs in Elrond and Aragorn."],
    "orodreth": ["l,s",
      "Reluctant king of Nargothrond; fell at Tumhalad. (*The Silmarillion*; *The Lord of the Rings*, Appendix A)",
      "He succeeded Finrod but could not hold Nargothrond against Glaurung. His daughter Finduilas was lost at the sack. His line continued in Gil-galad."],
    "ancalagon": ["l,s",
      "The mightiest dragon ever bred, thrown against the gods at the end of the First Age — so vast that when Eärendil cast him down, his fall broke three mountains. (*The Silmarillion*; *The Lord of the Rings*, Fellowship Book II)",
      "He led the winged dragons' final storm against the host of Valinor. Thangorodrim broke beneath his fall. No dragon half his size was ever made again."],
    "thorondor": ["l,s",
      "The ancient king of eagles of the First Age, so vast he nested on the peaks above Gondolin. He scarred Morgoth's own face and carried Fingolfin's body down from the gates of Angband. (*The Silmarillion*; *The Lord of the Rings*, Fellowship Book II)",
      "Three times he served the great: the rescue of Maedhros from Thangorodrim, the bearing of Fingolfin's body, and the carrying of Beren and Lúthien from Angband. His blood ran on in Gwaihir's line."],

    // Over-claims: remove 'l' for Silmarillion/UT-only entries
    "alatar": ["s",
      "Alatar was a Maia whom [[orome]] chose for the errand of the Five Wizards. Alatar brought his friend [[pallando]], and the two went into the East to oppose [[sauron]], never returning to the West. Their fuller story survives only in unfinished and posthumously published writings, which leave their ending uncertain. (*Unfinished Tales*, 'The Istari'; *The Peoples of Middle-earth*, 'Last Writings.')",
      "In the earlier account, Alatar and Pallando journeyed east with Curunír ([[saruman]]) but did not return. Letter 211 records Tolkien's guess that they went east and south as 'missionaries' to enemy-occupied lands, perhaps beginning secret cults or 'magic' traditions that endured beyond Sauron's fall; it does not settle what became of them. In Tolkien's later conception, the two Wizards were called Morinehtar ('Darkness-slayer') and Rómestámo ('East-helper'), and their task was to aid Men rebelling against Melkor-worship, stir rebellion, search for Sauron after his first fall, and weaken and disarray his eastern forces. Tolkien did not securely equate those later names with Alatar and Pallando, and no published account reveals their deaths or final fates. (*Unfinished Tales*, 'The Istari'; Letter 211; *The Peoples of Middle-earth*, 'Last Writings'; *The Nature of Middle-earth*, 'Notes on the Delay of Gil-galad and the Númenóreans.')"],
    "pallando": ["s",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend. (*Unfinished Tales*, 'The Istari')",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."],
    "thuringwethil": ["s",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen. (*The Silmarillion*, 'Of Beren and Lúthien')",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."],
  },
};

export default pack;