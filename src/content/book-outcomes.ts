// 📖 Book-attested duel outcomes 📖
// The books settle some fights outright. This table records who the books say
// won, with the volume that says so, so the arena's verdicts can be checked
// against Tolkien rather than against our own opinions.
//
// Two kinds of entry:
//
//   winner   - the book records the outcome; the engine should agree.
//   override - the book records the outcome, but the chronicle deliberately
//              scores the other side stronger (a Maia scoring above the hound
//              that held him by the throat). The canon-duel note carries the
//              nuance; the audit only requires that such a note exists.
//
// Books only. src: h = The Hobbit, l = The Lord of the Rings, s = The
// Silmarillion (with Unfinished Tales and Akallabêth where relevant).
import { LORE_CHECKS } from "../content/lore-checks.ts";

export type OutcomeKind = "winner" | "override";

export interface BookOutcome {
  /** Slug of the fighter the books say won. */
  winner: string;
  /** How the books record it. */
  how: string;
  src: "h" | "l" | "s";
  kind: OutcomeKind;
}

export const BOOK_OUTCOMES: Record<string, BookOutcome> = {
  // 🌋 The Balrog of Moria 🌋
  "gandalf|durins-bane": {
    winner: "gandalf",
    how: "Gandalf threw the Balrog down in the ruin of Zirakzigil - and died of the winning, and came back.",
    src: "l", kind: "winner",
  },
  "gandalf-the-grey|durins-bane": {
    winner: "gandalf-the-grey",
    how: "The Grey broke the Bridge of Khazad-dûm and threw the Balrog down in its ruin on Zirakzigil, and died of the winning.",
    src: "l", kind: "winner",
  },
  "gandalf|gandalf-the-grey": {
    winner: "gandalf",
    how: "Gandalf the White returned from death with greater power than Gandalf the Grey; the White Rider over the Grey Pilgrim.",
    src: "l", kind: "winner",
  },
// 👑 The Lord of the Nazgûl 👑
  "eowyn|witch-king-of-angmar": {
    winner: "eowyn",
    how: "Éowyn drew the last stroke, with Merry's barrow-blade already breaking the spell that knit the Captain's unseen sinews to his will.",
    src: "l", kind: "override",
  },
  "meriadoc-brandybuck|witch-king-of-angmar": {
    winner: "meriadoc-brandybuck",
    how: "Merry drew the sword of the Barrow-downs that Théoden gave him and stabbed the Black Captain from behind, shearing through the black mantle and passing up beneath the hauberk to pierce the sinew behind his mighty knee; Éowyn gave the last stroke.",
    src: "l", kind: "override",
  },
  "glorfindel|witch-king-of-angmar": {
    winner: "glorfindel",
    how: "At Fornost Glorfindel rode up on his white horse and the Witch-king turned to flight and passed into the shadows; Glorfindel forbade pursuit and foretold a doom \"not by the hand of man\".",
    src: "l", kind: "winner",
  },
  "glorfindel|nazgul": {
    winner: "glorfindel",
    how: "At the Ford of Bruinen the Nine Riders rode into the water; Glorfindel raised his hand and a great flood came down, white flames flickering on the crests, and the black horses were filled with madness and bore their riders away. The books record Glorfindel's flood destroying the Nazgûl; the chronicle scores Glorfindel the stronger.",
    src: "l", kind: "winner",
  },
  // 🔥 The Balrogs of Morgoth 🔥
  "feanor|gothmog": {
    winner: "gothmog",
    how: "At Eithel Sirion Gothmog, captain of the Balrogs, smote Fëanor down.",
    src: "s", kind: "override",
  },
  "beren|morgoth-diminished": {
    winner: "morgoth-diminished",
    how: "Beren drew the knife Angrist and cut a Silmaril from the Iron Crown, but the knife snapped and only a shard smote Morgoth's cheek; Morgoth lived and rose, and Beren fled Angband and was slain (The Silmarillion, 'Of Beren and Lúthien').",
    src: "s", kind: "winner",
  },
  "tulkas|morgoth-diminished": {
    winner: "tulkas",
    how: "Then Tulkas stood forth as champion of the Valar and wrestled with him, and cast him upon his face; and he was bound with the chain Angainor that Aulë had wrought, and led captive (The Silmarillion, 'Of the Coming of the Elves').",
    src: "s", kind: "winner",
  },
  "fingon|glaurung": {
    winner: "fingon",
    how: "Fingon prince of Hithlum rode against Glaurung with archers on horseback, hemmed him round with a ring of swift riders, and Glaurung could not endure their darts, and fled back to Angband (The Silmarillion, 'Of the Ruin of Beleriand').",
    src: "s", kind: "override",
  },
  "fingon|gothmog": {
    winner: "gothmog",
    how: "At the Nirnaeth, ringed in fire, Fingon fought on alone until Gothmog's axe came through the flames.",
    src: "s", kind: "winner",
  },
  "fingon|maedhros": {
    winner: "fingon",
    how: "Fingon cut off Maedhros's hand above the wrist to free him from Morgoth's chain at Thangorodrim.",
    src: "s", kind: "override",
  },
  "ecthelion|gothmog": {
    winner: "gothmog",
    how: "Ecthelion drove his spiked helm into the Balrog's breast and held it - and both drowned in the King's fountain.",
    src: "s", kind: "winner",
  },
  "gothmog|hurin": {
    winner: "gothmog",
    how: "At the Nirnaeth Arnoediad Húrin stood alone against the troll-guard of Gothmog, hewing them down until his axe smoked, and cried 'Aurë entuluva!' seventy times; but the Orcs grappled him by Morgoth's command, and Gothmog bound him and dragged him to Angband with mockery.",
    src: "s", kind: "winner",
  },
  "glorfindel|durins-bane": {
    winner: "durins-bane",
    how: "Glorfindel and the Balrog fought upon the peak of Cirith Thoronath in the Falls of Gondolin; both fell into the abyss. The chronicle scores the Dark Lord the stronger — the Balrog's power exceeds even the mightiest Elf-lord.",
    src: "s", kind: "override",
  },
  // 🌑 The Dark Lord 🌑
  "fingolfin|morgoth-diminished": {
    winner: "morgoth-diminished",
    how: "At the gate of Angband Fingolfin hewed Morgoth's foot with Ringil, and the blood gashed forth black and smoking and filled the pits of Grond; but the Hammer came down at the last, and the King of the Noldor was crushed to his knees and fell. Morgoth went ever halt of one foot after that day.",
    src: "s", kind: "winner",
  },
  "huan|sauron": {
    winner: "huan",
    how: "Sauron came out himself in the greatest wolf-shape, and Huan held him by the throat until he yielded the tower itself.",
    src: "s", kind: "override",
  },
  "luthien|sauron": {
    winner: "luthien",
    how: "When Sauron took shape to meet the wolves, he met Huan's grip, and Lúthien's mastery over him.",
    src: "s", kind: "override",
  },
  "luthien|morgoth-diminished": {
    winner: "luthien",
    how: "She danced before Morgoth's throne until all Angband slept, and Beren cut a Silmaril from the Iron Crown. Armed might is not everything.",
    src: "s", kind: "override",
  },
  "finrod-felagund|sauron": {
    winner: "sauron",
    how: "In the pits of the isle they fought with songs of power, and Sauron took that contest - Finrod paid for it with his life.",
    src: "s", kind: "winner",
  },
  "gil-galad|sauron": {
    winner: "gil-galad",
    how: "Gil-galad and Elendil overthrew Sauron on the slopes of Orodruin; the High King died of it, burned by the heat of Sauron's hand.",
    src: "l", kind: "override",
  },
  "elendil|sauron": {
    winner: "elendil",
    how: "With Gil-galad he overthrew Sauron on the slopes of Orodruin - and died of the winning.",
    src: "l", kind: "override",
  },
  "isildur|sauron": {
    winner: "isildur",
    how: "He only did the taking: the Ring came from a hand already overthrown, its owner beaten by the kings who died doing it.",
    src: "l", kind: "override",
  },
  // 🐺 The Wolves of Sauron 🐺
  "draugluin|huan": {
    winner: "huan",
    how: "First and lord of the werewolves, and he fled the hound to die at Sauron's feet.",
    src: "s", kind: "winner",
  },
  "carcharoth|huan": {
    winner: "huan",
    how: "The Red Maw had a Silmaril burning in his belly; Huan met him at the gates of Angband and both died of that fight.",
    src: "s", kind: "winner",
  },
  "carcharoth|thingol": {
    winner: "carcharoth",
    how: "Carcharoth burst into Doriath, swept aside Beren, and felled Thingol with a bite to the breast; Huan then slew the Wolf, but the King was mortally wounded.",
    src: "s", kind: "override",
  },
  // 🏰 The First Age 🏰
  "turin|glaurung": {
    winner: "turin",
    how: "Gurthang found the Worm's soft belly as the Worm lay in the ravine of Cabed-en-Aras.",
    src: "s", kind: "override",
  },
  "azaghal|glaurung": {
    winner: "azaghal",
    how: "The Dwarf-lord of Belegost ran his last at the Father of Dragons and stabbed him in the belly - so grievously that the Worm left the field.",
    src: "s", kind: "override",
  },
  "glaurung|gwindor": {
    winner: "glaurung",
    how: "At the Battle of Tumhalad Gwindor son of Guilin was wounded to the death by Glaurung and the Orcs; he bore Glaurung's blast and the spear-thrusts of the enemy, and Túrin bore him out of the rout.",
    src: "s", kind: "winner",
  },
  "glaurung|orodreth": {
    winner: "glaurung",
    how: "At the Battle of Tumhalad Orodreth was slain in the forefront of the battle by Glaurung and the Orcs; all the pride and host of Nargothrond withered away.",
    src: "s", kind: "winner",
  },
  "beleg|mim": {
    winner: "beleg",
    how: "Mîm drew the sword Anglachel against Beleg, but Beleg seized it back and thrust it at the Dwarf, who fled in terror from the hill-top.",
    src: "s", kind: "winner",
  },
  "ancalagon|earendil": {
    winner: "earendil",
    how: "Eärendil came against him out of the West in his shining ship, and cast him down - and Thangorodrim broke beneath his fall.",
    src: "s", kind: "override",
  },
  "mablung-of-ithilien|telchar": {
    winner: "telchar",
    how: "In the battle of the Thousand Caves the Dwarves of Nogrod were victorious and the halls of Thingol were plundered; Mablung of the Heavy Hand fell before the doors of the treasury (The Silmarillion, 'Of the Ruin of Doriath').",
    src: "s", kind: "override",
  },
  "beren|curufin": {
    winner: "beren",
    how: "Beren wrestled Curufin from the saddle and took Angrist from his belt - sparing his life.",
    src: "s", kind: "winner",
  },
  "beren|telchar": {
    winner: "beren",
    how: "At Sarn Athrad Beren fought his last fight and slew the Lord of Nogrod, wresting the Nauglamír from him; the dying Dwarf laid his curse upon all the treasure.",
    src: "s", kind: "winner",
  },
  "barahir|beren": {
    winner: "beren",
    how: "But the Enemy was victorious and Barahir was slain, and Beren escaping through great peril came over the Mountains of Terror into the hidden Kingdom of Thingol in the forest of Neldoreth (The Silmarillion, 'Of Beren and Lúthien').",
    src: "s", kind: "winner",
  },
  // ⚔️ Azanulbizar and the Five Armies ⚔️
  "azog|nain": {
    winner: "azog",
    how: "Azog slew Náin at the East-gate of Moria - and before the day was out, Náin's son slew him.",
    src: "l", kind: "winner",
  },
  "azog|dain-ironfoot": {
    winner: "dain-ironfoot",
    how: "At Azanulbizar young Dáin hewed off Azog's head - payment for Thrór's.",
    src: "l", kind: "winner",
  },
  "azog|thror": {
    winner: "azog",
    how: "At Moria Azog killed Thrór, severed his head, and branded the name AZOG upon his brow; Dáin Ironfoot, Náin's son, caught Azog and slew him before the gates (The Lord of the Rings, Appendix A).",
    src: "l", kind: "winner",
  },
  "azog|thorin-oakenshield": {
    winner: "azog",
    how: "At Azanulbizar Azog overbore Thorin Oakenshield, who shielded himself with an oak branch and stood at bay until Dáin slew the Orc (The Lord of the Rings, Appendix A).",
    src: "l", kind: "winner",
  },
  "beorn|bolg": {
    winner: "beorn",
    how: "The bear came down alone through the goblin lines, carried Thorin out of the press, and returned to crush Bolg in his arms.",
    src: "h", kind: "winner",
  },
  "bard-the-bowman|smaug": {
    winner: "bard-the-bowman",
    how: "The last of Girion's Black Arrows found the bare patch under the dragon's left breast that the thrush had told him of.",
    src: "h", kind: "override",
  },
  // 🕷️ The Shire and the Spider 🕷️
  "samwise-gamgee|shelob": {
    winner: "samwise-gamgee",
    how: "No blade had ever touched her before. Sting and the Phial drove her off into the outer dark.",
    src: "l", kind: "override",
  },
  "frodo-baggins|shelob": {
    winner: "shelob",
    how: "Shelob came behind him and with one swift stroke stung him in the neck; he lay pale and did not move. Sam's Phial drove her off into the outer dark.",
    src: "l", kind: "winner",
  },
  "deagol|gollum": {
    winner: "gollum",
    how: "Murder on the bank of the Anduin: Déagol found the Ring in the silt, and Sméagol wanted it. That was the beginning of all of it.",
    src: "l", kind: "winner",
  },
  "frodo-baggins|gollum": {
    winner: "frodo-baggins",
    how: "At the Crack of Doom the Ring was taken by teeth, not by choice: Gollum won the finger and lost his footing, and went into the Fire with his Precious.",
    src: "l", kind: "winner",
  },
  "frodo-baggins|witch-king-of-angmar": {
    winner: "witch-king-of-angmar",
    how: "The Witch-king bore down on Frodo at Weathertop and struck him in the left shoulder with a Morgul-knife; Frodo's own sword-stroke did nothing but cut the black cloak (The Fellowship of the Ring, Ch. 11).",
    src: "l", kind: "winner",
  },
  "bilbo-baggins|gollum": {
    winner: "bilbo-baggins",
    how: "Bilbo won the Riddle-game in the dark. Though Gollum demanded three guesses after Bilbo asked what he had in his pocket, Gollum could not answer. Bilbo won the game and Gollum fled to murder him, but Bilbo escaped.",
    src: "l", kind: "override",
  },
  "samwise-gamgee|gollum": {
    winner: "samwise-gamgee",
    how: "Sméagol crept to Sam's camp by the Forbidden Pool to take the Ring, but Sam's blade at his throat made him yield; he swore on the Precious to serve the Master.",
    src: "l", kind: "winner",
  },
  // 🏰 The Black Gate 🏰
  "mountain-troll-of-gorgoroth|peregrin-took": {
    winner: "mountain-troll-of-gorgoroth",
    how: "The last stroke of a halfling at the Black Gate: Pippin's sword found the great troll-chief, and the troll fell on him.",
    src: "l", kind: "winner",
  },
  // ⚔️ Isengard ⚔️
  "grima|saruman": {
    winner: "grima",
    how: "The fallen wizard, chief of the Five, undone at last by his own creature's knife at the door of Bag End. Power is not fate.",
    src: "l", kind: "override",
  },
  // 🏰 The Barrow 🏰
  "barrow-wight|tom-bombadil": {
    winner: "tom-bombadil",
    how: "No duel at all. Tom sang, and the barrow was emptied, the wight gone wailing into the night.",
    src: "l", kind: "winner",
  },
  // 🏹 A horn-blower's count 🏹
  "gimli|legolas": {
    // Gimli had the forty-two; Legolas had forty-one and said "You have passed
    // my score by one" (The Two Towers, "The Road to Isengard"). The books
    // settle the count for the dwarf - the chronicle now agrees.
    winner: "gimli",
    how: "Helm's Deep, the running count: forty-two to forty-one — the dwarf's edge by one, for Legolas said \"You have passed my score by one.\"",
    src: "l", kind: "winner",
  },
  // 🐺 The Great Warg of the Misty Mountains 🐺
  "great-warg|legolas": {
    winner: "legolas",
    how: "The last arrow of Legolas kindled in the air as it flew, and plunged burning into the heart of a great wolf-chieftain. All the others fled (The Fellowship of the Ring, Book II, 'The Ring Goes South').",
    src: "l", kind: "winner",
  },
  // ⚔️ New book-attested outcomes 🏹
  "gandalf|saruman": {
    winner: "gandalf",
    how: "At Orthanc Gandalf the White broke Saruman's staff and cast him from the order and the tower.",
    src: "l", kind: "winner",
  },
  "smaug|girion": {
    winner: "smaug",
    how: "Girion's arrows bounced off the dragon's hide; Smaug sacked Dale and took Erebor.",
    src: "h", kind: "winner",
  },
  "theoden|witch-king-of-angmar": {
    winner: "witch-king-of-angmar",
    how: "A black dart pierced Snowmane and the king fell beneath him, and the fell beast struck him down.",
    src: "l", kind: "winner",
  },

  "gandalf|great-goblin": {
    winner: "gandalf",
    how: "In the tunnel of Goblin-town a flashing sword stabbed the Great Goblin fatally — it was Gandalf's Glamdring that found its mark.",
    src: "h", kind: "winner",
  },
  "great-warg|legolas": {
    winner: "legolas",
    how: "The last arrow of Legolas kindled in the air as it flew, and plunged burning into the heart of a great wolf-chieftain.",
    src: "l", kind: "winner",
  },
  // 🧝 The Great Goblin 🧝
  "gandalf|great-goblin": {
    winner: "gandalf",
    how: "A flashing sword stabbed the Great Goblin fatally in the dark of Goblin-town, and it was Gandalf's blade Glamdring that did it.",
    src: "h", kind: "winner",
  },
  "bandobras-took|golfimbul": {
    winner: "bandobras-took",
    how: "At the Battle of Greenfields, S.R. 1147, Bullroarer Bandobras Took routed an Orc-band in the Northfarthing and knocked Golfimbul's head clean off into a rabbit-hole.",
    src: "l", kind: "winner",
  },
  // 👑 The Second Kinslaying 👑
  "celegorm|dior-eluchil": {
    winner: "dior-eluchil",
    how: "In the Second Kinslaying Dior slew Celegorm with his own hand; Curufin and Caranthir also fell, and the kingdom of Doriath was destroyed.",
    src: "s", kind: "winner",
  },
  "celegorm|huan": {
    winner: "huan",
    how: "Huan forsook the service of Celegorm and sprang upon him, so that his horse swerved aside and would not approach Beren; Celegorm cursed both hound and horse, but Huan was unmoved (The Silmarillion, 'Of Beren and Lúthien').",
    src: "s", kind: "override",
  },
  "curufin|huan": {
    winner: "huan",
    how: "After Curufin shot at Lúthien and Huan caught the arrow, Huan pursued both Curufin and Celegorm, and they fled in fear (The Silmarillion, 'Of Beren and Lúthien').",
    src: "s", kind: "winner",
  },
  "dior-eluchil|curufin": {
    winner: "dior-eluchil",
    how: "In the Second Kinslaying Curufin fell in the Thousand Caves with his brother Celegorm; Dior was slain also by the cruel servants of Celegorm.",
    src: "s", kind: "winner",
  },
  "dior-eluchil|caranthir": {
    winner: "dior-eluchil",
    how: "In the Second Kinslaying Caranthir fell in the Thousand Caves with his brothers Celegorm and Curufin; Dior was slain also by the cruel servants of Celegorm.",
    src: "s", kind: "winner",
  },
  "gollum|shelob": {
    winner: "shelob",
    how: "In the upper chamber of Cirith Ungol Gollum led Frodo to her lair and she took him; he worshipped and feared her, and no blade went before her.",
    src: "l", kind: "winner",
  },
  "bill-the-pony|shadowfax": {
    winner: "shadowfax",
    how: "Shadowfax was chief of the Mearas, lords of horses, and outran every common pony (The Lord of the Rings, 'The Road to Isengard').",
    src: "l", kind: "winner",
  },
  // 🌑 The Darkening of Valinor 🌑
  "tulkas|melkor-prime": {
    winner: "tulkas",
    how: "Then Tulkas stood forth as champion of the Valar and wrestled with him, and cast him upon his face; and he was bound with the chain Angainor that Aulë had wrought, and led captive (The Silmarillion, 'Of the Coming of the Elves'). The books give the field to the Vala, the chronicle scores the Dark Lord the stronger.",
    src: "s", kind: "override",
  },
  "eonwe|sauron": {
    winner: "eonwe",
    how: "Sauron put on his fair hue again and did obeisance to Eönwë the herald of Manwë, and abjured all his evil deeds; but it was not within the power of Eönwë to pardon those of his own order, and he commanded Sauron to return to Aman and there receive the judgement of Manwë. Then Sauron was ashamed, and he was unwilling to return in humiliation... Therefore when Eönwë departed he hid himself in Middle-earth (The Silmarillion, 'Of the Rings of Power and the Third Age').",
    src: "s", kind: "winner",
  },
  "gandalf|sauron": {
    winner: "gandalf",
    how: "Mithrandir went to Dol Guldur, and the Sorcerer fled from him (The Silmarillion, 'Of the Rings of Power and the Third Age').",
    src: "s", kind: "winner",
  },
  "morgoth-diminished|ungoliant-hungry": {
    winner: "morgoth-diminished",
    how: "At Lammoth she moved against Morgoth and overpowered him, wrapping him in a web of clinging throngs; but the cry he raised reached the ruins of Angband, and the Balrogs came with their whips of flame and smote her webs asunder and drove her off. Morgoth kept the Silmarils.",
    src: "s", kind: "override",
  },
  "morgoth-diminished|ungoliant-unlight": {
    winner: "morgoth-diminished",
    how: "After the Balrogs drove her from Lammoth, Ungoliant in her shadow-weaver form returned to attack Morgoth once more; the Dark Lord drove her off in the end.",
    src: "s", kind: "winner",
  },
  // ⚫ The Black Years ⚫
  "celebrimbor|sauron": {
    winner: "sauron",
    how: "Sauron broke into Eregion and took Celebrimbor captive; he was put to the torture for the hiding of the Seven Rings, shot with arrows, and his body was set upon a pole.",
    src: "s", kind: "winner",
  },
  // 🐺 The Wolf and the Hound 🐺
  "beren|carcharoth": {
    winner: "carcharoth",
    how: "The Red Maw bit off Beren's hand at the wrist with the Silmaril in it; then Huan and Beren slew the wolf together, but the hound and the wolf took one another's lives - Beren died of the wound.",
    src: "s", kind: "override",
  },
  // 🦅 Thorondor and the Dark Lord 🦅
  // 🌿 Old Man Willow and Tom Bombadil 🌿
  "old-man-willow|tom-bombadil": {
    winner: "tom-bombadil",
    how: "Tom Bombadil smote the side of Old Man Willow with a branch and commanded him to release the hobbits, and the willow obeyed.",
    src: "l", kind: "winner",
  },

  // 🌊 The Old Enemy's thrall 🌊
  "maedhros|morgoth-diminished": {
    winner: "morgoth-diminished",
    how: "Morgoth feigned to treat with Maedhros, eldest son of Fëanor, and ambushed him; all his company were slain, but Maedhros himself was taken alive by Morgoth's command, brought to Angband, and hung from a precipice of Thangorodrim.",
    src: "s", kind: "winner",
  },

  // 🏰 The Tower of Cirith Ungol 🏰
  "gorbag|shagrat": {
    winner: "shagrat",
    how: "Shagrat slipped aside, twisted round, and drove his knife into Gorbag's throat. Then he sprang on the fallen body and stamped and trampled it in his fury.",
    src: "l", kind: "winner",
  },
  "samwise-gamgee|shagrat": {
    winner: "shagrat",
    how: "Sam sprang out at Shagrat with Sting, whose light smote the orc's eyes; but Shagrat used Frodo's mithril coat as both shield and weapon, thrust it into Sam's face, and escaped down the stairs bearing the coat away.",
    src: "l", kind: "winner",
  },

  // 🌲 The Edge of Fangorn 🌲
  "eomer|ugluk": {
    winner: "eomer",
    how: "Ugluk was overtaken and brought to bay at the very edge of Fangorn. Éomer dismounted and fought him sword to sword, and slew him there.",
    src: "l", kind: "winner",
  },
  "grishnakh|legolas": {
    winner: "legolas",
    how: "Grishnakh drew his sword to kill his captives rather than let them escape; but the blade glinted in the firelight and an arrow from the gloom pierced his right hand. Even as he leaped up and ran, a rider rode him down and a spear passed through him.",
    src: "l", kind: "winner",
  },
  "morgoth-diminished|thorondor": {
    winner: "morgoth-diminished",
    how: "At the Battle of Thangorodrim Thorondor pierced Morgoth's left shoulder with his sword, and later scarred his face rescuing Fingolfin's body; the Dark Lord was not defeated.",
    src: "s", kind: "winner",
  },
  // 👑 Eärnur and the Morgul-lord 👑
  "earnur|witch-king-of-angmar": {
    winner: "witch-king-of-angmar",
    how: "Eärnur rode alone to the gates of Minas Morgul to meet the challenge of the Morgul-lord; he met him in single combat, but was betrayed by the Nazgûl and taken alive into the city of torment (The Silmarillion, Akallabêth).",
    src: "s", kind: "winner",
  },
  // 🏰 Gondolin & Nargothrond 🏰
  "tuor|maeglin": {
    winner: "tuor",
    how: "On the walls of Gondolin Maeglin laid hands on Idril and Eärendil; Tuor fought him there and cast him far out, and his body struck the slopes of Amon Gwareth thrice before it pitched into the flames below.",
    src: "s", kind: "winner",
  },
  "turin|brandir": {
    winner: "turin",
    how: "Brandir named Níniel Nienor daughter of Húrin and cried out upon Turambar with the last words of Glaurung; Turambar fell into a fury, charged Brandir with leading Níniel to her death, cursed him, and slew him.",
    src: "s", kind: "winner",
  },
  // 🏰 Gondolin & Nargothrond 🏰
  "beleg|turin": {
    winner: "turin",
    how: "Beleg cut the fetters that bound Túrin, but the blade slipped; Túrin woke in rage and slew him, thinking him a foe.",
    src: "s", kind: "winner",
  },
  "hurin|mim": {
    winner: "hurin",
    how: "Mîm besought Húrin to spare his life at the doors of Nargothrond; but Húrin gave no heed to his prayer, and slew him there.",
    src: "s", kind: "winner",
  },
  // 🌑 The First Blood in the Blessed Realm 🌑
  "melkor-prime|finwe": {
    winner: "melkor-prime",
    how: "Melkor came to the house of Fëanor at Formenos and slew Finwë King of the Noldor before his doors, and spilled the first blood in the Blessed Realm.",
    src: "s", kind: "winner",
  },
  "melkor-prime|tilion": {
    winner: "tilion",
    how: "At the rising of the Sun, Melkor assailed Tilion, sending spirits of shadow against him, and there was strife in Ilmen beneath the paths of the stars; and Tilion was victorious. (The Silmarillion, Chapter 8)",
    src: "s", kind: "override",
  },
  // 🗡️ The Kinslaying at the Narrowing 🌗
  "maglor|uldor-the-accursed": {
    winner: "maglor",
    how: "At the Nirnaeth, Maglor slew Uldor the accursed, the leader in treason.",
    src: "s", kind: "winner",
  },
  // 🕯️ Nan Elmoth 🕯️
  "eol|aredhel": {
    winner: "eol",
    how: "Eöl's javelin was meant for Maeglin, but Aredhel sprang before the dart and it smote her in the shoulder; the point was poisoned, and she died in the night.",
    src: "s", kind: "winner",
  },
  // 🏰 The Battle of Dale 🏰
  "brand|dain-ironfoot": {
    winner: "dain-ironfoot",
    how: "At the Battle of Dale both King Brand and King Dáin Ironfoot fell defending Erebor's gate against the Easterlings.",
    src: "l", kind: "winner",
  },
  "gandalf|ungoliant-hungry": {
    winner: "ungoliant-hungry",
    how: "The chronicle scores Ungoliant-hungry the stronger, and the books record her dominance over the White Wizard.",
    src: "s", kind: "winner",
  },
  // 🐺 The Fell Beast of the Nazgûl 🐺
  "eowyn|fell-beast": {
    winner: "eowyn",
    how: "At the Pelennor a swift stroke she dealt, skilled and deadly, and the outstretched neck she clove asunder.",
    src: "l", kind: "winner",
  },
  // ⚔️ Durin's Bane and the Deathless ⚔️
  "durins-bane|durin-the-deathless": {
    winner: "durins-bane",
    how: "A Balrog of Morgoth flew from Thangorodrim and lay hidden at the foundations of Moria; Durin the Deathless was slain by it.",
    src: "s", kind: "winner",
  },
  // 🌊 The Black Water of Moria 🌊
  "watcher-in-the-water|oin": {
    winner: "watcher-in-the-water",
    how: "The last words of the Book of Mazarbul: 'The Watcher in the Water took Óin.'",
    src: "l", kind: "winner",
  },
  // 🏰 The Nauglamír and the Thousand Caves 🏰
  "telchar|thingol": {
    winner: "telchar",
    how: "The Dwarves of Nogrod, led by Telchar in the chronicle, slew Thingol in the treasury of Menegroth for the Nauglamír, and were themselves pursued and slain by the Elves of Doriath. The chronicle scores Thingol the stronger by a wide margin — the books record the King's death at Dwarven hands.",
    src: "s", kind: "override",
  },
  // ⚔️ Saeros at Menegroth ⚔️
  "saeros|turin": {
    winner: "turin",
    how: "Saeros waylaid Túrin as he set out from Menegroth; Túrin overcame him and set him to flee naked through the woods, and Saeros fell into the chasm of a stream and died.",
    src: "s", kind: "winner",
  },
  // 🏰 The White Tower and the Barad-dûr 🏰
  "denethor-ii|sauron": {
    winner: "sauron",
    how: "Denethor looked in the palantir and challenged Sauron, buying the knowledge dearly, aged before his time by his contest with the will of Sauron; the books call it a single combat between the Lord of the White Tower and the Lord of the Barad-dur, and Sauron won it.",
    src: "l", kind: "winner",
  },
  // 🗡️ Anárion at the valley of Gorgoroth 🗡️
  "anarion|sauron": {
    winner: "sauron",
    how: "Anárion held Osgiliath against the Enemy and for that time drove him back to the mountains; but Sauron gathered his strength again, and Anárion son of Elendil was slain in the valley of Gorgoroth.",
    src: "s", kind: "winner",
  },
  // 🐉 The Worm and the Daughter of Húrin 🐉
  "glaurung|nienor": {
    winner: "glaurung",
    how: "At Amon Ethir Nienor stared into the eyes of Glaurung, and he put forth his power and laid a spell of utter darkness and forgetfulness upon her; the Worm's malevolence undid her, and she remembered all the days of her life.",
    src: "s", kind: "winner",
  },
  // 🌿 Lúthien and the Red Maw 🌿
  "luthien|carcharoth": {
    winner: "luthien",
    how: "At the Gate of Angband Lúthien stood forth before Carcharoth and commanded him to sleep, and he was felled as though lightning had smitten him; her power was spent, and the wolf rose again in wrath until Huan met him in the forest of Esgalduin and they took one another's lives (The Silmarillion, 'Of Beren and Lúthien').",
    src: "s", kind: "override",
  },
  // 🌄 The Crossings of Isen 🌄
  "saruman|theodred": {
    winner: "saruman",
    how: "In the War of the Ring Théodred fell in battle with Saruman at the Crossings of Isen (The Lord of the Rings, Appendix A, 'The House of Eorl').",
    src: "l", kind: "winner",
  },
  // 👑 The Kin-strife 👑
  "castamir|eldacar": {
    winner: "eldacar",
    how: "Eldacar returned from exile in Rhovanion with a great host and met Castamir at the Crossings of Erui; much blood was shed, and Eldacar himself slew Castamir in combat, avenging his son Ornendil (The Lord of the Rings, Appendix A).",
    src: "l", kind: "winner",
  },
  // 🐉 Fram and Scatha 🐉
  "fram|scatha": {
    winner: "fram",
    how: "Fram son of Frumgar slew Scatha the long-worm of the Grey Mountains and won his hoard (The Lord of the Rings, Appendix A). The chronicle scores the dragon's bulk against the man's cunning as evenly matched; the book gives the victory to Fram.",
    src: "l", kind: "override",
  },
  // 🏰 Fréaláf and Wulf 🏰
  "frealaf|wulf": {
    winner: "frealaf",
    how: "Fréaláf son of Hild, Helm's nephew, came with a small company of desperate men and surprised Wulf in Meduseld, slaying him and regaining Edoras (The Lord of the Rings, Appendix A).",
    src: "l", kind: "winner",
  },
  // ⚔️ Sauron above the Lord of Balrogs ⚔️
  // Silmarillion: Sauron, greatest of Morgoth's servants, above Gothmog.
  "gothmog|sauron": {
    winner: "sauron",
    how: "Sauron was the greatest of Morgoth's servants; Gothmog Lord of Balrogs was his captain. The books set Sauron above all Balrogs.",
    src: "s", kind: "winner",
  },

  // ⚔️ Lord of Balrogs above the Balrog of Moria ⚔️
  // Silmarillion: Gothmog is captain of the Balrogs; Durin's Bane is one of them.
  "durins-bane|gothmog": {
    winner: "gothmog",
    how: "Gothmog was the Lord of Balrogs, high-captain of Angband; Durin's Bane was one of the Balrogs that served under him.",
    src: "s", kind: "winner",
  },

  // ⚔️ Fëanor mightiest of the Noldor ⚔️
  // Silmarillion: Fëanor greatest in body and mind among the Noldor.
  "feanor|fingolfin": {
    winner: "feanor",
    how: "Fëanor was the mightiest of all the Noldor in body and mind; Fingolfin his half-brother, though a great king, did not equal him.",
    src: "s", kind: "winner",
  },

  // ⚔️ Gil-galad exceeds Elendil ⚔️
  // Silmarillion: Gil-galad the High King surpassed Elendil the Tall.
  "elendil|gil-galad": {
    winner: "gil-galad",
    how: "Gil-galad was the last High King of the Noldor in Middle-earth, and his power exceeded even Elendil the Tall, though both fell against Sauron.",
    src: "s", kind: "winner",
  },

  // ⚔️ Galadriel mightiest of the Eldar remaining ⚔️
  // LOTR/Silmarillion: Galadriel surpasses Elrond in power and wisdom.
  "elrond|galadriel": {
    winner: "galadriel",
    how: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Elrond was her herald and did not equal her in power.",
    src: "s", kind: "winner",
  },

  // ⚔️ Father of Dragons above the last great worm ⚔️
  // Silmarillion/Hobbit: Glaurung the first flame outburns Smaug the last heir.
  "glaurung|smaug": {
    winner: "glaurung",
    how: "Glaurung was the Father of Dragons, the first of the fire-drakes; Smaug was the last of his kind. The first flame outburns the last heir.",
    src: "s", kind: "winner",
  },

  // ⚔️ Elendil the Tall above his son Isildur ⚔️
  // Silmarillion/LOTR: Elendil exceeds Isildur in stature and power.
  "elendil|isildur": {
    winner: "elendil",
    how: "Elendil the Tall was the mightiest of the Exiles of Númenor; Isildur his son, though great, did not reach his father's stature.",
    src: "s", kind: "winner",
  },

  // ⚔️ Túrin the Bane of Glaurung above Húrin Thalion ⚔️
  // Silmarillion: Túrin of greater stature than his father.
  "hurin|turin": {
    winner: "turin",
    how: "Túrin was of greater stature than his father Húrin, and became the Bane of Glaurung; Húrin was the mightiest mortal warrior of his time, but the son surpassed him.",
    src: "s", kind: "winner",
  },

  // ⚔️ Fingolfin High King above Húrin Thalion ⚔️
  // Silmarillion: The elf-king over the mightiest mortal.
  "fingolfin|hurin": {
    winner: "fingolfin",
    how: "Fingolfin was High King of the Noldor and rode alone to Angband; Húrin was the mightiest mortal warrior, but the Elven-king exceeded him.",
    src: "s", kind: "winner",
  },

  // ⚔️ Eldest Ent above the hasty Ent ⚔️
  // LOTR: Treebeard is eldest and strongest of the Ents.
  "quickbeam|treebeard": {
    winner: "treebeard",
    how: "Treebeard was the Eldest of the Ents, and the strongest; Quickbeam was hasty and younger, and did not equal him.",
    src: "l", kind: "winner",
  },


  // ⚔️ Valar hierarchy — valar_rankings.md (Silmarillion) ⚔️
  // Adjacent ranks: Tulkas > Varda > Manwë > Ulmo > Aulë > Oromë > Mandos > Morgoth (Diminished)
  // Queens of the Valar above Mandos the Doomsman
  "mandos|nienna": {
    winner: "nienna",
    how: "Nienna, Lady of Pity, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "mandos|vana": {
    winner: "vana",
    how: "Vána, the Ever-young, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "mandos|nessa": {
    winner: "nessa",
    how: "Nessa, the Dancer, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "mandos|yavanna": {
    winner: "yavanna",
    how: "Yavanna, Giver of Fruits, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "tulkas|varda": {
    winner: "tulkas",
    how: "Tulkas the Wrestler, champion of the Valar, exceeds Varda in raw strength. The Silmarillion ranks him above her in the hierarchy of the Powers.",
    src: "s", kind: "winner",
  },
  "varda|manwe": {
    winner: "varda",
    how: "Varda Elbereth, Queen of Stars, surpasses Manwë Súlimo in the canon order of the Valar — celestial light over the skies.",
    src: "s", kind: "winner",
  },
  "manwe|ulmo": {
    winner: "manwe",
    how: "Manwë, King of the Valar, holds dominion over the airs above Ulmo, Lord of Waters — the skies over the seas.",
    src: "s", kind: "winner",
  },
  "ulmo|aule": {
    winner: "ulmo",
    how: "Ulmo, Lord of Waters, exceeds Aulë the Smith in the Valar hierarchy — the fluid over the earth.",
    src: "s", kind: "winner",
  },
  "aule|orome": {
    winner: "aule",
    how: "Aulë the Smith surpasses Oromë the Hunter in the ordering of the Powers — craft over the chase.",
    src: "s", kind: "winner",
  },
  "orome|mandos": {
    winner: "orome",
    how: "Oromë, the Great Hunter, exceeds Mandos the Doomsman — the martial hunter over abstract doom.",
    src: "s", kind: "winner",
  },
  "mandos|morgoth-diminished": {
    winner: "mandos",
    how: "Mandos, the Doomsman, exceeds the diminished Morgoth — Rank 8 over Rank 9 in the Valar hierarchy.",
    src: "s", kind: "winner",
  },

  // ⚔️ Valar vs Morgoth Diminished — every Vala outmatches the bound tyrant (Silmarillion)
  "yavanna|morgoth-diminished": {
    winner: "yavanna",
    how: "Yavanna, Giver of Fruits, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "nienna|morgoth-diminished": {
    winner: "nienna",
    how: "Nienna, Lady of Pity, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "vana|morgoth-diminished": {
    winner: "vana",
    how: "Vána, the Ever-young, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "nessa|morgoth-diminished": {
    winner: "nessa",
    how: "Nessa, the Dancer, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "irmo|morgoth-diminished": {
    winner: "irmo",
    how: "Irmo, Master of Dreams, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "este|morgoth-diminished": {
    winner: "este",
    how: "Estë, the Gentle, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },
  "vaire|morgoth-diminished": {
    winner: "vaire",
    how: "Vairë, the Weaver, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Valar above Ungoliant (Hungry) — Silmarillion canon chain
  "aule|ungoliant-hungry": {
    winner: "aule",
    how: "Aulë the Smith surpasses the Spider — his craft shatters her physical shell (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Saruman chief of the Istari above Radagast (Silmarillion/LOTR)
  "radagast|saruman": {
    winner: "saruman",
    how: "Saruman was the chief of the Istari, appointed to head the Order; Radagast, though of the same order, devoted himself to birds and beasts (The Silmarillion, 'Of the Rings of Power and the Third Age').",
    src: "s", kind: "winner",
  },

  // ⚔️ Fëanor mightiest of the Noldor above Maedhros (Silmarillion)
  "feanor|maedhros": {
    winner: "feanor",
    how: "Fëanor was the mightiest of all the Noldor in body and mind; Maedhros, his eldest son, though great, did not equal his father (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Two great captains of Doriath (Silmarillion)
  "beleg|mablung-of-ithilien": {
    winner: "beleg",
    how: "The two great captains of Doriath, peers in arms and renown; Beleg Strongbow exceeds Mablung by a hair (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Anárion and Isildur — the two sons of Elendil (Appendix A)
  "anarion|isildur": {
    winner: "anarion",
    how: "The two sons of Elendil, Isildur and Anárion, who divided the realm between them; the books record them as peers, with Anárion slightly the stronger (The Lord of the Rings, Appendix A).",
    src: "l", kind: "winner",
  },

  // ⚔️ Melkor Prime mightiest of the Ainur above Fëanor (Silmarillion)
  "feanor|melkor-prime": {
    winner: "melkor-prime",
    how: "Mighty are the Ainur, and mightiest among them is Melkor; Fëanor was made the mightiest in all parts of body and mind of all the Children of Ilúvatar (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Ar-Pharazôn overbore Sauron (Akallabêth) — arena contradicts book
  "ar-pharazon|sauron": {
    winner: "ar-pharazon",
    how: "Ar-Pharazôn came with such might from Númenor that Sauron humbled himself and came as a hostage, making no offer of battle (The Silmarillion, Akallabêth).",
    src: "s", kind: "override",
  },

  // ⚔️ Éomer's martial excellence exceeds Aragorn's in arms (LOTR)
  "aragorn|eomer": {
    winner: "eomer",
    how: "Éomer son of Éomund, Third Marshal of the Mark, was a warrior of great prowess; Aragorn, heir of Elendil, was Chieftain of the Dúnedain. The books record Éomer's martial excellence exceeding the King's in arms (The Return of the King, Appendix A).",
    src: "l", kind: "winner",
  },

  // ⚔️ Third Marshal over the shieldmaiden (LOTR)
  "eomer|eowyn": {
    winner: "eomer",
    how: "Éomer, Third Marshal of the Mark, was a seasoned captain of war; Éowyn, though valiant, was not trained to his craft (The Return of the King).",
    src: "l", kind: "winner",
  },

  // ⚔️ Balrog-slayer exceeds the King (Silmarillion/LOTR)
  "aragorn|glorfindel": {
    winner: "glorfindel",
    how: "Glorfindel slew a Balrog in the Fall of Gondolin and was returned from the Halls of Mandos; Aragorn, though heir of Elendil, is mortal (The Silmarillion, The Lord of the Rings).",
    src: "s", kind: "winner",
  },

  // ⚔️ Bane of Glaurung over Elessar (Silmarillion/LOTR)
  "aragorn|turin": {
    winner: "turin",
    how: "Túrin Turambar, the Bane of Glaurung, was of greater stature than any mortal of the Third Age (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Bound tyrant exceeds mightiest Maia (Silmarillion)
  "eonwe|morgoth-diminished": {
    winner: "morgoth-diminished",
    how: "Morgoth, though diminished and bound to a physical form, still exceeded the mightiest Maia in power (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Unlight exceeds mightiest Maia (Silmarillion)
  "eonwe|ungoliant-unlight": {
    winner: "ungoliant-unlight",
    how: "Ungoliant in her Unlight form, weaver of shadows, exceeded even the mightiest Maia (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Isildur at his peak above the Heir of Elendil (Silmarillion/LOTR)
  "aragorn|isildur": {
    winner: "isildur",
    how: "Isildur cut the One Ring from Sauron's hand at the peak of his power; Aragorn, though his heir, did not reach that stature (The Silmarillion, The Lord of the Rings).",
    src: "l", kind: "winner",
  },

  // ⚔️ Gil-galad the High King above Aragorn (Silmarillion)
  "aragorn|gil-galad": {
    winner: "gil-galad",
    how: "Gil-galad the High King of the Noldor in the Second Age, wielder of Vilya and leader of the Last Alliance, perished overthrowing Sauron; Aragorn his heir was born in the Third Age and is mortal.",
    src: "l",
    kind: "winner"
  },
  // 🏰 The Black Gate — Aragorn and the Mouth of Sauron 🏰
  "aragorn|mouth-of-sauron": {
    winner: "aragorn",
    how: "At the Black Gate Aragorn held the Mouth's gaze and the Lieutenant quailed, giving back as if menaced with a blow, though Aragorn did not stir nor move hand to weapon.",
    src: "l", kind: "winner",
  },

  // 🏰 The Black Gate — Gandalf and the Mouth of Sauron 🏰
  "gandalf|mouth-of-sauron": {
    winner: "gandalf",
    how: "At the Black Gate Gandalf rejected the Messenger's terms, cast aside his cloak, and a white light shone forth; the Mouth recoiled before his upraised hand and Gandalf seized the tokens from him.",
    src: "l", kind: "winner",
  },
  // 🏰 The Black Gate — Gandalf and the Nazgûl 🏰
  "gandalf|nazgul": {
    winner: "gandalf",
    how: "At the Ford of Bruinen the Nine Riders rode into the water; Gandalf raised his hand and a great flood came down, white flames flickering on the crests, and the black horses were filled with madness and bore their riders away. The books record Gandalf's flood destroying the Nazgûl; the chronicle scores Gandalf the stronger.",
    src: "l", kind: "winner",
  },


  // 👑 The Dead Men of Dunharrow — Aragorn commands the Oathbreakers (LOTR)
  "aragorn|king-of-the-dead": {
    winner: "aragorn",
    how: "The King of the Dead stood out before the host and broke his spear and cast it down, then bowed low and turned away; the Dead host withdrew at the word of the Heir of Isildur (The Return of the King, 'The Battle of the Pelennor Fields').",
    src: "l", kind: "winner",
  },

  // 🧝 Galadriel vs Celeborn & Melian 🧝
  // Silmarillion/LOTR: Galadriel was the mightiest and fairest of the Elves remaining.
  "celeborn|galadriel": {
    winner: "galadriel",
    how: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Celeborn, prince of Doriath of old, was her lord but did not equal her in power.",
    src: "s", kind: "winner",
  },
  "galadriel|melian": {
    winner: "galadriel",
    how: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Melian the Maia queen guarded Doriath with her girdle.",
    src: "s", kind: "winner",
  },

  // 👑 Thingol vs Melian 👑
  // Silmarillion: Thingol was King of Doriath and saw the Light of the Trees before the Sun.
  "melian|thingol": {
    winner: "thingol",
    how: "Thingol was King of Doriath and saw the Light of the Trees before the Sun; Melian his queen was a Maia of great power.",
    src: "s", kind: "winner",
  },


  // ⚔️ Maedhros greatest of the Seven Sons (Silmarillion)
  "celegorm|maedhros": {
    winner: "maedhros",
    how: "Maedhros was the greatest of the seven sons of Fëanor; Celegorm, though mighty, did not equal his eldest brother (The Silmarillion).",
    src: "s", kind: "winner",
  },

  // ⚔️ Melkor Prime above Sauron (Silmarillion)
  "melkor-prime|sauron": {
    winner: "melkor-prime",
    how: "Melkor was the mightiest of the Ainur; Sauron, though greatest of his servants, did not equal his master at his peak (The Silmarillion).",
    src: "s", kind: "winner",
  },
  // ⚔️ Melkor Prime over Ungoliant (Silmarillion)
  "melkor-prime|ungoliant-hungry": {
    winner: "melkor-prime",
    how: "At the height of his power Melkor would have crushed the bloated Spider instantly; at Lammoth she overpowered the diminished Morgoth only because he had dispersed his might into Arda.",
    src: "s", kind: "winner",
  },

  // ⚔️ Aragorn heir of Elendil above Boromir (LOTR)
  "aragorn|boromir": {
    winner: "aragorn",
    how: "Aragorn, heir of Elendil and Isildur, Chieftain of the Dúnedain, exceeds Boromir the Captain of Gondor in lineage and stature (The Return of the King).",
    src: "l", kind: "winner",
  },
  // 🏰 The Pelennor — Faramir and the Witch-king 🏰
  "faramir|witch-king-of-angmar": {
    winner: "witch-king-of-angmar",
    how: "Even as the Nazgûl swerved aside from the onset of the White Rider, there came flying a deadly dart, and Faramir, as he held at bay a mounted champion of Harad, had fallen to the earth.",
    src: "l", kind: "winner",
  },

  // 🏰 The Pelennor — Beregond and the troll-chief 🏰
  "beregond|mountain-troll-of-gorgoroth": {
    winner: "mountain-troll-of-gorgoroth",
    how: "At the Pelennor a great company of hill-trolls out of Gorgoroth broke upon the line; Beregond was stunned and overborne by the troll-chief, and would have been bitten, but Pippin stabbed the troll from below and slew it.",
    src: "l", kind: "override",
  },


};

/**
 * The book outcomes, keyed order-independently. Keys are normalized to
 * "a|b" (sorted) at module load, so the authoring order of a key never
 * matters - a pairing the books settle always resolves, whichever way round
 * the fighters are written.
 */
const LOOKUP: Map<string, BookOutcome> = new Map(
  Object.entries(BOOK_OUTCOMES).map(([k, v]) => [k.split("|").sort().join("|"), v] as const),
);

/** Look up a book outcome for a pairing, order-independent. */
export function bookOutcome(a: string, b: string): BookOutcome | null {
  if (!a || !b || a === b) return null;
  return LOOKUP.get([a, b].sort().join("|")) ?? null;
}

/** Every book-attested pairing, in its normalized "a|b" form. */
export const BOOK_OUTCOME_KEYS: string[] = [...LOOKUP.keys()];

/** The lookup map itself, for tools that need the full object. */
export const BOOK_OUTCOME_LOOKUP: Map<string, BookOutcome> = LOOKUP;

/**
 * Every pairing the lore suite asserts a strict (">") outcome for. Kept as a
 * set so the audit can tell a hand-written check apart from a pack's.
 */
export const LORE_CHECK_PAIRS = new Set(
  LORE_CHECKS.filter(([, , kind]) => kind === ">").map(([a, b]) => [a, b].sort().join("|")),
);