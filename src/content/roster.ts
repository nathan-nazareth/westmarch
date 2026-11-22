﻿﻿// â”€â”€â”€ The roster (200 warriors) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Each entry:
// [ name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb,
//   [maxAgeOverride, vigorOverride] ]
//
// Stats 1â€“100. Ages are best canon estimates (approximate where unknown).

import { PACK_ROSTER } from "./packs/index.js";

// Combat Engine Calculations
// Raw Power: STR×0.30 + MENT×0.20 + WEAPON×0.25 + AGI×0.15 + EXP×0.10
// Age Effect (vigourCurve):
// - immortal: 1.0
// - tough: max(0.5, 1 - (age/maxAge)×0.5)
// - mortal: max(0.2, 1 - (age/maxAge)×0.8)
// Effective Power (âš¡): rawPower × ageEffect
// Winner: Higher âš¡. Explanation names winner + quotes both âš¡.

export type Row =
  | [string, string, string, string, number, number, number, number, number, number, string]
  | [string, string, string, string, number, number, number, number, number, number, string, [number, string]];

// â”€â”€ Valar & great spirits â”€â”€
const VALAR: Row[] = [
  ["Melkor (Prime)", "Melkor,Morgoth Prime,Prime,Bauglir,the Enemy", "Vala", "Angband", 100, 100, 96, 90, 100, 60000, "The first Dark Lord at his peak, before dispersing his power into Arda; mightiest being in existence."],
  ["Morgoth (Diminished)", "Morgoth,Bauglir,the Enemy,Melkor diminished", "Vala", "Angband", 90, 90, 86, 73, 100, 60000, "The Dark Lord after pouring his power into Arda; bound to a vulnerable physical form, lamish from Fingolfin's duel."],
  ["Manwë", "Súlimo", "Vala", "Valinor", 95, 99, 88, 90, 100, 60000, "King of the Valar; elder brother of Melkor."],
  ["Tulkas", "Astaldo", "Vala", "Valinor", 100, 78, 100, 100, 100, 60000, "Wrestled Melkor at Utumno and cast him down; bound him with Angainor, the chain Aulë wrought."],
  ["Oromë", "", "Vala", "Valinor", 95, 84, 91, 90, 100, 60000, "The great hunter; first Vala to find the Elves."],
  ["Ulmo", "Lord of Waters", "Vala", "Valinor", 95, 97, 90, 85, 100, 60000, "Lord of Waters; never wholly forsook Middle-earth."],
  ["Aulë", "the Smith", "Vala", "Valinor", 98, 92, 93, 78, 100, 60000, "The smith of the Valar; teacher of crafts."],
  ["Mandos", "Námo", "Vala", "Valinor", 92, 100, 77, 81, 100, 60000, "The Doomsman; his word cannot be undone."],
  ["Varda", "Elbereth", "Vala", "Valinor", 96, 100, 84, 98, 100, 60000, "Queen of the Stars; the Elves cry her name in the dark."],
  ["Yavanna", "", "Vala", "Valinor", 93, 100, 83, 83, 100, 60000, "Giver of fruits; all growing things are hers."],
  ["Nienna", "", "Vala", "Valinor", 92, 100, 84, 80, 100, 60000, "Lady of pity and mourning; Olórin learned pity and patience from her."],
  ["Irmo", "Lórien", "Vala", "Valinor", 86, 100, 80, 82, 100, 60000, "Master of dreams and visions; his garden is Lórien."],
  ["Vairë", "the Weaver", "Vala", "Valinor", 85, 99, 82, 77, 100, 60000, "The Weaver; all of history is her endless tapestry."],
  ["Nessa", "the Dancer", "Vala", "Valinor", 90, 87, 82, 99, 96, 60000, "Dancer of the Valar; swifter than the deer of Oromë."],
  ["Vána", "the Ever-young", "Vala", "Valinor", 90, 97, 82, 89, 98, 60000, "The Ever-young; flowers spring where her feet pass."],
  ["Estë", "the Gentle", "Vala", "Valinor", 82, 99, 88, 74, 100, 60000, "Healer of hurts and weariness; wife of Irmo."],
  ["Ungoliant (Unlight)", "Ungoliant the Unlight,Ungoliant Unlight,spider of the void unlight,weaver of shadows", "Spirit", "Angband", 90, 84, 93, 84, 100, 35000, "Spider of the void in her unlight form, a weaver of shadow and hunger; fled from the Balrogs at Lammoth."],
  ["Ungoliant (Hungry)", "Ungoliant,Ungoliant Hungry,spider of the void,devourer of light", "Spirit", "Angband", 96, 88, 92, 83, 99, 35000, "Spider of the void at her peak, bloated with the light of the Two Trees; devoured the light of Laurelin and Telperion. At Lammoth she overpowered Morgoth, wrapping him in a web of clinging throngs; his cry reached the ruins of Angband, and the Balrogs came with their whips of flame and smote her webs asunder; she fled south and he kept the Silmarils."],
  ["Tom Bombadil", "Iarwain Ben-adar,Forn,Orald", "Spirit", "the Old Forest", 70, 99, 60, 85, 99, 39000, "Eldest; the Ring has no power over him in his own land."],
||||||| 883dc17
  ["Ungoliant (Hungry)", "Ungoliant,Ungoliant Hungry,spider of the void,devourer of light", "Spirit", "Angband", 96, 88, 92, 83, 99, 35000, "Spider of the void at her peak, bloated with the light of the Two Trees; devoured the light of Laurelin and Telperion."],
  ["Tom Bombadil", "Iarwain Ben-adar,Forn,Orald", "Spirit", "the Old Forest", 70, 99, 60, 85, 99, 39000, "Eldest; the Ring has no power over him in his own land."],
  ["Ungoliant (Hungry)", "Ungoliant,Ungoliant Hungry,spider of the void,devourer of light", "Spirit", "Angband", 96, 88, 92, 83, 99, 35000, "Spider of the void at her peak, bloated with the light of the Two Trees; devoured the light of Laurelin and Telperion."],
  ["Tom Bombadil", "Iarwain Ben-adar,Forn,Orald", "Spirit", "the Old Forest", 70, 99, 60, 85, 99, 39000, "Eldest; the Ring has no power over him in his own land. Sang the barrow-wight out of the Barrow-downs empty-handed — no duel at all, just his voice; in his own country the oldest one simply commands."],
  ["Goldberry", "", "Spirit", "the Old Forest", 50, 85, 25, 70, 80, 30000, "River-daughter; Tom Bombadil's fair wife."],
];

// â”€â”€ Maiar, wizards & balrogs â”€â”€
const MAIAR: Row[] = [
  ["Eönwë", "Herald of Manwë", "Maia", "Valinor", 88, 84, 98, 90, 99, 40000, "Herald of Manwë; mightiest in arms in all of Arda. At the end of the First Age he took the surrender of Sauron at the gates of Thangorodrim — but his power was not enough to pardon one of his own order, so Sauron fled in shame into Middle-earth instead of returning to Aman."],
  ["Sauron", "Necromancer,Annatar,Lord of Gifts,Dark Lord", "Maia", "Mordor", 83, 100, 92, 80, 100, 40000, "The second Dark Lord; forger of the One Ring."],
  ["Gandalf", "Mithrandir,Olórin,Incanus,Gandalf the White,white rider,stormcrow", "Maia", "the Fellowship", 73, 98, 93, 87, 98, 40000, "Wizard with a secret fire; fell fighting the Balrog — and returned. In Goblin-town his flashing blade Glamdring stabbed the Great Goblin fatally."],
  ["Gandalf the Grey", "Greyhame,Grey Pilgrim,Grey Gandalf,Olórin in Grey", "Maia", "the Fellowship", 73, 97, 93, 87, 97, 40000, "The wizard as he walked to the Bridge: grey, unspent, and carrying a staff he had not yet learned to hide. Broke the Bridge of Khazad-dûm and threw Durin's Bane down on Zirakzigil, and died of the winning."],
  ["Saruman", "Curunír,Sharkey,Man of Skill", "Maia", "Isengard", 76, 95, 91, 79, 96, 40000, "Chief of the Five Wizards; undone by envy of the Ring."],
  ["Radagast", "Radagast the Brown", "Maia", "the Istari", 71, 86, 76, 79, 90, 40000, "Friend of birds and beasts; servant of Yavanna."],
  ["Alatar", "Morinehtar", "Maia", "the Istari", 72, 86, 82, 80, 88, 40000, "One of the Blue Wizards; went into the East."],
  ["Pallando", "Rómestámo", "Maia", "the Istari", 70, 88, 80, 82, 88, 40000, "One of the Blue Wizards; he never returned West."],
  ["Gothmog", "Lord of Balrogs", "Maia", "Angband", 98, 66, 100, 78, 99, 40000, "Captain of Balrogs; twice besieged Gondolin."],
  ["Durin's Bane", "the Balrog of Moria", "Maia", "Moria", 96, 72, 95, 78, 100, 40000, "Slept under Khazad-dûm for millennia; woke to fire."],
  ["Melian", "the Maia Queen", "Maia", "Doriath", 76, 100, 78, 84, 100, 40000, "Queen of Doriath; her girdle of shadow and bewilderment guarded the realm."],
  ["Arien", "the Sun-maiden", "Maia", "Valinor", 70, 92, 88, 88, 92, 40000, "Sun-maiden; too bright for Morgoth to gaze upon."],
  ["Tilion", "the Moon's Steersman", "Maia", "Valinor", 75, 80, 84, 85, 85, 40000, "Steersman of the Moon; wayward hunter of the stars."],
  ["Ossë", "the Storm-Maia", "Maia", "Valinor", 88, 78, 86, 82, 92, 40000, "Storm-Maia of the coastlands; loves the roar of waves."],
  ["Uinen", "Lady of the Seas", "Maia", "Valinor", 62, 92, 55, 78, 90, 40000, "Lady of the Seas; her hair lies through all the waters."],
  ["Ilmarë", "Handmaid of Varda", "Maia", "Valinor", 68, 88, 74, 80, 88, 40000, "Handmaid of Varda; the Elven-titles call her the Brilliant."],
  ["Salmar", "Noldorin", "Maia", "Valinor", 60, 85, 62, 75, 85, 40000, "Ulmo's herald; forger of the great horns Ulumúri."],
  ["Thuringwethil", "the Vampire Bat", "Maia", "Tol-in-Gaurhoth", 62, 70, 74, 92, 78, 40000, "Sauron's bat-winged messenger; cloak of shadows between the towers."],
];

// â”€â”€ Nazgûl & undead â”€â”€
const UNDEAD: Row[] = [
  ["Witch-king of Angmar", "Lord of the Nazgûl,Black Captain,Captain of Despair", "Nazgûl", "Mordor", 92, 95, 100, 86, 100, 4200, "Captain of the Nine; fell at last to a woman and a hobbit."],
  ["Nazgûl", "Ringwraith,Ulairi,Black Rider", "Nazgûl", "Mordor", 94, 82, 100, 90, 100, 4100, "One of the Nine; faceless terror under a black cloak."],
  ["Mouth of Sauron", "Lieutenant of Barad-dûr", "Númenórean", "Mordor", 70, 85, 90, 70, 80, 850, "His old name is forgotten; only Sauron's will speaks in him.", [900, "T"]],
  ["King of the Dead", "Oathbreaker,King of the Mountains", "Undead", "Dunharrow", 82, 80, 88, 78, 84, 3000, "Broke his oath to Isildur; paid it off at Pelennor."],
  ["Barrow-wight", "", "Undead", "the Barrow-downs", 60, 72, 65, 60, 78, 1600, "Cold hands and a cold song on the Barrow-downs."],
];

// â”€â”€ Elves of the First Age â”€â”€
const ELF_FIRST: Row[] = [
  ["Fëanor", "the Spirit of Fire", "Elf", "Noldor", 90, 98, 99, 88, 97, 3200, "Made the Silmarils; the greatest and proudest of the Elves; fought alone against a host of Balrogs at Eithel Sirion until Gothmog their captain smote him down."],
||||||| e2331f5
  ["Fëanor", "the Spirit of Fire", "Elf", "Noldor", 90, 98, 99, 88, 97, 3200, "Made the Silmarils; the greatest and proudest of the Elves."],
  ["Fëanor", "the Spirit of Fire", "Elf", "Noldor", 90, 98, 99, 88, 97, 3200, "Made the Silmarils; the greatest and proudest of the Elves. At Eithel Sirion he stood alone against a host of Balrogs until Gothmog, their captain, smote him down."],
  ["Fingolfin", "", "Elf", "Noldor", 92, 92, 97, 88, 92, 3500, "Rode to Angband alone and wounded Morgoth seven times."],
||||||| c06022e
  ["Fingolfin", "", "Elf", "Noldor", 92, 92, 97, 88, 92, 3500, "Rode to Angband alone and wounded Morgoth seven times."],
  ["Fingolfin", "", "Elf", "Noldor", 92, 92, 97, 88, 92, 3500, "High King of the Noldor who rode to Angband alone, challenged Morgoth to single combat, and wounded him seven times before falling; Thorondor bore his body from Thangorodrim."],
  ["Finarfin", "", "Elf", "Noldor", 75, 94, 85, 78, 88, 4000, "The gentlest of Fëanor's kin; stayed in Valinor."],
  ["Finwë", "", "Elf", "Noldor", 80, 90, 88, 80, 88, 3000, "First High King of the Noldor; slain by Morgoth."],
  ["Finrod Felagund", "Felagund,King of Nargothrond", "Elf", "Nargothrond", 80, 92, 90, 84, 84, 3300, "Wrestled Sauron in songs of power; died for Beren in the dark. Shared his dream of Nargothrond with Thingol in Doriath."],
  ["Maedhros", "", "Elf", "Noldor", 88, 90, 96, 82, 91, 3600, "Fought left-handed after Thangorodrim; the noblest of Fëanor's sons."],
||||||| e2331f5
  ["Finrod Felagund", "Felagund,King of Nargothrond", "Elf", "Nargothrond", 80, 92, 90, 84, 84, 3300, "Wrestled Sauron in songs of power; died for Beren in the dark."],
  ["Maedhros", "", "Elf", "Noldor", 88, 90, 96, 82, 91, 3600, "Fought left-handed after Thangorodrim; the noblest of Fëanor's sons."],
  ["Finrod Felagund", "Felagund,King of Nargothrond", "Elf", "Nargothrond", 80, 92, 90, 84, 84, 3300, "Wrestled Sauron in songs of power; died for Beren in the dark."],
  ["Maedhros", "", "Elf", "Noldor", 88, 90, 96, 82, 91, 3600, "Fought left-handed after Thangorodrim; the noblest of Fëanor's sons; repented of the Second Kinslaying and sought long in Doriath for the sons of Dior."],
  ["Maglor", "", "Elf", "Noldor", 78, 92, 90, 80, 89, 3600, "Mightiest singer of the Elves; sang regret by the sea forever."],
  ["Celegorm", "the Fair", "Elf", "Noldor", 85, 82, 92, 88, 88, 3500, "Master of hounds; friend of Huan; in the Second Kinslaying Dior slew him with his own hand at Menegroth."],
  ["Caranthir", "the Dark", "Elf", "Noldor", 84, 78, 88, 80, 86, 3400, "Harshest and quickest to anger of Fëanor's seven."],
  ["Curufin", "", "Elf", "Noldor", 78, 88, 90, 78, 80, 3400, "Most like his father Fëanor in skill and cunning."],
  ["Amrod", "", "Elf", "Noldor", 80, 78, 88, 84, 84, 3300, "Elder twin of Amras; youngest of Fëanor's sons."],
  ["Amras", "", "Elf", "Noldor", 80, 78, 88, 84, 84, 3300, "Twin of Amrod; the last of the seven to fall."],
  ["Fingon", "the Valiant", "Elf", "Noldor", 87, 88, 97, 89, 89, 3300, "Rescued Maedhros from Thangorodrim; fell at the Nirnaeth, ringed in fire, when Gothmog's axe came through the flames."],
  ["Turgon", "", "Elf", "Gondolin", 76, 92, 86, 78, 84, 3400, "King of the hidden city of Gondolin."],
  ["Aredhel", "Ar-Feiniel,the White Lady of the Noldor", "Elf", "Noldor", 78, 80, 84, 90, 84, 1800, "Wild and wilful; strayed into Eöl's dark woods."],
  ["Idril", "Celebrindal", "Elf", "Gondolin", 79, 100, 85, 99, 90, 300, "Wed the mortal Tuor; dug Gondolin's secret way out."],
  ["Glorfindel", "Lord of the Golden Flower", "Elf", "Rivendell", 82, 86, 89, 87, 80, 6500, "Slew a Balrog in Gondolin's fall; sent back from death.", [4500, "I"]],
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down. One of Turgon's two captains alongside Glorfindel, guarding the flanks at the Fall of Gondolin (S)."],
||||||| c06022e
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down."],
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down. Warden of the great gate of Gondolin under King Turgon — 'his captains Ecthelion and Glorfindel guarded the flanks to right and left' — and both fell in the same sack of the hidden city."],
  ["Beleg", "Strongbow", "Elf", "Doriath", 76, 82, 92, 90, 84, 3500, "Greatest archer of his age; slain by his dearest friend."],
||||||| e2331f5
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down."],
||||||| c6c48c4
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down."],
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down. One of Turgon's captains who guarded the flanks of Gondolin, alongside Glorfindel."],
  ["Beleg", "Strongbow", "Elf", "Doriath", 76, 82, 92, 90, 84, 3500, "Greatest archer of his age; slain by his dearest friend."],
  ["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down."],
  ["Beleg", "Strongbow", "Elf", "Doriath", 76, 82, 92, 90, 84, 3500, "Greatest archer of his age; slain by his dearest friend. He cut the fetters that bound Túrin in the forest of Cabed-en-Aras, and the blade slipped: Túrin woke in a waking of rage and slew him thinking him a foe."],
  ["Mablung", "of the Heavy Hand,Mablung of Doriath", "Elf", "Doriath", 82, 80, 88, 82, 86, 3400, "Chief huntsman of Thingol; hunted the wolf Carcharoth."],
  ["Thingol", "Elwë,Greycloak", "Elf", "Doriath", 82, 94, 85, 78, 84, 14000, "King of Doriath; saw the Light of the Trees before the Sun; slain in Menegroth by the Dwarf-craftsmen of Nogrod over the Silmaril.", [4500, "I"]],
||||||| 8f85c97
  ["Thingol", "Elwë,Greycloak", "Elf", "Doriath", 82, 94, 85, 78, 84, 14000, "King of Doriath; saw the Light of the Trees before the Sun.", [4500, "I"]],
  ["Thingol", "Elwë,Greycloak", "Elf", "Doriath", 82, 94, 85, 78, 84, 14000, "King of Doriath; saw the Light of the Trees before the Sun. Wed Melian the Maia, whose Girdle guarded the realm; received Túrin as foster-son in honor of Húrin the Steadfast.", [4500, "I"]],
||||||| 883dc17
  ["Thingol", "Elwë,Greycloak", "Elf", "Doriath", 82, 94, 85, 78, 84, 14000, "King of Doriath; saw the Light of the Trees before the Sun.", [4500, "I"]],
  ["Thingol", "Elwë,Greycloak", "Elf", "Doriath", 82, 94, 85, 78, 84, 14000, "King of Doriath; saw the Light of the Trees before the Sun; slain by the Dwarves of Nogrod in Menegroth's treasury.", [4500, "I"]],
  ["Lúthien", "Tinúviel,Nightingale of Doriath", "Half-Maia", "Doriath", 76, 100, 87, 100, 100, 4000, "Her song put Morgoth's whole court to sleep in his own hall."],
  ["Eöl", "the Dark Elf", "Elf", "Nan Elmoth", 78, 80, 86, 76, 80, 3200, "Forged the black sword Anglachel in a starlit forge."],
  ["Maeglin", "Lómion", "Elf", "Gondolin", 80, 90, 80, 85, 80, 190, "Sold Gondolin's gates for Idril; thrown from the walls."],
  ["Celebrimbor", "Lord of Eregion", "Elf", "Eregion", 77, 89, 91, 77, 85, 4600, "Forger of the Three Rings; Sauron broke into Eregion and took him captive, putting him to the torture for the hiding of the Seven Rings; shot full of arrows and his body set upon a pole — and he would not betray the Three."],
  ["Gil-galad", "Ereinion", "Elf", "Lindon", 85, 90, 95, 86, 90, 3500, "Last High King; fell against Sauron beside Elendil."],
  ["Círdan", "the Shipwright", "Elf", "Mithlond", 70, 92, 82, 72, 96, 13000, "Oldest Elf in Middle-earth; bore Narya before Gandalf.", [4500, "I"]],
  ["Oropher", "", "Elf", "Mirkwood", 74, 76, 79, 74, 79, 7500, "King of the Woodland Realm; fell in the Last Alliance.", [4500, "I"]],
  ["Aegnor", "", "Elf", "Noldor", 84, 80, 88, 86, 84, 3200, "Fell with his brother in the Battle of Sudden Flame."],
  ["Angrod", "", "Elf", "Noldor", 83, 80, 87, 84, 84, 3200, "Elder brother of Aegnor; burned in the Dagor Bragollach."],
  ["Orodreth", "", "Elf", "Nargothrond", 72, 80, 78, 74, 78, 3300, "Reluctant king of Nargothrond; fell at Tumhalad."],
  ["Gwindor", "", "Elf", "Nargothrond", 80, 75, 85, 75, 79, 800, "Escaped Angband in the dark; freed Túrin from a curse of thraldom."],
  ["Dior Eluchíl", "Dior,Eluchíl,the Fair", "Half-elf", "Doriath", 89, 90, 93, 82, 81, 36, "Thingol's heir; slew three sons of Fëanor before he fell at Menegroth.", [90, "M"]],
  ["Olwë", "", "Elf", "Alqualondë", 72, 85, 68, 72, 80, 14000, "King of Alqualondë, lord of the swan-ships; Thingol's brother.", [4500, "I"]],
  ["Voronwë", "the Steadfast", "Elf", "Gondolin", 55, 78, 58, 74, 66, 3000, "The steadfast mariner who guided Tuor to Gondolin."],
];

// â”€â”€ Elves of the Second & Third Ages â”€â”€
const ELF_LATE: Row[] = [
  ["Eärendil", "the Mariner,Blessed Mariner,Evening Star,Morning Star", "Half-elf", "the Heavens", 88, 96, 100, 89, 99, 7000, "Sailed to Valinor as a mortal; slew Ancalagon and sails the skies with a Silmaril on his brow."],
  ["Elwing", "Lady Elwing,Starspray,White Bird,Lady of the Havens of Sirion", "Half-elf", "the Heavens", 60, 90, 62, 88, 78, 7000, "Leapt into the sea with the Silmaril and flew to Eärendil as a white bird; mother of Elrond."],
  ["Elrond", "Elrond Half-elven,Lord of Rivendell", "Half-elf", "Rivendell", 80, 100, 92, 86, 93, 6500, "Herald of Gil-galad; keeper of Vilya and the Last Homely House."],
  ["Galadriel", "Lady of Light,Artanis,Nerwen,the White Lady", "Elf", "Lothlórien", 75, 97, 82, 83, 86, 8400, "Mightiest and fairest of the Elves remaining in Middle-earth.", [4500, "I"]],
  ["Celeborn", "the Wise", "Elf", "Lothlórien", 80, 86, 83, 78, 86, 8000, "Lord of Lórien; prince of Doriath of old. A kinsman of King Thingol in the forest of Neldoreth (Unfinished Tales, 'The History of Galadriel and Celeborn') — the same Doriath line whose duels the canon notes bind to Beleg, Finrod, Túrin and Maedhros.", [4500, "I"]],
  ["Thranduil", "the Elvenking", "Elf", "Mirkwood", 81, 81, 85, 79, 85, 5500, "King of the Wood-elves; the Hobbit's imprisoner and ally."],
  ["Legolas", "Greenleaf", "Elf", "the Fellowship", 85, 87, 95, 97, 74, 2000, "Prince of Mirkwood; never misses; walks on snow; at Helm's Deep kept a running count of orc-slain with Gimli — forty-two to forty-one in the dwarf's favour, and Legolas said 'You have passed my score by one'."],
||||||| c80437b
  ["Legolas", "Greenleaf", "Elf", "the Fellowship", 85, 87, 95, 97, 74, 2000, "Prince of Mirkwood; never misses; walks on snow."],
  ["Legolas", "Greenleaf", "Elf", "the Fellowship", 85, 87, 95, 97, 74, 2000, "Prince of Mirkwood; never misses; walks on snow; tallied 41 at Helm's Deep."],
  ["Haldir", "of Lórien", "Elf", "Lothlórien", 72, 75, 84, 84, 70, 1500, "Marchwarden of Lórien; guided the Fellowship."],
  ["Elladan", "", "Half-elf", "Rivendell", 78, 84, 86, 86, 80, 2900, "Elrond's twin sons; rode with the Grey Company."],
  ["Elrohir", "", "Half-elf", "Rivendell", 78, 84, 86, 86, 80, 2900, "Elrond's twin sons; orcs learned to fear them."],
  ["Arwen", "Undómiel,Evenstar", "Half-elf", "Rivendell", 60, 90, 70, 84, 75, 2900, "The Evenstar; chose mortality for love of Aragorn."],
  ["Amroth", "", "Elf", "Lothlórien", 72, 78, 78, 78, 76, 5000, "King of Lórien; drowned swimming after Nimrodel's ship."],
  ["Nimrodel", "", "Elf", "Lothlórien", 50, 78, 55, 80, 70, 3000, "Maiden of the wood; lost on the road to the sea."],
  ["Gildor Inglorion", "Gildor", "Elf", "Eriador", 74, 82, 84, 82, 76, 2000, "Lord of a Wandering Company; kind to hobbits on the road."],
  ["Erestor", "", "Elf", "Rivendell", 68, 90, 70, 70, 84, 6000, "Elrond's chief counsellor at the Council.", [4500, "I"]],
  ["Amdír", "Malgalad", "Elf", "Lothlórien", 76, 74, 80, 74, 78, 7000, "King of Lórien before its fall; died leading his host at Dagorlad.", [4500, "I"]],
];

// â”€â”€ Men of the First Age â”€â”€
const MEN_FIRST: Row[] = [
  ["Beren", "Erchamion", "Man", "House of Bëor", 84, 88, 90, 84, 80, 38, "A mortal who wed an Elf and cut a Silmaril from Morgoth's crown; wrestled Curufin from the saddle and took Angrist; the Red Maw bit off his hand at Angband's gate."],
  ["Húrin", "Thalion", "Man", "House of Hador", 84, 85, 94, 80, 85, 31, "Mightiest mortal warrior; hewed a path of trolls before capture."],
  ["Túrin", "Turambar,Mormegil,Neithan,the Black Sword", "Man", "House of Hador", 94, 80, 98, 86, 85, 33, "Slayer of Glaurung; doom followed him like a shadow."],
  ["Tuor", "", "Man", "House of Hador", 89, 85, 90, 84, 83, 35, "Warned Gondolin, wed Idril; alone of Men sailed West."],
  ["Huor", "", "Man", "House of Hador", 86, 78, 88, 84, 76, 26, "Fell covering the retreat at the Nirnaeth Arnoediad."],
  ["Barahir", "", "Man", "House of Bëor", 80, 80, 84, 78, 80, 50, "Saved Finrod's life and received a king's ring for it."],
  ["Bëor", "the Old", "Man", "House of Bëor", 65, 75, 70, 60, 70, 93, "Led the first Men into Beleriand; served Finrod, and died at three and ninety years of age.", [93, "M"]],
  ["Haleth", "", "Man", "the Haladin", 70, 82, 75, 76, 75, 45, "Held her people together through Nan Dungortheb; they took her name."],
  ["Morwen", "Elfsheen", "Man", "House of Hador", 55, 85, 55, 55, 65, 40, "Proud lady of Dor-lómin; Túrin's stern mother."],
  ["Aerin", "", "Man", "Dor-lómin", 35, 70, 25, 40, 30, 40, "Húrin's kinswoman, wedded to the Easterling Brodda; hid Morwen's bread from his own table."],
  ["Brandir", "the Lame", "Man", "the Haladin", 35, 75, 40, 30, 50, 35, "Healer who could not fight; slain by the Black Sword."],
  ["Hador Lórindol", "Hador,Lórindol,Goldenhead", "Man", "House of Hador", 85, 70, 85, 75, 75, 66, "Goldenheaded lord of Dor-lómin; the whole House bears his name."],
  ["Galdor the Tall", "Galdor", "Man", "House of Hador", 82, 70, 85, 75, 75, 62, "The Tall of Dor-lómin; father of Húrin and Huor."],
  ["Marach", "", "Man", "House of Hador", 75, 75, 75, 70, 75, 88, "Chief of the Third House; first patriarch of the Hadorians."],
  ["Bor the Faithful", "Bor", "Man", "the Easterlings", 80, 62, 78, 70, 70, 52, "Swore to Maedhros and kept his word; his sons died for the Elven-kings. At the Nirnaeth Arnoediad he and his sons stood firm while the other Easterlings betrayed the Eldar, and there they fell."],
  ["Ulfang the Black", "Ulfang", "Man", "the Easterlings", 78, 55, 76, 68, 66, 58, "Swore to Morgoth and dragged Maedhros into ruin at the Nirnaeth."],
  ["Uldor the Accursed", "Uldor", "Man", "the Easterlings", 74, 50, 72, 70, 58, 34, "Whose betrayal doomed the Nirnaeth Arnoediad; Ulmo cursed his name."],
  ["Nienor", "Níniel", "Man", "Dor-lómin", 60, 55, 40, 45, 30, 21, "Daughter of Húrin; the dragon's spell and the black sword's doom."],
  ["Andróg", "", "Man", "the Gaurwaith", 68, 55, 72, 70, 55, 36, "Hunter of the outlaw band; Mîm cursed his bow for the slaying of Khîm, and an orc-arrow found him on Amon Rûdh."],
  ["Finduilas", "Fael-ivrin", "Elf", "Nargothrond", 55, 78, 48, 66, 38, 180, "Daughter of Orodreth; loved Túrin, and died speared to a tree at the Fall of Nargothrond â€” the Mound of the Elf-maid."],
  ["Saeros", "Orgof", "Elf", "Doriath", 65, 58, 66, 63, 47, 2500, "Proud counselor of Thingol who mocked Morwen; fled bare before Túrin's sword-point and fell to his death in the ravine."],
];

// â”€â”€ Númenóreans & Second Age Men â”€â”€
const MEN_NUMENOR: Row[] = [
  ["Elros", "Tar-Minyatur", "Half-elf", "Númenor", 83, 89, 89, 81, 87, 480, "Twin of Elrond; chose mortality and a kingdom.", [500, "T"]],
  ["Elendil", "the Tall", "Númenórean", "Númenor", 73, 82, 84, 74, 94, 322, "The Tall; Narsil broke beneath him as he fell on Sauron; with Gil-galad overthrew the Dark Lord on the slopes of Orodruin, and died of the winning.", [500, "T"]],
  ["Isildur", "", "Númenórean", "Númenor", 75, 84, 86, 76, 96, 232, "Cut the Ring from Sauron's hand; lost it, and his life, in the Anduin.", [500, "T"]],
  ["Anárion", "", "Númenórean", "Númenor", 86, 80, 92, 80, 86, 222, "Second son of Elendil; slain in the siege of Barad-dûr.", [500, "T"]],
  ["Tar-Ancalimë", "", "Númenórean", "Númenor", 60, 85, 70, 65, 80, 380, "First Ruling Queen; out-stubborned her father Aldarion.", [500, "T"]],
  ["Tar-Míriel", "Ar-Zimraphel", "Númenórean", "Númenor", 28, 78, 15, 42, 25, 180, "The fourth Queen of Númenor, who never ruled; the wave took her as she strove to climb the Meneltarma.", [500, "T"]],
  ["Tar-Minastir", "", "Númenórean", "Númenor", 80, 80, 85, 75, 82, 300, "Sent the great fleet that broke Sauron's first rise.", [500, "T"]],
  ["Tar-Atanamir", "the Great", "Númenórean", "Númenor", 78, 75, 82, 70, 80, 300, "The thirteenth King; first to refuse the surrender of the sceptre; clung to life until witless.", [500, "T"]],
  ["Ar-Pharazôn", "the Golden", "Númenórean", "Númenor", 88, 70, 90, 78, 80, 201, "The Golden; sailed against Aman and drowned the world.", [500, "T"]],
  ["Tar-Aldarion", "the Mariner", "Númenórean", "Númenor", 80, 78, 84, 76, 78, 300, "The Mariner; built Númenor's fleets and felled her forests.", [500, "T"]],
  ["Erendis", "", "Númenórean", "Númenor", 33, 82, 12, 45, 40, 210, "The Mariner's wife of the westlands of Númenor; refused to be left waiting by a husband who loved the sea more than his house.", [500, "T"]],
  ["Herumor", "", "Númenórean", "Harad", 75, 75, 78, 72, 76, 350, "Black Númenórean who grew mighty among the Haradrim.", [500, "T"]],
  ["Berúthiel", "Queen of Cats", "Númenórean", "Gondor", 45, 78, 50, 54, 66, 200, "Queen of Gondor; her ten cats were her spies.", [500, "T"]],
];

// â”€â”€ Men of the Third Age â”€â”€
const MEN_THIRD: Row[] = [
  ["Aragorn", "Strider,Elessar,Estel,Thorongil,Wingfoot,Telcontar,Envinyatar,King Elessar", "Dúnedain", "the Fellowship", 74, 82, 82, 80, 94, 87, "Heir of Isildur; ranger for eighty years, king at last. (lineage verified)"],
  ["Boromir", "", "Man", "the Fellowship", 88, 72, 92, 78, 70, 41, "Captain of the White Tower; fell riddled with arrows at Amon Hen."],
  ["Faramir", "", "Man", "Gondor", 78, 90, 86, 80, 68, 36, "Captain of Ithilien; the Ring found no hold on him."],
  ["Denethor II", "", "Dúnedain", "Gondor", 70, 92, 80, 68, 80, 89, "Steward who looked too long into the palantír and despaired."],
  ["Théoden", "King of Rohan", "Man", "Rohan", 80, 70, 88, 72, 78, 71, "Rose from his chair at last and charged at dawn."],
  ["Éomer", "", "Man", "Rohan", 86, 75, 90, 84, 70, 28, "Third Marshal of the Mark; came back in the nick of time."],
  ["Éowyn", "Dernhelm,the White Lady of Rohan", "Man", "Rohan", 62, 82, 80, 82, 48, 24, "Shieldmaiden of Rohan; slew the Witch-king herself."],
  ["Erkenbrand", "", "Man", "Rohan", 80, 72, 84, 74, 72, 60, "Lord of the Westfold; arrived at Helm's Deep with the horn."],
  ["Elfhelm", "", "Man", "Rohan", 78, 70, 82, 78, 70, 45, "Marshal of Rohan; led the éored at the Pelennor."],
  ["Gamling", "the Old", "Man", "Rohan", 76, 70, 82, 70, 74, 65, "Old soldier of the Hornburg; held the Deep to the end."],
  ["Háma", "", "Man", "Rohan", 74, 70, 80, 76, 66, 40, "Théoden's doorwarden; fell at Helm's Deep."],
  ["Déorwine", "", "Man", "Rohan", 80, 72, 85, 76, 70, 48, "Chief of the King's knights; fell on the fields of Pelennor."],
  ["Imrahil", "Prince of Dol Amroth", "Dúnedain", "Gondor", 86, 82, 90, 82, 78, 55, "Prince of the Swan-knights; elven blood in the line."],
  ["Beregond", "", "Man", "Gondor", 78, 78, 84, 76, 64, 40, "Left his post at the Citadel to save Faramir from the fire."],
  ["Finduilas of Dol Amroth", "Denethor's wife", "Man", "Gondor", 25, 76, 10, 40, 18, 36, "Denethor's wife of Dol Amroth; a flower of the seaward vales set on a barren rock."],
  ["Lothíriel", "of Dol Amroth", "Man", "Gondor", 30, 72, 28, 55, 20, 24, "Imrahil's daughter, wedded to Éomer in the last year of the Third Age."],
  ["Forlong", "the Fat", "Man", "Gondor", 82, 70, 80, 60, 72, 60, "Lord of Lossarnach; fell at the Pelennor with his great spear."],
  ["Angbor", "the Fearless", "Man", "Gondor", 78, 72, 82, 78, 68, 45, "The only captain whose men stood firm when the Dead came by."],
  ["Damrod", "", "Man", "Gondor", 74, 72, 80, 80, 62, 35, "Ranger of Ithilien; ambushed a mûmak in the wild."],
  ["Mablung of Ithilien", "", "Man", "Gondor", 74, 72, 80, 80, 62, 35, "Ranger of Ithilien; watched the South Road."],
  ["Bard the Bowman", "Bard", "Man", "Dale", 80, 82, 93, 84, 65, 45, "The last of Girion's Black Arrows found the bare patch under Smaug's left breast that the thrush had told him of; he had one arrow left, and he did not miss."],
||||||| c6c48c4
  ["Bard the Bowman", "Bard", "Man", "Dale", 80, 82, 93, 84, 65, 45, "Black Arrow to the hollow of the left breast."],
  ["Bard the Bowman", "Bard", "Man", "Dale", 80, 82, 93, 84, 65, 45, "Black Arrow to the hollow of the left breast — the last of Girion's heirloom arrows, sped true by a thrush's counsel."],
  ["Girion", "Lord of Dale", "Man", "Dale", 78, 75, 85, 78, 72, 50, "Lord of Dale when Smaug came; his arrows bounced off."],
  ["Brand", "King of Dale", "Man", "Dale", 76, 74, 82, 78, 70, 60, "Fell with Dáin defending Erebor's gate."],
  ["Beorn", "the Skin-changer", "Skin-changer", "the Beornings", 94, 77, 88, 90, 77, 60, "Fell on the goblin lines as a bear at the Five Armies; came down alone through the goblin host, carried Thorin out of the press, and crushed Bolg in his arms."],
  ["Grimbeorn", "the Old", "Skin-changer", "the Beornings", 88, 72, 84, 80, 74, 65, "Son of Beorn; lord of the Carrock in the War of the Ring."],
  ["Eorl", "the Young", "Man", "Rohan", 80, 72, 82, 80, 72, 60, "First King of the Mark; his riders broke the enemy at the Field of Celebrant.", [100, "T"]],
  ["Helm Hammerhand", "", "Man", "Rohan", 96, 64, 82, 72, 82, 68, "Slew many men with his hands in the siege of the Hornburg; found standing, knees unbent.", [68, "M"]],
  ["Wulf", "", "Man", "Dunland", 84, 62, 84, 72, 70, 35, "Dunlending lord who took Edoras; slain by Fréaláf."],
  ["Castamir", "the Usurper", "Man", "Gondor", 80, 65, 85, 70, 74, 55, "The Usurper; his kin-strife bled Gondor white."],
  ["Eärnur", "", "Dúnedain", "Gondor", 96, 73, 99, 88, 84, 45, "Last King of Gondor; rode to Minas Morgul and was never seen again."],
  ["Gríma", "Wormtongue", "Man", "Rohan", 45, 70, 50, 66, 55, 45, "His tongue was his weapon; Saruman's hand up his back. At the door of Bag End his own knife ended the chief of the Istari — the book records it, and the chronicle scores the wizard the stronger."],
  ["Barliman Butterbur", "", "Man", "Bree", 50, 55, 40, 50, 42, 50, "Host of the Prancing Pony; forgot the letter, made up for it later."],
  ["Bill Ferny", "", "Man", "Bree", 45, 40, 48, 50, 35, 40, "Bree ruffian; sold them a pony at highwayman prices."],
  ["Harry Goatleaf", "", "Man", "Bree", 40, 38, 42, 44, 35, 45, "Bree's West-gate watchman; half ruffian, all sneak."],
  ["Master of Lake-town", "", "Man", "Esgaroth", 45, 60, 40, 45, 50, 50, "Slipped away with the treasury when Smaug fell."],
  ["Halbarad", "", "Dúnedain", "the Dúnedain", 84, 78, 88, 80, 76, 36, "Aragorn's kinsman; bore the banner of the Grey Company to Pelennor and died there."],
  ["Théodred", "", "Man", "Rohan", 84, 72, 86, 80, 70, 41, "Théoden's son; Second Marshal, fell defending the Fords of Isen."],
  ["Bergil", "", "Man", "Gondor", 25, 45, 28, 40, 8, 10, "Beregond's son; a boy of Minas Tirith who raced Pippin to the gates."],
  ["Ioreth", "", "Man", "Gondor", 32, 82, 14, 30, 52, 65, "Eldest of the women of the Houses of Healing; kept the rhyme of the king's hands and fetched the kingsfoil."],
  ["Ghân-buri-Ghân", "", "Drúedain", "Drúadan Forest", 68, 62, 60, 70, 70, 55, "Chieftain of the Woses; led the Rohirrim by hidden paths to the Pelennor."],
];

// â”€â”€ Hobbits â”€â”€
const HOBBITS: Row[] = [
  ["Bilbo Baggins", "Bilbo,Burglar", "Hobbit", "the Shire", 48, 78, 62, 58, 55, 111, "Riddled a dragon; gave away the Arkenstone; vanished in a flash; won the Riddle-game against Gollum in the dark, asking what he had in his pocket."],
  ["Frodo Baggins", "Frodo,Mr. Underhill", "Hobbit", "the Fellowship", 40, 88, 55, 62, 45, 51, "Bore the Ring to the Sammath Naur; lost a finger, gained a song. Drew Sting and the Phial against Shelob — she fled, but returned and stung him in the neck."],
  ["Samwise Gamgee", "Sam", "Hobbit", "the Fellowship", 64, 80, 62, 58, 42, 38, "The gardener of Bag End, who bore the Ring for a little while and carried Frodo to the Cracks of Doom; drove Shelob off into the outer dark with Sting and the Phial, first blade to ever touch her."],
  ["Meriadoc Brandybuck", "Merry", "Hobbit", "the Fellowship", 48, 78, 66, 64, 40, 37, "Knelt the Witch-king low with a dagger of Westernesse."],
  ["Peregrin Took", "Pippin", "Hobbit", "the Fellowship", 46, 72, 62, 66, 35, 29, "Saved Faramir from the pyre; slew a troll at the Black Gate."],
  ["Gollum", "Sméagol", "Hobbit", "the Anduin", 55, 60, 62, 70, 60, 560, "Kept the Ring five hundred years; danced into the Fire with it.", [600, "T"]],
  ["Déagol", "", "Hobbit", "the Anduin", 50, 50, 50, 60, 20, 30, "Found the Ring fishing; his best friend killed him for it, claiming it was his own birthday."],
  ["Bandobras Took", "Bullroarer Took,Bullroarer", "Hobbit", "the Shire", 72, 60, 78, 68, 55, 75, "Four foot five and rode a horse; knocked Golfimbul's head into a hole."],
  ["Gerontius Took", "the Old Took", "Hobbit", "the Shire", 48, 68, 45, 40, 60, 130, "Thain for seventy-two years; had a thing for Gandalf's fireworks."],
  ["Lobelia Sackville-Baggins", "Lobelia", "Hobbit", "the Shire", 38, 45, 48, 42, 25, 78, "Umbrella-wielder; defied ruffians with spoons in the end."],
  ["Farmer Maggot", "Maggot", "Hobbit", "the Shire", 66, 62, 60, 52, 48, 55, "His dogs bite, his mushrooms are famous, and Frodo fears all three."],
  ["Hamfast Gamgee", "the Gaffer,Gaffer Gamgee", "Hobbit", "the Shire", 55, 58, 48, 42, 50, 72, "Gaffer of Bag End; gardener with firm opinions."],
  ["Fatty Bolger", "Fredegar,Fredegar Bolger", "Hobbit", "the Shire", 40, 50, 38, 40, 20, 30, "Held the decoy house at Crickhollow; terrified by the Nazgûl."],
  ["Rosie Cotton", "Rosie", "Hobbit", "the Shire", 40, 60, 42, 50, 20, 28, "Danced with Sam in the Party Field; the Shire's First Lady after."],
  ["Old Noakes", "", "Hobbit", "the Shire", 24, 45, 14, 26, 32, 82, "Bywater's gossip at the Ivy Bush; had Drogo's drowning settled before the Gaffer could."],
  ["Will Whitfoot", "the Mayor", "Hobbit", "the Shire", 38, 52, 20, 26, 32, 70, "Mayor of Michel Delving and the fattest hobbit in the Westfarthing; first into the Lockholes."],
  ["Ted Sandyman", "the miller's son", "Hobbit", "the Shire", 46, 38, 36, 44, 30, 38, "Laughed at Sam's dragons; later cleaned wheels for the Boss at his father's mill."],
];

// â”€â”€ Dwarves â”€â”€
const DWARVES: Row[] = [
  ["Durin the Deathless", "Durin I", "Dwarf", "Khazad-dûm", 90, 88, 92, 76, 92, 2400, "Eldest of the Seven Fathers of the Dwarves; founded Khazad-dûm.", [2500, "T"]],
  ["Thorin Oakenshield", "Thorin", "Dwarf", "Erebor", 88, 80, 92, 80, 82, 195, "Shielded himself with an oak branch; King under the Mountain at last."],
  ["Balin", "", "Dwarf", "Erebor", 80, 84, 86, 74, 80, 231, "Lord of Moria for five short years; tomb in the Chamber of Mazarbul."],
  ["Dwalin", "", "Dwarf", "Erebor", 81, 70, 83, 70, 77, 340, "Lived three hundred and forty years; the longest-lived dwarf on record."],
  ["Fíli", "", "Dwarf", "Erebor", 78, 70, 84, 80, 55, 82, "Golden-haired heir; died shielding Thorin's body at Ravenhill."],
  ["Kíli", "", "Dwarf", "Erebor", 76, 70, 82, 84, 55, 77, "Youngest of the company; fell beside his brother and his king."],
  ["Dís", "", "Dwarf", "Erebor", 75, 72, 78, 70, 60, 120, "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies."],
  ["Óin", "", "Dwarf", "Erebor", 74, 72, 78, 66, 72, 167, "Fire-tender of the company; taken by the Watcher in Moria."],
  ["Glóin", "", "Dwarf", "Erebor", 76, 74, 80, 70, 74, 236, "Stood at the Council of Elrond; Gimli's father."],
  ["Dori", "", "Dwarf", "Erebor", 78, 70, 80, 72, 68, 210, "Always the one carrying Bilbo, and always grumbling about it."],
  ["Nori", "", "Dwarf", "Erebor", 72, 70, 74, 76, 66, 205, "Flute-player of a scattered and disharmonious past."],
  ["Ori", "", "Dwarf", "Erebor", 66, 72, 68, 66, 62, 190, "Wrote the last words in the Book of Mazarbul."],
  ["Bifur", "", "Dwarf", "Erebor", 76, 66, 78, 70, 68, 200, "Whittled toy trolls; tooted a clarinet."],
  ["Bofur", "", "Dwarf", "Erebor", 74, 68, 76, 72, 66, 195, "Flute, good humour, and an excellent yellow hood."],
  ["Bombur", "", "Dwarf", "Erebor", 74, 50, 55, 40, 60, 200, "Fell in the Enchanted Stream, slept for days, grew vaster."],
  ["Thrain I", "thrain-i,thráin the founder,thráin son of thrór founder,founder of Erebor", "Dwarf", "Erebor", 82, 76, 86, 76, 78, 209, "Found the Arkenstone beneath Erebor and founded the Kingdom under the Mountain after losing Moria."],
  ["Thrain II", "thrain-ii,thráin the wanderer,thráin son of thrór lost ring,last king in exile", "Dwarf", "Erebor", 78, 70, 76, 68, 60, 180, "Wandered mad with grief; lost the last of the Seven Rings in Dol Guldur.", [350, "T"]],
  ["Thrór", "", "Dwarf", "Erebor", 80, 72, 84, 72, 78, 278, "Beheaded by Azog in Moria; his death lit the War of Dwarves and Orcs."],
  ["Dáin Ironfoot", "Dáin", "Dwarf", "Erebor", 90, 80, 94, 78, 90, 252, "Slew Azog at the gates of Moria; King under the Mountain, and fell at Erebor's gate in the War of the Ring."],
  ["Náin", "", "Dwarf", "Erebor", 84, 72, 86, 76, 76, 134, "Felled by Azog at Azanulbizar moments before his son's charge."],
  ["Grór", "", "Dwarf", "Iron Hills", 72, 70, 74, 66, 74, 250, "Founded the realm of the Iron Hills; Dáin's grandfather."],
  ["Gimli", "Gimli son of Glóin", "Dwarf", "the Fellowship", 99, 79, 100, 81, 88, 139, "Beat Legolas by one orc at Helm's Deep; walked the Paths of the Dead."],
  ["Azaghâl", "Lord of Belegost", "Dwarf", "Belegost", 84, 76, 86, 74, 80, 400, "Stabbed Glaurung in the belly with his last strength as he died."],
  ["Telchar", "", "Dwarf", "Nogrod", 58, 85, 70, 50, 72, 350, "Greatest of dwarf-smiths; forged Angrist and Narsil."],
  ["Mîm", "", "Petty-dwarf", "Amon Rûdh", 55, 70, 62, 55, 62, 180, "The last petty-dwarf; sold Túrin's band to orcs for gold."],
];

// â”€â”€ Orcs & goblins â”€â”€
const ORCS: Row[] = [
  ["Azog", "the iron-clad head,the great Orc of Moria", "Orc", "Moria", 92, 50, 90, 74, 84, 145, "Beheaded Thrór and paid for it with his head, to Dáin."],
  ["Bolg", "", "Orc", "Mount Gundabad", 87, 43, 85, 71, 77, 140, "Son of Azog; brought the whole North down at the Five Armies. Crushed in his arms by Beorn at the Battle of Five Armies, after the bear came down alone through the goblin lines."],
  ["Great Goblin", "Goblin King", "Orc", "Goblin-town", 88, 38, 82, 56, 72, 120, "Ate ponies and asked questions; run through by Gandalf."],
  ["Golfimbul", "", "Orc", "Mount Gram", 70, 32, 66, 62, 48, 90, "His head went down a rabbit-hole at Greenfields â€” thus, golf."],
  ["Grishnákh", "", "Orc", "Mordor", 74, 52, 72, 70, 64, 120, "Schemed to pocket the prisoners for Mordor; cut down at Fangorn's edge."],
  ["Uglúk", "", "Uruk", "Isengard", 84, 42, 84, 74, 68, 110, "Whipped the hobbits toward Isengard; met Éomer's axe."],
  ["Mauhúr", "", "Uruk", "Isengard", 80, 40, 82, 72, 64, 105, "Brought reinforcements to the eaves of Fangorn; to no avail."],
  ["Shagrat", "", "Uruk", "Cirith Ungol", 80, 45, 80, 70, 66, 130, "Hauled the mithril-coat all the way to Barad-dûr."],
  ["Gorbag", "", "Orc", "Minas Morgul", 78, 42, 78, 70, 64, 140, "Fell out with Shagrat over the spoils; lost the argument."],
];

// â”€â”€ Trolls â”€â”€
const TROLLS: Row[] = [
  ["Bert", "", "Troll", "the Wild Wood", 90, 25, 70, 32, 55, 300, "Wanted to roast the dwarves; argued till dawn caught him."],
  ["Tom", "", "Troll", "the Wild Wood", 90, 20, 72, 34, 55, 300, "Recommended a slow oven; stayed for sunrise."],
  ["William Huggins", "Bill Huggins", "Troll", "the Wild Wood", 88, 28, 65, 30, 55, 300, "Owned a purse that squealed 'Old thief!'; debated stuffing for hours."],
  ["Cave-troll of Moria", "the Cave-troll", "Troll", "Moria", 94, 15, 68, 25, 58, 200, "Pale and soft-footed; stabbed through the foot in Balin's tomb."],
  ["Olog-hai", "", "Olog", "Black Gate", 92, 40, 84, 60, 78, 200, "Sauron's new breed of troll; bears the sun without turning to stone."],
  ["Mountain-troll of Gorgoroth", "Hammer-troll of the Black Gate", "Troll", "Gorgoroth", 95, 30, 82, 45, 78, 250, "Swung a great hammer at the Black Gate; Pippin's sword found the great troll-chief and the troll fell on him, but the tale was not done with him yet."],
];

// â”€â”€ Dragons â”€â”€
const DRAGONS: Row[] = [
  ["Glaurung", "Father of Dragons,the Great Worm", "Dragon", "Angband", 98, 95, 99, 60, 93, 2500, "First and father of dragons; cursed the children of Húrin with his eyes."],
  ["Ancalagon", "the Black,Ancalagon the Black", "Dragon", "Angband", 100, 92, 100, 92, 100, 1770, "Mightiest of dragon-kind; cast down by Eärendil in his shining ship at the War of Wrath; Thangorodrim broke beneath his fall."],
||||||| c6c48c4
  ["Glaurung", "Father of Dragons,the Great Worm", "Dragon", "Angband", 98, 95, 99, 60, 93, 2500, "First and father of dragons; cursed the children of Húrin with his eyes."],
  ["Ancalagon", "the Black,Ancalagon the Black", "Dragon", "Angband", 100, 92, 100, 92, 100, 1770, "Mightiest of dragon-kind; broke the towers of Thangorodrim when he fell."],
  ["Glaurung", "Father of Dragons,the Great Worm", "Dragon", "Angband", 98, 95, 99, 60, 93, 2500, "First and father of dragons; cursed the children of Húrin with his eyes. Azaghâl of Belegost stabbed him in the belly at the Nirnaeth, so grievously that the Worm left the field."],
  ["Ancalagon", "the Black,Ancalagon the Black", "Dragon", "Angband", 100, 92, 100, 92, 100, 1770, "Mightiest of dragon-kind; broke the towers of Thangorodrim when he fell."],
  ["Smaug", "Smaug the Golden,the Dragon", "Dragon", "the Lonely Mountain", 96, 80, 92, 76, 85, 2500, "Vast, old, and clever; all but one bare patch beneath the left foreleg."],
  ["Scatha", "Scatha the Worm", "Dragon", "Grey Mountains", 92, 60, 88, 66, 80, 3000, "Long-worm of the Grey Mountains; slain by Fram of the à‰othéod."],
  ["Fire-drake of Gondolin", "", "Dragon", "Angband", 100, 72, 100, 82, 92, 2000, "Streamed over Gondolin's walls in a night of fire."],
];

// â”€â”€ Beasts & birds â”€â”€
const BEASTS: Row[] = [
  ["Shelob", "Her Ladyship,Last Child of Ungoliant", "Spider", "Cirith Ungol", 90, 40, 88, 70, 90, 7000, "Great spider above Mordor; unsheathed by the Phial and by Sting. Last child of Ungoliant, who at Lammoth overpowered Morgoth himself before the Balrogs drove her off."],
  ["Watcher in the Water", "the Kraken of Moria", "Creature", "Moria", 88, 20, 85, 60, 82, 6000, "Pale tentacles in a black lake; took Óin and shut the doors of Durin."],
  ["Carcharoth", "the Red Maw", "Wolf", "Angband", 97, 35, 92, 97, 87, 300, "Greatest of wolves; bit off Beren's hand at the Gate of Angband with the Silmaril in it; the Silmaril burned him from within; slain by Huan in the forest of Esgalduin."],
  ["Draugluin", "", "Wolf", "Angband", 85, 35, 82, 84, 78, 500, "First and lord of the werewolves; fell to Huan."],
  ["Huan", "the Hound of Valinor", "Hound", "Valinor", 93, 70, 80, 97, 89, 2500, "Wolf-hound of the Blessed Realm; held Sauron by the throat in wolf-form until he yielded Tol-in-Gaurhoth; slew Carcharoth and Draugluin; died of the venom from his fated duel."],
  ["Gwaihir", "the Windlord", "Eagle", "Misty Mountains", 70, 65, 55, 94, 84, 6000, "Plucked Gandalf off Orthanc, and later off the Mountain's top."],
  ["Landroval", "", "Eagle", "the North", 68, 62, 52, 92, 82, 6500, "Broad-winged elder kin of Gwaihir; dove at the Morannon."],
  ["Meneldor", "the Swift", "Eagle", "the North", 66, 60, 50, 95, 78, 5500, "Swift flier; third eagle at the Black Gate."],
  ["Thorondor", "the Ancient", "Eagle", "Crissaegrim", 84, 75, 65, 95, 94, 7900, "King of Eagles in the Elder Days; scarred Morgoth's face at Thangorodrim and rescued Fingolfin's body from the peak."],
||||||| e2331f5
  ["Thorondor", "the Ancient", "Eagle", "Crissaegrim", 84, 75, 65, 95, 94, 7900, "King of Eagles in the Elder Days; scarred Morgoth's face."],
  ["Thorondor", "the Ancient", "Eagle", "Crissaegrim", 84, 75, 65, 95, 94, 7900, "King of Eagles in the Elder Days; pierced Morgoth's left shoulder at the Battle of Thangorodrim; scarred his face rescuing Fingolfin's body."],
||||||| 883dc17
  ["Thorondor", "the Ancient", "Eagle", "Crissaegrim", 84, 75, 65, 95, 94, 7900, "King of Eagles in the Elder Days; scarred Morgoth's face."],
  ["Thorondor", "the Ancient", "Eagle", "Crissaegrim", 84, 75, 65, 95, 94, 7900, "King of Eagles in the Elder Days; bore Fingolfin's body to Amon Hen and carved a cairn that Orcs never dared approach; Morgoth's face bore the mark of his clash with the Dark Lord at Thangorodrim."],
  ["Great Warg", "Warg-chieftain of the Misty Mountains", "Warg", "Misty Mountains", 72, 30, 74, 82, 58, 100, "The pack's chieftain; treed the whole company that night."],
  ["Fell Beast", "Fell Beast of the Nazgûl", "Fell beast", "Mordor", 78, 25, 82, 84, 68, 80, "Winged horror; beheaded by a shieldmaiden."],
  ["Roäc", "Roäc son of Carc", "Raven", "Erebor", 20, 60, 15, 80, 70, 150, "Last of the great ravens of Erebor; brought Thorin the news."],
  ["Shadowfax", "", "Mearas", "Rohan", 62, 55, 25, 98, 75, 25, "Chief of the Mearas; no man mounted him until Gandalf, and he bore no saddle or bridle."],
  ["Bill the Pony", "Bill", "Pony", "Bree", 35, 10, 10, 60, 18, 5, "Bought at Bree for thrice his worth; turned adrift at Moria's gate, and found his way back."],
];

// â”€â”€ Ents & trees â”€â”€
const ENTS: Row[] = [
  ["Treebeard", "Fangorn,Eldest", "Ent", "Fangorn", 95, 88, 90, 40, 95, 13000, "Eldest of the Ents; takes nobody's side, for nobody takes his."],
  ["Quickbeam", "Bregalad", "Ent", "Fangorn", 88, 76, 82, 55, 80, 9000, "The hasty Ent; sang the rowan-song and guarded the hobbits."],
  ["Skinbark", "", "Ent", "Fangorn", 90, 78, 84, 45, 84, 11000, "Wounded by orcs with axes and fire; lives highest on the slopes."],
  ["Leaflock", "", "Ent", "Fangorn", 88, 74, 82, 42, 82, 12000, "Grown sleepy and tree-ish; barely walks these days."],
  ["Great Huorn", "the Great Huorn of Fangorn", "Huorn", "Fangorn", 90, 60, 80, 30, 85, 11000, "Marched all night; left Isengard's orc-host as a single dark mound."],
  ["Old Man Willow", "", "Huorn", "the Old Forest", 74, 79, 53, 21, 83, 9000, "A grey thirsty spirit with a heart of rotten wood."],
];

export const BASE_ROSTER: Row[] = [
  ...VALAR, ...MAIAR, ...UNDEAD, ...ELF_FIRST, ...ELF_LATE, ...MEN_FIRST,
  ...MEN_NUMENOR, ...MEN_THIRD, ...HOBBITS, ...DWARVES, ...ORCS, ...TROLLS,
  ...DRAGONS, ...BEASTS, ...ENTS,
];

/** The roster as shipped: the hand-written rows plus any night-shift packs. */
export const ROSTER: Row[] = [...BASE_ROSTER, ...PACK_ROSTER];

// â”€â”€ Saeros â”€â”€
const SAEROS: Row[] = [
  ["Saeros", "Orgof", "Elf", "Doriath", 65, 58, 66, 63, 47, 2500, "Proud counselor of Thingol who mocked Morwen; fled bare before Túrin's sword-point and fell to his death in the ravine."],
];

// â”€â”€ Add Saeros to the roster â”€â”€
BASE_ROSTER.push(...SAEROS);
