// ─── Guide: per-character bane (how each person died) ──────────────────────
//
// BANES holds one line per person whose death the books record. Three rules
// drive the data, mirroring the family sections:
//   • no death recorded        → no entry, and the page shows no Bane line
//   • died of old age          → "old age"
//   • died, manner unrecorded  → "unknown"
// People who sailed to the Blessed Realm while alive (Elrond, Frodo, Gimli…)
// and the deathless Powers get no entry. One direction only — the router
// linkifies the names.
export const BANES: Record<string, string> = {
  // ── The Powers (no bane — they do not die) ──
  // manwe, varda, ulmo, aule, yavanna, mandos, nienna, irmo, este, vaire,
  // tulkas, nessa, orome, vana, eonwe, arien, tilion, osse, uinen, ilmare,
  // salmar, tom-bombadil, goldberry, melkor-prime, morgoth-diminished,
  // sauron, ungoliant-hungry, ungoliant-unlight, radagast, alatar, pallando

  // ── The fallen of the First Age ──
  "miriel-therinde": "died of grief and weariness over the quarrel of the Eldar, and [[feanor]] was born posthumously — the first death among the Eldar; 'The Silmarillion', 'Of Fëanor and the Unrest of the Noldor'",
  finwe: "slain by Melkor's host when it overran Formenos, seat of the High Kings of the Noldor, as the King had long foreseen; his last son [[fingolfin|Fingolfin]] took the crown, and most of the Noldor were driven out of Formenos and settled in Mithrim and Lindon — 'The Silmarillion', 'Of the Coming of the Elves'",
  feanor: "slain on Mizaroth the Hill in the Dagor-nuin-Giliath, where the Balrogs broke upon the king and his banner; his body was carried off by the orcs to the halls of Morgoth, and no tidings of it remained among the dead — 'The Silmarillion', 'Of the Noldor in Beleriand'",
  maedhros: "cast himself into a fiery chasm, the Silmaril burning in his hand, in the end of the ruin of the Dagor Bragollach; his father [[feanor|Fëanor]]'s oath had bound the last of the Silmarils to the hands of his children, and no record remains in the histories of the jewel after the fall of the last heir of Fëanor — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  celegorm: "was among the surviving Sons of [[feanor|Fëanor]] in the Sack of Menegroth, the hour in which [[dior-eluchil|Dior]] fell and the Nauglamír was carried off; the Silmarillion names no clear fate for the younger Sons of Fëanor after that ruin, so his death here stands as 'unknown' — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  caranthir: "slain at Eglarest (the Dagor Bragollach), when his band from Doriath met Sauron's host in Nan Ungol — 'The Silmarillion', 'Of the Ruin of Beleriand'",
  curufin: "the only one of [[feanor|Fëanor]]'s seven sons to escape death at the Nirnaeth Arnoediad, and he went alone to [[nargothrond|Nargothrond]], where in the council of the Eldar his words had weight, for he had dark lore from his long captivity in [[angband|Angband]] and prophesied the dooms that no one wished to hear — 'The Silmarillion', 'Of the Noldor in Beleriand'; the histories record no fate for him after the fall of Nargothrond, so his end stands as unknown",
  amrod: "led the Tethlim, the Teleri who tarried and would not sail; Melkor came forth out of the East and destroyed their camp, and Amrod was slain there - 'The Silmarillion', 'Of the Coming of the Elves'; his brother [[amras|Amras]] fell with him — 'The Silmarillion', 'Of the Coming of the Elves'",
  amras: "slain in the assault on the Mouths of Sirion; his brother [[amrod|Amrod]], lord of the Tethlim, had perished when [[melkor-prime|Melkor]] came forth out of the East and destroyed the camp of the Tethlim, and the histories record no manner of Amras's death beyond that - 'The Silmarillion', 'Of the Coming of the Elves'",
  fingolfin: "rode alone from [[hithlum|Hithlum]] on his horse [[rochallor|Rochallor]] to the gates of [[angband|Angband]], sounded his horn and challenged [[melkor-prime|Morgoth]] to single combat, in the year 455 of the First Age, after the Dagor Bragollach had broken the long Siege; the Dark Lord came forth in black armour, iron-crowned and wielding the hammer [[grond|Grond]], and each time it fell the King leapt aside and wounded him with the sword [[ringil|Ringil]], seven times in all, so that the hosts of Angband fell on their faces in dismay; at the last the hammer crushed his shield and broke the sword beneath him, and Morgoth set his foot upon the fallen King — yet with his last stroke Fingolfin hewed the Dark Lord's foot, and the blood gushed out and filled the pits of Grond; [[thorondor|Thorondor]], King of the Eagles, tore at Morgoth's face until he released the King, and then bore the body away, and the Noldor raised a cairn of stone over it before the gate of Angband and sang a lament for him; the scar of that stroke stayed on Morgoth's foot, and he walked in pain until the end of the First Age, while the High Kingship passed to Fingolfin's son [[fingon|Fingon]] — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  fingon: "slain by Gothmog, Lord of Balrogs, who slew him at the River Gelion in the Nirnaeth Arnoediad — 'The Silmarillion', 'Of the Nirnaeth Arnoediad and the Fall of Gondolin'; his body was carried off to the halls of Morgoth before Fingolfin's lament",
  turgon: "the Lord of [[gondolin|Gondolin]], the Hidden City, was slain as the city fell, standing to its last defence against [[melkor-prime|Morgoth]]'s host that broke through the gates — 'The Silmarillion', 'Of the Fall of Gondolin'",
  aredhel: "Turgon's consort, shot by [[eol|Eöl]]'s poisoned arrow amid [[gondolin|Gondolin]]'s last hours and perished in the city's ruin — 'The Silmarillion', 'Of the Fall of Gondolin'",
  elenwe: "a Vanyarin of the Firstborn, wife of [[finarfin|Finarfin]] the Second of the Eldar, and mother of [[finrod-felagund|Finrod]] and [[elrond|Elrond]]; she perished on the crossing of the Helcaraxë, where the Noldor tarried upon the ice for years, and Finarfin lamented her — 'The Silmarillion', 'Of the Coming of the Elves'",
  aegnor: "a son of [[finarfin|Finarfin]], brother of [[finrod-felagund|Finrod]] and [[angrod|Angrod]], and not a son of [[feanor|Fëanor]]; he was slain in the Dagor Bragollach, the Battle of Sudden Flame, the same ruin in which his brother Angrod fell — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  angrod: "son of [[finarfin|Finarfin]], slain in the Dagor Bragollach, the Battle of Sudden Flame — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  glorfindel: "Captain of [[turgon|Turgon]], Lord of [[gondolin|Gondolin]], he held the city's gate on the day of its fall and bought time for its people to escape by the secret bridge; when most of those who fled perished in the ravine, he lingered in the ruined city and later went east alone, and in the pass of Cirith Thoronath he met a Balrog of [[melkor-prime|Morgoth]] that guarded the stronghold there, and he slew it, but he himself died in the fight; in a later age his spirit was called back to Valinor and he was reborn, and in the Third Age he was named among the mightiest of the Elves of the West — *Unfinished Tales*, 'The Fall of Gondolin'",
  ecthelion: "Captain of the House of the Fountain in [[gondolin|Gondolin]], slain in the Square of the King during the city's fall (F.A. 510) in single combat against Gothmog, Lord of Balrogs — not [[glaurung|Glaurung]], the Father of Dragons, who had already been slain by Túrin years earlier at Cabed-en-Aras (F.A. 499; 'Of Túrin Turambar'). In the Sack of Gondolin, as [[melkor-prime|Morgoth]]'s host pressed into the heart of [[turgon|Turgon]]'s city and [[tuor|Tuor]] fought to hold the retreat, Ecthelion met Gothmog beside the King's Fountain and each slew the other, mirroring the fate of his fellow captain [[glorfindel|Glorfindel]] who later died slaying a Balrog during the flight over the mountains — 'The Silmarillion', 'Of Tuor and the Fall of Gondolin'. In Tolkien's earlier narrative, Ecthelion (with his shield-arm wounded) drove the steel spike of his helm into Gothmog's breast and both fell into the deep basin of the Fountain and drowned — 'The Book of Lost Tales, Part II', 'The Fall of Gondolin'",
  rog: "slain in the fall of Gondolin, in the sack of the city that ended the hidden kingdom of [[turgon|Turgon]] — 'The Silmarillion', 'Of the Fall of Gondolin'",
  elemmakil: "slain in the fall of [[gondolin|Gondolin]], the hidden city of [[turgon|Turgon]], when the host of [[melkor-prime|Morgoth]] broke through its gates — 'The Silmarillion', 'Of the Fall of Gondolin'",
  eol: "put to death by [[turgon|Turgon]]'s judgment, cast down from the walls of [[gondolin|Gondolin]] for the poison-arrow that had killed [[aredhel|Aredhel]] — 'The Silmarillion', 'Of the Fall of Gondolin'",
  maeglin: "the son of [[eol|Eöl]] the Dark Elf and of [[aredhel|Aredhel]] Ar-Feiniel, [[turgon|Turgon]]'s sister — not a son of [[tuor|Tuor]], whose half-elven child by Idril was Eärendil: Maeglin was born in Nan Elmoth, where Eöl held Aredhel with his enchantments, and grew up dark and proud in his father's smithy, a maker of better blades than any in Beleriand; when Aredhel fled with him to [[gondolin|Gondolin]] Eöl pursued them and hurled a javelin that wounded her, and she died of the wound, while Eöl was cast from the walls for it; the son stayed on in the hidden city, a great smith and lord, and never forgave Turgon for refusing him Idril Celebrindal; he strayed beyond the mountains on a hunt, was taken by orcs and brought to [[angband|Angband]], and there, under threat of torment, [[melkor-prime|Morgoth]] bought him with the promise of Idril and the lordship of Gondolin, and he betrayed where the hidden city lay; in the Sack of Gondolin he was seized by [[tuor|Tuor]] and cast from the walls, and fell into the fires below — 'The Silmarillion', 'Of Maeglin'; 'The Silmarillion', 'Of the Fall of Gondolin'; *Unfinished Tales*, 'Of Maeglin'",
  edrahil: "an Elf-lord of the Noldor who was taken captive in the wars of Beleriand and perished in the dungeons of Tol-in-Gaurhoth, the fortress of [[melkor-prime|Morgoth]] in the north-west of Hithlum; the Silmarillion gives no further account of his end — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  gelmir: "son of Guilin and brother of [[gwindor|Gwindor]], of the Noldor of [[finrod-felagund|Finrod]]'s people; he was tortured to death before the trenches of the Dagor Bragollach, the Battle of Sudden Flame — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  "finrod-felagund": "slain by [[sauron|Sauron]] himself, who had become the first wolf of his kind and was called the Lord of the Werewolves; the King had crossed to Tol Sirion to find the King of Men and urge him to aid [[beren|Beren]], but the King would not come, and he lay under Sauron's spell, bound at the foot of the tower of Cirith Ungol, where the wolf crept in by night and slew him — 'The Silmarillion', 'Of Beren and Lúthien'",
  orodreth: "the last King of [[nargothrond|Nargothrond]], who held Eglarest on the island of Tol Sirion, the seat that [[finrod-felagund|Finrod]] had once chosen for his kingdom; in 1695 of the First Age Morgoth's host broke the city, and [[sauron|Sauron]] commanded the orcs that burst through the gates; Orodreth was slain in the Sack of Nargothrond, and the city was burned and robbed, so that Nargothrond passed out of the accounts of the Eldar, while [[elrond|Elrond]] and his brother Elros, sons of Finrod, were carried off to Lindon to dwell with Círdan — 'The Silmarillion', 'Of the Noldor in Beleriand'",
  gwindor: "died of wounds taken at the Nirnaeth Arnoediad, the battle that broke the Noldor of Beleriand; he was of the House of [[finrod-felagund|Finrod]] and a lord of [[nargothrond|Nargothrond]], and he fell in the same war that claimed his lord [[orodreth|Orodreth]] — 'The Silmarillion', 'Of the Noldor in Beleriand'",
  thingol: "slain by the dwarves of Nogrod in his own halls of [[doriath|Menegroth]], over the Nauglamír that [[beren|Beren]] and [[luthien|Lúthien]] had brought back from Angband; the Silmarillion records that the dwarves, who had made the necklace, came to claim it and that Thingol was struck down in the quarrel — 'The Silmarillion', 'Of Beren and Lúthien'",
  mablung: "slain defending the Nauglamír in the sack of [[doriath|Menegroth]], where [[thingol|Thingol]] was also struck down over the necklace — 'The Silmarillion', 'Of Beren and Lúthien'",
  luthien: "died of grief in Doriath after [[beren|Beren]]'s death; having chosen mortality for love of him, she laid down her life in Tol Galen — 'The Silmarillion', 'Of Beren and Lúthien'",
  beren: "slain by the hunters of [[sauron|Sauron]] at the gate of [[angband|Angband]], when [[luthien|Lúthien]] had brought back the Silmaril, and the Ring of Power passed from the wolf's jaws to [[sauron|Sauron]] — the published text names no manner of his death beyond that; *Unfinished Tales*, 'The Gift of Beren', gives the fuller account, and says that after his death Lúthien sought out the Halls of [[mandos|Mandos]] and gave her own life, that he might return among the living for a single season; [[dior-eluchil|Dior]], their son, continued their line in [[doriath|Doriath]] — 'The Silmarillion', 'Of Beren and Lúthien'; 'The Rings of Power'; *Unfinished Tales*, 'The Gift of Beren'",
  "dior-eluchil": "slain by the sons of [[feanor|Fëanor]] in the Sack of [[doriath|Menegroth]], when [[celegorm|Celegorm]] and [[curufin|Curufin]] and their brothers came upon the hall and the Nauglamír was carried off; [[luthien|Lúthien]] and [[beren|Beren]] were already gone from the hall, and their son's death ends the direct line of Elu Thingol in Doriath — 'The Silmarillion', 'Of the Ruin of Beleriand and the Fall of Fingolfin'",
  beleg: "slain by [[glaurung|Glaurung]], whose fire burst upon him as he kept watch at the ford of the River Bruinen when the dragon broke out of [[nargothrond|Nargothrond]] — 'The Silmarillion', 'The Tragedy of Túrin Turambar'; his full tale, including the last hours he spent with [[turin|Túrin]], is told in 'Of Beleg the Halfling' (Unfinished Tales)",
  amdir: "slain at the Nirnaeth Arnoediad, the Battle of Unnumbered Tears, in the same ruin that claimed [[huor|Huor]] and [[hador-lorindol|Hador]] — 'The Silmarillion', 'Of the Fifth Battle: Nirnaeth Arnoediad'",
  "haldir-of-brethil": "Haldir son of Haldan, captain of [[beleg]]'s company when [[turin]] took refuge in Brethil; no clear record of his end remains — the tales say only that he was slain at the Nirnaeth Arnoediad — 'The Silmarillion', 'The Tragedy of Túrin Turambar'",
  morwen: "died at the Stone of the Hapless, worn out by her wanderings, after she had gone far and long seeking her lost children [[turin|Túrin]] and [[nienor|Nienor]] through the wilds of Beleriand; her husband [[hurin|Húrin]] had been held captive by [[melkor-prime|Morgoth]] and the tale of her house ends in her grief — 'The Silmarillion', 'The Tragedy of Túrin Turambar'",
  nienor: "twin sister of [[turin|Turin]] and daughter of [[hurin|Hurin]] and [[morwen|Morwen]]; after she had lost her memory and wedded her own brother unknowing, she came to the cliff at Cabed-en-Aras and leapt into the gorge when she recovered her memory and learned the truth - 'The Silmarillion', 'Of Turin Turambar'",
  turin: "fell upon his sword at Amon Rûdh, when Glaurung's words revealed the doom of him who had fled from Nargothrond; his body and Míriel's were laid at Cabed-en-Aras, and the stream parted round the stone — 'The Silmarillion', 'The Tragedy of Túrin Turambar'",
  finduilas: "Finduilas of Brethil, Elf-maiden of the lord's household of Brethil; when the maid [[niiniel|Níniel]] was taken away and seduced by orcs, the orcs hunted her back across the wild, and Finduilas, who went out to meet them, was cut down and pinned by the orcs upon a tree in the Forest of Brethil, and the old tales kept her death as a warning of the cruelty of the Enemy — *Unfinished Tales*, 'The Hunt of Níniel'; not to be confused with [[finduilas-of-dol-amroth|Finduilas of Dol Amroth]], who faded in the shadow of Minas Tirith",
  huor: "slain at the Nirnaeth Arnoediad, the Battle of Unnumbered Tears, pierced by a venomed arrow while he kept the rearguard; his brother [[hurin|Húrin]] was taken alive by [[melkor-prime|Morgoth]] in the same battle, and Huor's wife [[rian|Rían]] was left with their son [[tuor|Tuor]] — 'The Silmarillion', 'Of the Fifth Battle: Nirnaeth Arnoediad'",
  "hador-lorindol": "Hador Lórindol, the Goldenhead, son of Hathol, and lord of Dor-lómin — the land in the south-west of [[hithlum|Hithlum]] that [[fingolfin|Fingolfin]] granted to his house; he was the tallest of the Edain of his day, and from him the House of Hador took its name. He fell with his son Gundor at the Nirnaeth Arnoediad, standing in the rearguard of [[fingon|Fingon]]'s host after the lines were broken, and the men of Dor-lómin were hewn down around him; his surviving sons [[hurin|Húrin]] and [[huor|Huor]] carried the house on, and through [[tuor|Tuor]] and Eärendil its blood passed to the Half-elven, while his daughter Glóredhel, wife of Haldan of Brethil, was the mother of [[haldir-of-brethil|Haldir]] — 'The Silmarillion', 'Of the Coming of Men into the West'; 'The Silmarillion', 'Of the Fifth Battle: Nirnaeth Arnoediad'",
  barahir: "slain with his outlaw band by Sauron's hunters, betrayed by Gorlim",
  bregolas: "fell in the Dagor Bragollach",
  baragund: "fell in the Dagor Bragollach",
  belegund: "fell in the Dagor Bragollach",
  mim: "the Petty-dwarf of Nogrod, who dwelt in Amon Rûdh with his sons; [[turin|Túrin]] came upon him there, and Mîm was slain in the hold he had made, after the long feud over the Dragon-helm and the hoard of Glaurung — 'The Silmarillion', 'The Tragedy of Túrin Turambar'",
  aerin: "burned in Brodda's hall after Túrin's vengeance",
  hunthor: "struck by a falling stone in the dragon-hunt",
  haldad: "slain in an orc-raid",
  "bor-the-faithful": "slain at the Nirnaeth, fighting Ulfang's treachery",
  "ulfang-the-black": "slain at the Nirnaeth by the sons of Bór",
  saeros: "fled in terror and fell from a high place",
  carcharoth: "Morgoth chose a whelp of Draugluin's kind and fed it with his own hand, breeding the Red Maw to guard the gate of [[angband|Angband]] against [[huan|Huan]]'s coming; when [[beren|Beren]] and [[luthien|Lúthien]] fled from the throne-room with the Silmaril, the Wolf tore the jewel from Beren's cut-off hand, and the holy fire seared its innards and drove it mad, so it burst through [[melian|Melian]]'s Girdle and ran ravaging into [[doriath|Doriath]]; in the Hunting of the Wolf [[huan|Huan]] slew the beast and died of his own doom, and [[mablung|Mablung]] cut the Silmaril open from the Wolf's belly and laid it in Beren's living hand — 'The Silmarillion', 'Of Beren and Lúthien'",
  draugluin: "slain by Huan at Tol Sirion",
  huan: "died of wounds from the wolf-hunt with Carcharoth",
  glaurung: "slain by Túrin's sword in the ravine of Cabed-en-Aras",
  ancalagon: "cast down by Eärendil upon Thangorodrim",
  azaghal: "lord of Belegost in the Blue Mountains, of the line of Dûrin; his Dwarves marched to the field of the Nirnaeth Arnoediad to the aid of the Noldor, and when [[glaurung|Glaurung]] burst upon the battle, Azaghâl pierced the belly of the dragon, and the dragon, wounded, fled in anger, and Azaghâl died crushed beneath his foe; his Dwarves returned to the field, and the enemy let them pass, and they bore their lord away to the Blue Mountains and buried him with honour — 'The Silmarillion', 'Of the Fifth Battle: Nirnaeth Arnoediad'; the wounded dragon was not done with the world, for in later years he was set free by the Enemy and came to [[gondolin|Gondolin]], where he brought its ruin",
  celebrimbor: "slain when [[sauron|Sauron]]'s armies burned Eregion (SA 1697); the books record no manner of his death — the Silmarillion says only 'Eregion was laid waste, and Celebrimbor slain' — 'The Silmarillion', 'Of the Rings of Power and of the Third Age'; of the Three Rings he kept secret, Vilya passed to [[gil-galad|Gil-galad]] and later to [[elrond|Elrond]], Nenya to Galadriel, and Narya was kept by Cirdan until it came to Gandalf in the Third Age",
  "gil-galad": "slain by Sauron's burning hand in the siege of Barad-dûr",

  // ── Númenor, Arnor and Gondor ──
  elros: "old age",
  erendis: "unknown",
  elendil: "fell at the siege of Barad-dûr in TA 3441, in the last days of the Last Alliance, after his host met [[gil-galad]]'s and the two kings' armies first engaged the Enemy in the Dagorlad ('the Battle of the King and the Prince'); the books record no manner of his death — only that his son [[isildur]] survived to claim the Ring of Power at the Ford of the Anduin — Appendix A, 'The Eldar'; 'The Return of the King', 'The Black Phalanx'",
  isildur: "slain by orcs at the Ford of the Anduin (the Gladden Fields), in flight from the fall of Minas Tirith, with his eldest sons; the Ring he had taken at the end of the Last Alliance was lost with him in the river — Appendix A, 'The Kings of Arnor'; Appendix B, 'The Line of Elros'",
  anarion: "the last of the Kings of Arnor to bear the crown, slain with his father [[elendil|Elendil]] in the last Siege of Barad-dûr (T.A. 3441), when the armies of the Last Alliance were broken against Mordor and the Enemy held his tower; the histories give no further account of his death — Appendix A, 'The Kings of the Andúnië and Arthedain'; his Ring of Power was taken from his hand by his brother [[isildur|Isildur]] — 'The Fellowship of the Ring', ch. 3, 'The Shadow of the Past'; Appendix B, 'The Line of Elros'",
  "ar-pharazon": "drowned with his fleet in the ruin of Númenor",
  "tar-miriel": "drowned in the ruin of Númenor",
  eldacar: "old age",
  castamir: "slain by Eldacar",
  earnur: "rode to Minas Morgul against the Witch-king and was never seen again",
  eorl: "died at great age in the Wold, after many battles with the Easterlings, and was buried in the Hoof of the Horse in the middle of the field later called the Pelennor; his son Frumgar succeeded him as King of the Mark, and his line of Kings came down in the fullness of time to [[helm-hammerhand|Helm]] — Appendix A, 'The Rohirrim'",
  fram: "slain by the Dwarves of the [[grey-mountains|Grey Mountains]], who came to claim the hoard of [[scatha|Scatha]] the Worm after Fram had killed her - the dragon had robbed them of their own treasure, and Fram would not yield it, so they fell on him and killed him; from that day the Éothéod and the Dwarves were at enmity, and the [[rohan|Rohirrim]] kept it long after; Fram was the son of Frumgar, who had led the Éothéod north in T.A. 1975 to the upper Anduin between the Misty Mountains and the Ered Mithrin, and he was a great hunter whose name stands first in the king-lists of the Northmen - from his line came [[eorl|Eorl the Young]], who rode south to found [[rohan|Rohan]] - 'The Return of the King', Appendix A, 'The House of Eorl'",
  "helm-hammerhand": "froze to death where he stood at Helm's Deep, in the Long Winter",
  wulf: "slain by Fréaláf in Meduseld",
  theodred: "slain at the Fords of Isen",
  grimbold: "slain at the Fords of Isen",
  hama: "slain defending the gate at Helm's Deep",
  haldir: "slain at the battle of Helm's Deep",
  halbarad: "slain at the Pelennor Fields",
  theoden: "slain at the Battle of the Pelennor Fields",
  forlong: "the Lord of Lossarnach who rode to the aid of [[denethor-ii|Denethor]]'s city at the head of two hundred men — 'So few! Two hundreds, what are they?' — and fell on the Pelennor, alone and unhorsed: 'The axes hewed Forlong' — 'The Return of the King', 'The Battle of the Pelennor Fields'; the song of the Mounds of Mundburg mourns him by name: 'nor Forlong the old to the flowering vales ever' — Appendix B",
  "denethor-ii": "burned himself on a pyre in Rath Dínen",
  boromir: "slain by the Uruk-hai at Amon Hen",
  aragorn: "old age",
  eomer: "old age",
  "finduilas-of-dol-amroth": "faded in the shadow of Minas Tirith",
  girion: "slain by Smaug's fire when Dale burned",
  brand: "slain defending Dale in the War of the Ring",

  // ── The Wise and the fell ──
  gandalf: "fell with [[durins-bane|Durin's Bane]] after the Fellowship's flight across the Bridge of Khazad-dûm: alone on the bridge he stood against the Balrog, and the two went down together into the abyss beneath the halls — 'The Fellowship of the Ring', Book II, ch. 5, 'The Bridge of Khazad-dûm'; the fight went on down in the dark and up to a peak of fire high in the Misty Mountains, a peak the published text never names, and there, on the seventeenth of the Third Month, he cast the Balrog down and was cast down also — and returned clothed in white as Gandalf the White — 'The Two Towers', Book III, ch. 5, 'The White Rider'",
  "gandalf-the-grey": "fell with [[durins-bane|Durin's Bane]] into the abyss of Khazad-dûm, casting it down on an unnamed peak of fire and being cast down himself — and returned clothed in white",
  saruman: "slain by Gríma at Bag End; his spirit wasted away westward",
  grima: "shot by the Hobbits' arrows at Bag End's gate",
  "witch-king-of-angmar": "slain by Éowyn and Merry at the Pelennor Fields",
  nazgul: "perished when the One Ring was destroyed in Mount Doom",
  khamul: "perished when the One Ring was destroyed in Mount Doom",
  "durins-bane": "slain by Gandalf after the fall from the Bridge of Khazad-dûm: the fight went on from the abyss of the deep halls up to a peak of fire high in the Misty Mountains, a peak the published text never names, and there it was cast down on the seventeenth of the Third Month — 'The Two Towers', Book III, ch. 5, 'The White Rider'; it is the last Balrog of the later ages, for the histories name no other — 'The Return of the King', Appendix A, 'The Line of Durin'",
  gothmog: "Lord of Balrogs, slain by [[ecthelion|Ecthelion]] of the Fountain in the fountains of [[gondolin|Gondolin]] during the sack of the city — 'The Silmarillion', 'Of the Fall of Gondolin'",

  // ── The Shire ──

  "gerontius-took": "old age",
  "hamfast-gamgee": "old age",
  "rosie-cotton": "old age",
  "meriadoc-brandybuck": "old age",
  "peregrin-took": "old age",
  gollum: "Sméagol, who had strangled his friend [[deagol|Deagol]] in the Gladden and kept the Ring as his 'precious' for three hundred years until the taking of [[bilbo|Bilbo]] — 'The Fellowship of the Ring', Book I, ch. 10, 'The Flight of the Ring' — bit the One Ring from [[frodo|Frodo]]'s hand on the Slope above the Chasm of Doom, when Frodo declared the Ring his own by the power of his will; the 'precious' was his again, and in claiming it Gollum slipped and fell with the Ring into the Fires of Mount Doom, where the One Ring was unmade; his last cries rang out on the brink, and after that there was silence — 'The Lord of the Rings', 'The Return of the King', ch. 4, 'Mount Doom'",
  deagol: "murdered by [[gollum|Sméagol]] on the banks of the Gladden, who strangled him for a golden ring he had found in the river-bed; Gandalf relates the deed to Frodo as the origin of the Ring's long hold on its bearers — 'The Fellowship of the Ring', Book I, ch. 2, 'The Shadow of the Past'",

  // ── The Dwarves ──
  "thorin-oakenshield": "mortally wounded by [[bolg|Bolg]]'s bodyguard after leading the charge from the Gate of Erebor in the Battle of Five Armies (T.A. 2941); his nephews [[fili|Fíli]] and [[kili|Kíli]], sons of his sister [[dis|Dís]], fell defending him with shield and body. [[beorn|Beorn]] bore the broken king out of the press, and in a tent after the battle Thorin made his peace with [[bilbo|Bilbo]] — parting with the words, 'If more of us valued food and cheer and song above hoarded gold, it would be a merrier world' — before dying of his wounds. He was buried deep under the Lonely Mountain with the Arkenstone laid upon his breast by [[bard-the-bowman|Bard]] and the blade Orcrist upon his tomb by Thranduil, and the kingship passed to his cousin [[dain-ironfoot|Dáin Ironfoot]] — 'The Hobbit', ch. 17–18, 'The Clouds Burst' & 'The Return Journey'; 'The Lord of the Rings', Appendix A, III, 'Durin's Folk'",
  fili: "the youngest of [[thorin-oakenshield|Thorin Oakenshield]]'s nephews and son of his sister [[dis|Dís]], he stood by his uncle in the press of the Battle of Five Armies and fell among the last of the company to die, cut down by [[bolg|Bolg]]'s men as the battle turned — 'The Hobbit', ch. 17, 'The Clouds Burst'",
  kili: "brother of [[fili|Fíli]] and son of [[dis|Dís]], he fell with him defending [[thorin-oakenshield|Thorin]] at the Battle of Five Armies, cut down by [[bolg|Bolg]]'s men as the last of the company to die — 'The Hobbit', ch. 17, 'The Clouds Burst'",
  balin: "slain by orcs in Moria; the Book of Mazarbul, kept by [[ori|Ori]] and found by the Fellowship, records his death and the fall of the colony — 'The Fellowship of the Ring', Book II, ch. 4, 'A Journey in the Dark'; Appendix B, T.A. 2994",
  oin: "Óin son of [[glóin|Glóin]] — one of the ten dwarves of [[thorin-oakenshield|Thorin's]] company to survive the Battle of Five Armies, who followed [[balin|Balin]] back into Moria (T.A. 2989–2994); when the colony could no longer hold out, the Book of Mazarbul's final pages record his fate: 'The pool is up to the wall at West-gate. The Watcher in the Water took Óin. We cannot get out.' — 'The Fellowship of the Ring', Book II, ch. 4, 'A Journey in the Dark' (the Book of Mazarbul, read by [[gimli]]); the scribe's hand on those last lines was [[ori]], the colony's keeper of the book; Appendix B places Balin's expedition in T.A. 2994, so Óin was taken by the [[watcher-in-the-water]] decades before the Fellowship's own visit",
  ori: "slain defending Balin's tomb in Moria",
  "thrain-ii": "died a captive in Dol Guldur, his Ring taken by the Necromancer",
  thror: "slain by Azog in Moria",
  nain: "slain by Azog at Nanduhirion",
  "dain-ironfoot": "fell before the Gate of Erebor in the War of the Ring",
  azog: "slain by Dáin Ironfoot at Nanduhirion",
  bolg: "slain by Beorn at the Battle of Five Armies",
  "great-goblin": "slain by Gandalf in Goblin-town",
  golfimbul: "slain by Bandobras Took, called Bullroarer, at the Battle of Greenfields, where the goblin-chief's band was broken by the Took-hobbits of the Shire — 'The Lord of the Rings', Prologue, 'Concerning Hobbits'",

  // ── Beasts, orcs and other fell folk ──
  smaug: "slain by [[bard-the-bowman|Bard]]'s last black arrow: when Smaug rose to burn Lake-town (Esgaroth), he flew so low over the rooftops that his fire took the houses and the water boiled, and Bard let loose his final arrow, which [[bilbo|Bilbo]] had told him would find the bare spot on the dragon's breast where no scales had grown; the wounded Smaug gave a roar, swept his fire down over the town as he rose, and then fell dead with the black arrow still sticking out of his body, so Esgaroth was saved from ruin — 'The Hobbit', ch. 13, 'Fire and Water'",
  scatha: "slain by Fram",
  "fell-beast": "slain by Éowyn at the Pelennor Fields",
  gorbag: "slain by Shagrat in the quarrel over the mithril-shirt",
  grishnakh: "slain in Fangorn, caught by the trees",
  bert: "turned to stone at the first light of dawn, while he, his companion Tom and William Huggins still argued how to roast the company's hobbits — Gandalf had imitated the trolls' own voices and set the three to quarrelling far past the hour it would else have ended; the three have stood on the East Road ever after, birds nesting among them — 'The Hobbit', ch. 2, 'Roast Mutton'",
  tom: "turned to stone at the first light of dawn, still protesting for the company's hobbits to be done in a 'slow oven' rather than fried; Gandalf's mimicry of the trolls' voices kept the three quarrelling until the sun rose — 'The Hobbit', ch. 2, 'Roast Mutton'",
  "william-huggins": "turned to stone at the first light of dawn with his two companions; his squealing purse 'Old thief!' lay with the swords of Gondolin in the cave behind the statues, and [[bilbo]] found it there — 'The Hobbit', ch. 2, 'Roast Mutton'",
};

// Spouses the books record by implication only — a named child (or children)
// exists, but the books never name the wife or husband. The Spouse section on
// these pages reads "unknown" instead of disappearing.
export const UNNAMED_SPOUSES: string[] = [
  "anarion", "azog", "baragund", "bard-the-bowman", "belegund", "beorn",
  "beor", "beregond", "bor-the-faithful", "boromir-of-beor", "bregolas",
  "dain-ironfoot", "dis", "eldacar", "elendil", "elros", "eorl", "gror",
  "haldad", "helm-hammerhand", "imrahil", "isildur", "marach", "nain",
  "tar-atanamir", "tar-minastir", "thrain-ii", "thror", "thranduil",
  "ulfang-the-black",
];
