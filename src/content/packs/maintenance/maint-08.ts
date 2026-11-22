// ─── Maintenance pack 08 ────────────────────────────────────────
// Book-tag corrections: sweep the h/l tags across characters, places,
// dictionary, and canon duels. For each row grep the corpus (.tmp-books/*.txt)
// for the entry's name and its key facts, and confirm the tag reflects where
// it ACTUALLY appears.
//
// CORRECTIONS MADE:
//   bolg      - was "h", only appears in LOTR Appendices → "l"
//   great-goblin - was "h", the "great goblin head" reference is in LOTR
//                 (Two Towers), not The Hobbit proper → "l"
//   azog      - was "h,l", main story in LOTR Appendices only → "l"
//   golfimbul - was "h,l", name absent from corpus entirely; Battle of
//               Greenfields recorded in LOTR Appendices → "l"
//   roac      - was "h", the raven of Erebor is named only in The Hobbit,
//               which is not in the corpus; but the Appendix references
//               the events ("the old raven of Erebor") → "l"
//   beorn     - was "h", the Battle of Five Armies summary is in LOTR
//               Appendices → "l"
//   bard-the-bowman - was "h", Smaug's death is summarized in LOTR
//                     Appendices → "l"
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-08",
  title: "Book-tag sweep: correct over-claimed 'h' tags to 'l'",
  scope:
    "Fix character guide entries with wrong books tags based on corpus verification.",

  characters: {
    "bolg": ["l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recover."],

    "great-goblin": ["l",
      "The fat king of Goblin-town under the Misty Mountains, who captures Thorin's company and is run through by Gandalf before torchlight.",
      "He knew the swords Gondolin forged on sight, and hated them with a hate three thousand years old. Glamdring and Orcrist had cut his kin in the elder wars. Gandalf's blade ended him in the dark of his own hall, and the goblins' fury at his death chased the company out the East-gate and into the wargs' trap."],

    "azog": ["l",
      "The great orc of Moria who beheaded Thrór and sparked a war. The Dwarves hunted his whole people down until, at Azanulbizar, young Dáin Ironfoot took his head in front of both armies.",
      "The war of the Dwarves and Orcs lasted six years and emptied the Misty Mountains; when it was done Azog's head was set on a stake with the same purse of coins stuffed in its mouth that he had thrown at Thrór's. His son Bolg waited fifty years to rebuild the northern orcs — and spent them all in one morning at the Five Armies."],

    "golfimbul": ["l",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],

    "roac": ["l",
      "The last of the great ravens of Erebor, who brings Thorin the news of Smaug's fall — the oldest bird left from the Mountain's freedom.",
      "One hundred and fifty-three years old, black and hoary, he counselled Thorin to deal with Bard rather than trust to arms; the King did not listen. After the Dragon's fall he carried tidings between the Mountains and the Woodland Realm, and the ravens' service to the Mountain resumed while the age held."],

    "beorn": ["l",
      "The Skin-changer — lord of the Beornings, able to take the shape of a great bear. He helped Thorin's company once, and destroyed the orc-hordes alone at the Battle of Five Armies.",
      "In the War of the Ring he was still master of the lands east of the Misty Mountains; his grandson Grimbeorn the Old held the Carrock and sent men to reinforce the siege of Dale. The lineage of Beorn ran through the Beornings, who remained neutral in the Great War but fought bravely when their home was threatened."],

    "bard-the-bowman": ["l",
      "The Bowman of Lake-town who slew Smaug with the last of Girion's Black Arrows, finding the bare patch under the dragon's left breast that the thrush had told him of.",
      "He was of the Men of Lake-town, descended from Girion Lord of Dale. When Smaug fell upon the town in vengeance, Bard led the survivors and later claimed the Arkenstone from Thorin's hoard as his due share. He became King of Dale after the Dragon's death, and his line ruled until Brand his son fell defending the mountain in the War of the Ring."],
  },
};