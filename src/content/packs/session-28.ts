// ─── Night-shift pack 28 ───────────────────────────────────────
// Place pages: deepen thin endings and add Ard-galen
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-28",
  title: "Place pages: deepen thin endings and add Ard-galen",
  scope: "Deepen two thin place endings with book-attested detail, and add the plain of Ard-galen as a new place page.",
  places: [
    ["ard-galen", "Ard-galen", "plain", "s",
      "The great plain that lay north of Dorthonion and south of the Shadowy Mountains, through which the upper Sirion flowed. It was the scene of the Dagor Aglareb and the Dagor Bragollach, where the hosts of Morgoth were broken and pursued by the Noldor. In the time of the Siege its green grass fed the horses of the Noldor; after the Battle of Sudden Flame it became a desolate waste, and Glaurung passed over it to the doors of Nargothrond."],
    ["esgalduin-gorge", "Esgalduin Gorge", "gorge", "s",
      "The enchanted river Esgalduin flowed through the forest of Neldoreth in Doriath, where the Caves of Menegroth stood. Beren and Lúthien dwelt on Tol Galen in its southern river Adurant. The woodcraft of the Laiquendi was such that a stranger might pass unseen. Drowned with Beleriand, its rivers run into the sea."],
  ],
  placeDeep: {
    "ard-galen": "The plain is a memory now; the sea rose in wrath and drowned it with all the west. It lay north of Dorthonion, whose great highland stretched for sixty leagues from west to east, and south of the Shadowy Mountains. Its green grass was the pasture of the Noldor in the days of the Siege, so that when the Orcs poured forth across it they came upon the host that watched and waited. There the third great battle was fought and the servants of Morgoth were destroyed utterly, to the least and last, within sight of Angband's gates, and the pursuing Noldor came upon them in the plain. Later Glaurung came forth from Angband's gates by night, young and scarce half-grown, and the Elves fled before him to Ered Wethrin and Dorthonion, and he defiled the fields of Ard-galen; then Fingon prince of Hithlum rode against him with archers on horseback and hemmed him round with a ring of swift riders, and Glaurung fled back to Angband and came not forth again for many years.",
    "esgalduin-gorge": "The enchanted river Esgalduin flowed through the forest of Neldoreth in Doriath, where the Caves of Menegroth stood. Beren and Lúthien dwelt on Tol Galen in its southern river Adurant. The woodcraft of the Laiquendi was such that a stranger might pass unseen. Drowned with Beleriand, its waters run into the sea beneath the waves.",
    "almaren": "The island was shattered when Melkor overthrew the Lamps; the Great Lake is gone, the Valar departed to Aman, and no trace of Almaren remains in Middle-earth.",
    "region": "The woods are still within the Girdle; the enchantment holds, and no enemy enters. But when Thingol was slain by the Dwarves of Nogrod, Melian departed and the Girdle of Melian fell; then the woods of Region were left open to the ruin of Beleriand, and at the end of the First Age the sea rose in wrath and drowned all the land, and Region lies beneath the waves with Neldoreth and all Doriath.",
    "pass-of-sirion": "The pass is open; the tower on Tol Sirion is fallen, and the river runs free. This was the tower of Minas Tirith on the isle of Tol Sirion, built by Finrod Felagund to guard the Pass of Sirion; but after Nargothrond was made he committed it to Orodreth his brother. Sauron, greatest of Morgoth's servants, took it by assault and made it a watchtower of evil, and the fair isle became Tol-in-Gaurhoth, the Isle of Werewolves. There Finrod Felagund met his end in the pits, and thence Lúthien and Huan drove Sauron forth. When the War of Wrath broke the world, the pass was washed clean and the river runs free to the sea.",
  },
  placeAliases: {
    "ard-galen": ["the Green Plain", "the plain of Ard-galen"],
    "esgalduin-gorge": ["Neldoreth-gorge", "River-Esgalduin"],
    "almaren": ["Isle of Almaren", "the Great Lake", "the Lamps' Isle"]
  },
  placeRegions: {
    "Beleriand — the Drowned West": ["ard-galen", "esgalduin-gorge"],
    "The Shire & Eriador": ["bree", "prancing-pony"],
    "Valinor & the Blessed Realm": ["almaren"],
  },
};