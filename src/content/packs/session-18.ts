// ─── Night-shift pack 18 ───────────────────────────────────────
// The Dark Tower's captain: Grishnákh, the orc who led the hunt for the
// Ring out of Mordor, and what the books say of him.
//
// This pack is the dark-powers researcher's own file. Do not edit it from
// another session; the merge in index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-18",
  title: "Grishnákh, captain of Barad-dûr",
  scope: "Deepen the account of one servant of Sauron — Grishnákh, the trusted messenger of the Great Eye who hunted the Ring out of Mordor and died under the Riders of Rohan.",
  characters: {
    // Overrides the thinner entry in src/content/guide/creatures.ts.
    "grishnakh": ["l",
      "Grishnákh — captain of the soldiers of Barad-dûr, and the trusted messenger of the Great Eye. Short and crook-legged, very broad, with long arms that hung almost to the ground, he came out of Mordor with the hunt for the Ring, and he quarrelled with Saruman's men over what was to be done with their captives. He was one of the few who knew what the Dark Lord was keeping the winged Nazgûl for, and he wanted the Ring for himself as well as for his master. His name is Orkish, and the kh is sounded as ch, so a listener hears Grishnach.",
      "He told Uglúk plainly what he thought of Isengard: 'Saruman is a fool, and a dirty treacherous fool. But the Great Eye is on him.' He knew his master's counsels better than most of the host: the Nazgûl, he said, were 'the apple of the Great Eye', and the winged ones would not yet show themselves across the Great River — 'They're for the War — and other purposes.' And he had ends of his own. Pippin, half-asleep in the dark, understood at once what was in the Orc's mind: 'Grishnákh knows about the Ring! He's looking for it, while Uglúk is busy: he probably wants it for himself.' So he gripped them both, and would have had the whole truth out of them — 'everything you have, and everything you know, will be got out of you in due time' — the Questioner, as he called himself. Then he carried the two hobbits off westward, down the slope and away toward the river that flowed out of the forest, and a rider of Rohan found him in the dark: an arrow pierced his right hand, he dropped the sword and shrieked, and as he sprang up and ran he was ridden down and a spear passed through him. 'He gave a hideous shivering cry and lay still.' The Riders closed on the camp; Mauhúr came up out of the east to attack the besiegers, and was himself killed or driven off before the morning; and Merry cut the hobbits' bonds with a long sharp knife taken from the sheath of a dead goblin, Grishnákh's own sword lying too heavy and clumsy beside him. One thing the Riders never knew: the quarrel had been reported. As Aragorn said, Grishnákh had sent some message across the River, and 'the Red Eye will be looking towards Isengard.'"],
  },
  relations: [
    ["grishnakh", "sauron", "servant", "captain of the soldiers of Barad-dûr, and his trusted messenger"],
    ["grishnakh", "ugluk", "enemy", "the quarrel over the prisoners — 'Saruman is a fool, and a dirty treacherous fool'"],
  ],
};
