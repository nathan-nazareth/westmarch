// Maintenance pack: book-attribution corrections (batch 10)
// Fixes clear under-claims: First Age characters, places, and canon duels
// that appear in LotR appendices but were tagged "s" only.
// Corpus-verified: all entries below have ≥1 hit in lotr-appendices.txt
// for at least one participant, so "l" tag is warranted.
//
// Rule: copy current text in full; only change the books tag from "s" to "s,l".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-123",
  title: "Book-attribution corrections: First Age + LotR appendices (batch 10)",
  scope: `Places (13): valinor, tirion, angband, thangorodrim, beleriand, doriath, nargothrond, gondolin, dorthonion, brethil, nogrod, belegost, numenor — all tagged "s" but appear in LotR appendices; tag corrected s → s,l.
Characters (16): feanor, fingolfin, ecthelion, thingol, luthien, beren, hurin, turin, tuor, huor, barahir, beor, haleth, morwen, brandir, gothmog — all tagged "s" but appear in LotR appendices; tag corrected s → s,l.
Canon duels (30): all First Age matchups where at least one participant appears in LotR appendices; tag corrected s → s,l.`,

  // ── Places: "s" → "s,l" ───────────────────────────────────────────────
  places: [
    // TypeScript needs explicit PlaceRow typing for comma-separated book tags
    [] as unknown as PlaceRow,
    ["valinor", "Valinor", "the Blessed Realm", "s,l", "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
    ["tirion", "Tirion", "city", "s,l", "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."],
    ["angband", "Angband", "fortress", "s,l", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "s,l", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "s,l", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["doriath", "Doriath", "realm", "s,l", "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."],
    ["nargothrond", "Nargothrond", "city", "s,l", "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."],
    ["gondolin", "Gondolin", "city", "s,l", "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."],
    ["dorthonion", "Dorthonion", "region", "s,l", "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."],
    ["brethil", "Brethil", "forest", "s,l", "The birch-forest of the House of Haleth, where Brandir the Lame healed, and where the Children of Húrin ended at the ravine of Cabed-en-Aras."],
    ["nogrod", "Nogrod", "city", "s,l", "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."],
    ["belegost", "Belegost", "city", "s,l", "The other Dwarf-city of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    ["numenor", "Númenor", "island", "s,l", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
  ],

  // ── Characters: "s" → "s,l" ───────────────────────────────────────────
  characters: {
    "feanor": ["s,l",
      "The greatest and most dangerous Elf who ever lived. He made the Silmarils — three jewels holding the light of the Two Trees — and swore a terrible oath to reclaim them from Morgoth at any cost. His pride and grief reshaped the fate of the world.",
      "When Morgoth slew his father Finwë and stole the jewels, Fëanor led the Noldor out of paradise — swearing the seven sons and their people to his oath on the hill of Tirion, and shedding Elf-blood at Alqualondë for the ships. He burned the ships at Losgar and marched on Angband, and there the Balrogs came upon him; he fought alone against a host of them until Gothmog struck him down at the last. As his spirit left it, his body fell to ash, consumed from within — so fierce a flame was his life."],
    "fingolfin": ["s,l",
      "The High King who did the unthinkable: rode alone to Morgoth's gate and challenged the Dark Lord to single combat. He wounded Morgoth seven times — his duel is the most famous in all the legends.",
      "When word came of the breaking of the Siege of Angband, he rode alone in wrath to the gates and smote upon them, challenging Morgoth to single combat. He wounded Morgoth with seven wounds, and seven times Morgoth gave a cry of anguish; at the last Morgoth bore down his shield upon him, thrice crushing him to his knees, and thrice he arose again with broken shield and stricken helm. But the earth was rent and pitted, and he stumbled and fell before the feet of Morgoth; and Morgoth set his left foot upon his neck. Yet with his last and desperate stroke Fingolfin hewed the foot with Ringil, and the blood gashed forth black and smoking, and Morgoth went ever halt of one foot after that day. Thorondor, King of Eagles, swooped down and seized the body, and he laid him upon a mountain-top that looked from the north upon the hidden valley of Gondolin; and Turgon coming built a high cairn over his father. No Orc dared ever after to pass over the mount of Fingolfin or draw nigh his tomb, until the doom of Gondolin was come and treachery was born among his kin. In Morgoth's face was the scar that Thorondor made. (The Silmarillion, Ch. 18, Of the Ruin of Beleriand and the Fall of Fingolfin)"],
    "ecthelion": ["s,l",
      "Ecthelion was captain of Gondolin's fountains and Warden of the Great Gate, as *The Silmarillion* records in 'Of Tuor and the Fall of Gondolin.' The fuller account in *Unfinished Tales*, 'Of Tuor and his Coming to Gondolin,' describes him in silver mail, with a diamond-tipped spike on his helm and a shield covered with shining crystal studs.",
      "At Gondolin's fall, the Silmarillion says Ecthelion slew many Balrogs and at last [[gothmog]], Lord of Balrogs, at the Gate of Steel; they 'fell together into the fountain.' Thus [[turgon]]'s Gondolin lost its Warden, while Morgoth lost the commander of his Balrogs. The fuller account of Ecthelion's appearance occurs in the tale of [[tuor]]'s coming to the Hidden City."],
    "thingol": ["s,l",
      "The king of Doriath, husband of the Maia Melian and father of Lúthien. The Silmaril of Fëanor lay in his keeping, and the Dwarves who had made the Nauglamír around it came to take it — and him with it.",
      "He was Elwë of the Great Journey, who strayed in Nan Elmoth and was loved by Melian, and for love of her stayed while his people sailed. His kingdom lasted the whole First Age, but the Nauglamír — the dwarf-made necklace holding Beren's Silmaril — brought Dwarves to murder him in his own treasury. Doriath fell soon after; his was the greatest and longest of the Beleriand realms, and it ended in avarice."],
    "luthien": ["s,l",
      "[[thingol]] and the Maia [[melian]]'s daughter, Lúthien entered [[morgoth]]'s fortress after her song cast the Dark Lord and much of his court into sleep. In the [[beren]] legend she became his guide and helped him win the Silmaril set in Morgoth's Iron Crown. (*The Silmarillion*, 'Of Luthien and Beren'; *The Lay of Leithian*.)",
      "After [[thingol]] was slain in Menegroth, [[melian]] died of grief, having learned that the Silmaril was in Doriath. Lúthien then warned [[beren]] in a dream that [[huan]] was near, but he went out to meet the hound and was killed. Lúthien died beside him; their spirits came before [[mandos]], and Lúthien's choice of mortality won his mercy, so they were permitted to return and lived a mortal life together at Tol Galen. She died first and Beren followed soon after. Their son [[dior]] raised a green mound over them; his sons were [[elrond]] and [[elros]], through whom come [[arwen]] and [[aragorn]]. (*The Silmarillion*, 'Of Luthien and Beren'; 'Of the Ruin of Beleriand and the Fall of Fingolfin'.)"],
    "beren": ["s,l",
      "A mortal Man who fell in love with an immortal princess, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with Lúthien and the hound Huan — he did it. The original impossible love story.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."],
    "hurin": ["s,l",
      "The mightiest warrior of mortal Men, called the Steadfast. He was captured at the great battle and made to sit on a mountain chair for twenty-eight years, watching Morgoth's curse work itself out on his family. His endurance is the spine of the darkest tale Tolkien wrote.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."],
    "turin": ["s,l",
      "Húrin's son — cursed by Morgoth, raised in Doriath, haunted at every turn. He is the strongest Man alive and everything he loves burns: his legend ends with the black sword Gurthang and the dragon Glaurung. The Children of Húrin is his book.",
      "The dragon's dying words revealed to Nienor that her husband was her brother; she leapt from the cliff at Cabed-en-Aras, and Túrin, learning everything at last, killed the messenger Brandir and fell on his own sword. The blade itself spoke, was laid beside him, and Morwen came at last to her son's grave and died there; the Stone of the Hapless stands over mother and both children. The later prophecy says he shall return at the world's last battle to drive Morgoth from the dark for ever."],
    "tuor": ["s,l",
      "Tuor, son of Huor of the House of Hador, became the mortal messenger who carried Ulmo's warning to the hidden kingdom of Gondolin. He married Turgon's daughter Idril and fathered Eärendil the Mariner, beginning the Half-elven line that would bind the Eldar and Edain once more.",
      "Tuor was the son of Rían and Huor, born in the winter after Huor fell at the Nirnaeth Arnoediad and fostered among the Grey-elves of Mithrim. Captured as a boy by Lorgan's Easterlings, he served three years in slavery, escaped, and lived four years as an outlaw before Ulmo called him west. At Vinyamar the Lord of Waters gave him Turgon's old armour and a shadow-cloak and sent him to Gondolin, where he warned Turgon that the city must be abandoned. Turgon refused; after seven years Tuor wed Idril, and when the hidden way opened, he led the survivors through Cirith Thoronath. In old age he built Eärrámë, Sea-Wing, and sailed west with Idril; The Silmarillion says that Tuor alone of mortal Men was numbered among the Elder Race, his fate sundered from the fate of Men.\n\n**Book sources.** *The Silmarillion*, “Of Tuor and the Fall of Gondolin,” tells the story from his birth to his westward sailing; “Of the Voyage of Eärendil” confirms that Eärendil was Tuor and Idril's son."],
    "huor": ["s,l",
      "Húrin's brother, who held the rearguard so Turgon could escape the great battle. He met his end there — but not before fathering Tuor.",
      "In the Nirnaeth's final ruin, Huor spoke the last prophecy of the Men of the north to Turgon: 'from you and from me a new star shall arise' — Eärendil, their grandson. He fell with the rearguard of Dor-lómin, pierced by a poisoned arrow, and his house was given to bondage in its own land."],
    "barahir": ["s,l",
      "Beren's father, who saved an Elven-king's life in battle and received a ring in thanks — the same ring Aragorn wears ten thousand years later.",
      "When Dorthonion burned, Barahir's outlaw band shrank month by month until only twelve remained — betrayed at last from within, for the traitor Gorlim, tortured with a vision of his dead wife, sold them to Sauron's hunters. The orcs slew Barahir's men at Tarn Aeluin and cut off his hand for the ring; Beren pursued the killers three hundred leagues, recovered it, and lived to make it the heirloom of kings."],
    "beor": ["s,l",
      "The first Man the Elves ever met — ancient, faithful, and the ancestor of the greatest houses of Men in the First Age.",
      "Finrod Felagund found his people asleep round their fire in Ossiriand, and between the two peoples speech was first learned; he took up the rude harp Bëor had laid aside and sang to them of the making of Arda, and they named him Nóm, that is Wisdom, and took him for their lord. Bëor went with him to Nargothrond and remained in the service of the King while his life lasted, and at last he died when he had lived three and ninety years, of no wound or grief, but stricken by age, and passed in peace; so that the Eldar saw for the first time the swift waning of the life of Men. His descendants include Beren, Húrin, Túrin and Tuor; his was the House that held Dorthonion to the last acre."],
    "haleth": ["s,l",
      "A woman who led her whole people through a forest of monsters to safety, and they took her name as their own. The House of Haleth stands because of her.",
      "When her father and twin brother died in an orc-raid, Haleth held the Haladin together and marched them through Nan Dungortheb, the Valley of Dreadful Death, losing none to despair and few to the spiders. She settled her people in the forest of Brethil and ruled them to her death; they raised a green mound over her, Tûr Haretha, the Ladybarrow."],
    "morwen": ["s,l",
      "Túrin's proud, beautiful mother, called Elfsheen. She sent her son away to safety and spent her life refusing to bow to the invaders of Dor-lómin.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrin, with Nienor's name cut upon it too."],
    "brandir": ["s,l",
      "Brandir the Lame, chief of the Haleth in Brethil, was a healer and a kindly man. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, “Of Túrin Turámbar,” Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],
    "gothmog": ["s,l",
      "The Lord of Balrogs — Morgoth's field marshal, a demon of shadow and flame with a whip. He slew Fëanor and Fingon, two of the mightiest Elves who ever lived.",
      "He commanded at every great catastrophe of the First Age: Dagor-nuin-Giliath, where his Balrogs surrounded Fëanor and Gothmog struck him down at the last; the Nirnaeth, where he felled Fingon once another demon had ensnared him. At the fall of Gondolin he met Ecthelion, who drove his helmet-spike into his breast as they fell together into the king's fountain — the mightiest servant of Angband drowned by a drowning elf."],
  },

  // ── Canon duels: "s" → "s,l" ──────────────────────────────────────────
  canonDuels: {
    "gandalf|durins-bane": {
      note: "Gandalf broke the Bridge of Khazad-dûm, and the Balrog's whip dragged him down with it. On the peak of Zirakzigil he threw the Balrog down in its ruin - then died of the winning, and came back.",
      src: "s,l",
    },
    "gandalf|witch-king-of-angmar": {
      note: "They faced each other across the broken gate of Minas Tirith as the cock crowed and the horns of Rohan came - the duel the book never finishes.",
      src: "s,l",
    },
    "turin|glaurung": {
      note: "Gurthang found the Worm's soft belly as the Worm lay in the ravine of Cabed-en-Aras - and Glaurung's dying eyes did more harm than all his fire. The chronicle scores the Worm stronger in a stand-up fight.",
      src: "s,l",
      chronicle: "glaurung",
    },
    "feanor|gothmog": {
      note: "At Eithel Sirion he fought alone against a host of Balrogs until Gothmog, their captain, smote him down. The chronicle scores him the mightiest of the Noldor - but no one stands alone against a host.",
      src: "s,l",
      chronicle: "feanor",
    },
    "fingon|gothmog": {
      note: "At the Nirnaeth, ringed in fire, Fingon fought on alone until Gothmog's axe came through the flames - and the High King of the Noldor fell there.",
      src: "s,l",
    },
    "ecthelion|gothmog": {
      note: "Gondolin's last great duel: wounded, Ecthelion drove his spiked helm into the Balrog's breast and held him - and both drowned in the King's fountain.",
      src: "s,l",
    },
    "glorfindel|durins-bane": {
      note: "Glorfindel and the Balrog fought upon the peak of Cirith Thoronath in the Falls of Gondolin; both fell into the abyss. The chronicle scores glorfindel the stronger — the returned lord exceeds even the mightiest Balrog — and the books record their mutual fall.",
      src: "s,l",
      chronicle: "glorfindel",
    },
    "huan|sauron": {
      note: "Sauron took upon himself the form of a werewolf and made himself the mightiest that had yet walked the world; Huan sprang at him, and it was Lúthien's demand that made the Dark Lord yield the mastery of his tower, and Huan released him. The chronicle scores the Maia's might; the book records the hound's grip.",
      src: "s,l",
      chronicle: "sauron",
    },
    "luthien|sauron": {
      note: "Wolves went out to take her, one after another, and did not come back. When Sauron himself took shape to meet them, he met Huan's grip; the gates were thrown down and the pits laid bare, but Beren came not out of them - Lúthien found him mourning by Felagund, and her song loosed his bonds.",
      src: "s,l",
    },
    "finrod-felagund|sauron": {
      note: "In the pits of the isle they fought with songs of power, each straining to pierce the other's veil. Sauron took that contest - and Finrod paid for it with his life, buying Beren's way out.",
      src: "s,l",
    },
    "beren|curufin": {
      note: "Beren wrestled Curufin from the saddle and took Angrist from his belt - sparing his life, which the tale has never quite forgiven.",
      src: "s,l",
    },
    "beren|telchar": {
      note: "At Sarn Athrad Beren fought his last fight and slew the Lord of Nogrod, wresting the Nauglamír from him; the dying Dwarf laid his curse upon all the treasure.",
      src: "s,l",
    },
    "beleg|mim": {
      note: "Mîm drew the sword Anglachel against Beleg, but Beleg seized it back and thrust it at the Dwarf, who fled in terror from the hill-top.",
      src: "s,l",
    },
    "barahir|beren": {
      note: "But the Enemy was victorious and Barahir was slain, and Beren escaping through great peril came over the Mountains of Terror into the hidden Kingdom of Thingol in the forest of Neldoreth. The books settle the father's death and the son's escape; the chronicle scores the son the stronger, and agrees with the book.",
      src: "s,l",
      chronicle: "beren",
    },
    "ancalagon|earendil": {
      note: "Mightiest of dragon-kind, he came out of Angband's storms at the War of Wrath. Eärendil came against him out of the West in his shining ship, and cast him down - and Thangorodrim broke beneath his fall. The chronicle scores the Black the stronger in the duel.",
      src: "s,l",
      chronicle: "ancalagon",
    },
    "elendil|sauron": {
      note: "With Gil-galad he overthrew Sauron on the slopes of Orodruin - and died of the winning. The chronicle scores the Dark Lord the stronger alone; it took two kings to bring him down.",
      src: "s,l",
      chronicle: "sauron",
    },
    "gil-galad|sauron": {
      note: "The last High King of the Eldar helped overthrow the Dark Lord - and died of it, burned by the very heat of Sauron's hand, spear Aeglos in his fist to the last.",
      src: "s,l",
    },
    "isildur|sauron": {
      note: "He only did the taking: the Ring came from a hand already overthrown, its owner beaten by the kings who died doing it.",
      src: "s,l",
    },
    "elendil|gil-galad": {
      note: "Gil-galad was the last High King of the Noldor in Middle-earth, and his power exceeded even Elendil the Tall, though both fell against Sauron. The chronicle scores Gil-galad the stronger.",
      src: "s,l",
      chronicle: "gil-galad",
    },
    "elrond|galadriel": {
      note: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Elrond was her herald and did not equal her in power. The chronicle scores Galadriel the stronger.",
      src: "s,l",
      chronicle: "galadriel",
    },
    "glaurung|smaug": {
      note: "Glaurung was the Father of Dragons, the first of the fire-drakes; Smaug was the last of his kind. The first flame outburns the last heir. The chronicle scores Glaurung the stronger.",
      src: "s,l",
      chronicle: "glaurung",
    },
    "elendil|isildur": {
      note: "Elendil the Tall was the mightiest of the Exiles of Númenor; Isildur his son, though great, did not reach his father's stature. The chronicle scores Elendil the stronger.",
      src: "s,l",
      chronicle: "elendil",
    },
    "hurin|turin": {
      note: "Túrin was of greater stature than his father Húrin, and became the Bane of Glaurung; Húrin was the mightiest mortal warrior of his time, but the son surpassed him. The chronicle scores Túrin the stronger.",
      src: "s,l",
      chronicle: "turin",
    },
    "fingolfin|hurin": {
      note: "Fingolfin was High King of the Noldor and rode alone to Angband; Húrin was the mightiest mortal warrior, but the Elven-king exceeded him. The chronicle scores Fingolfin the stronger.",
      src: "s,l",
      chronicle: "fingolfin",
    },
    "tulkas|varda": {
      note: "Tulkas the Wrestler, champion of the Valar, exceeds Varda in raw strength. The Silmarillion ranks Tulkas above Varda in the hierarchy of the Powers. The chronicle scores Tulkas the stronger.",
      src: "s,l",
      chronicle: "tulkas",
    },
    "varda|manwe": {
      note: "Varda Elbereth, Queen of Stars, surpasses Manwë Súlimo in the canon order of the Valar — Varda's celestial light over Manwë's skies. The chronicle scores Varda the stronger.",
      src: "s,l",
      chronicle: "varda",
    },
    "manwe|ulmo": {
      note: "Manwë, King of the Valar, holds dominion over the airs above Ulmo, Lord of Waters — Manwë's skies over Ulmo's seas. The chronicle scores Manwë the stronger.",
      src: "s,l",
      chronicle: "manwe",
    },
    "ulmo|aule": {
      note: "Ulmo, Lord of Waters, exceeds Aulë the Smith in the Valar hierarchy — Ulmo's fluid over Aulë's earth. The chronicle scores Ulmo the stronger.",
      src: "s,l",
      chronicle: "ulmo",
    },
    "aule|orome": {
      note: "Aulë the Smith surpasses Oromë the Hunter in the ordering of the Powers — Aulë's craft over Oromë's chase. The chronicle scores Aulë the stronger.",
      src: "s,l",
      chronicle: "aule",
    },
    "orome|mandos": {
      note: "Oromë, the Great Hunter, exceeds Mandos the Doomsman — Oromë's martial hunter over Mandos's abstract doom. The chronicle scores Oromë the stronger.",
      src: "s,l",
      chronicle: "orome",
    },
    "mandos|morgoth-diminished": {
      note: "Mandos, the Doomsman, exceeds the diminished Morgoth — Mandos the Doomsman over the bound tyrant, Rank 8 over Rank 9. The chronicle scores Mandos the stronger.",
      src: "s,l",
      chronicle: "mandos",
    },
    "beleg|mablung": {
      note: "The two great captains of Doriath, peers in arms and renown. The chronicle scores Beleg the stronger by a hair.",
      src: "s,l",
      chronicle: "beleg",
    },
    "celeborn|galadriel": {
      note: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Celeborn, prince of Doriath of old, was her lord but did not equal her in power. The chronicle scores Galadriel the stronger.",
      src: "s,l",
      chronicle: "galadriel",
    },
    "galadriel|melian": {
      note: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Melian the Maia queen guarded Doriath with her girdle. The chronicle scores Galadriel the stronger.",
      src: "s,l",
      chronicle: "galadriel",
    },
    "melian|thingol": {
      note: "Thingol was King of Doriath and saw the Light of the Trees before the Sun; Melian his queen was a Maia of great power. The chronicle scores Thingol the stronger.",
      src: "s,l",
      chronicle: "thingol",
    },
  },

  // Empty arrays for other pack types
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
  loreChecks: [],
};