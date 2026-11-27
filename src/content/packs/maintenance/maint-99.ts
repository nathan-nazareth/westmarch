// Maintenance pack: guide improvements for celeborn, deagol, grimbeorn, theodred
// All changes verified against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only make small, book-attested improvements.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-99",
  title: "Guide improvements: celeborn, deagol, grimbeorn, theodred",
  scope: "celeborn: use Silmarillion 'Celeborn of Doriath'; tighten hedge 'likely of Doriath'. deagol: fix 'birthday' (was Sméagol's birthday, not Déagol's); 'struck down' → 'strangled'; 'bankside grass' → 'in the boat, dragged into the water'; 'best friend' → 'friend'. grimbeorn: tag h,l → l (Grimbeorn not in The Hobbit); DEEP replace unattested 'giving bread', 'goblin-merchants', 'toll-gates stood until mountains emptied', 'line fades from record' with book-attested 'tolls are high', 'not over fond of dwarves', 'valiant men keep open High Pass and Ford of Carrock', 'best bakers', 'land aflame'. theodred: add book-attested detail — only child, mother Elfhild died in childbirth.",

  characters: {
    // Celeborn: use Silmarillion "Celeborn of Doriath"; tighten hedge
    "celeborn": ["l,s",
      "Galadriel's husband and co-ruler of Lothlórien — the calm silver lord beside the blazing star. Lord of the Galadhrim.",
      "Celeborn of Doriath, kinsman of Thingol, outlasted the First Age in the refuges of the coast and rose with Galadriel to rule Lothlórien. When she sailed he could not go with her: he stayed behind, lord of an emptying wood, and only after years followed her down to the Havens and over sea. Even among the Wise, some partings are slower than others."
    ],

    // Deagol: fix birthday (Sméagol's, not Déagol's); strangled not struck down; in boat not bankside; friend not best friend
    "deagol": ["l",
      "The poor soul who found the Ring while fishing and was strangled for it by his friend Sméagol minutes later.",
      "They had taken a boat to the Gladden Fields; Déagol sat fishing when a great fish dragged him down, and he saw the Ring shining in the river-bed. Sméagol, watching from shore, came up behind and caught him by the throat and strangled him, because the gold looked so bright. It was Sméagol's birthday — he said Déagol ought to have given it to him. No one ever found out what became of Déagol; his body was cunningly hidden. The family expelled Sméagol not for murder, which no one proved, but for the prying and whispering the Ring bred in him. Déagol's one moment in the tale is the whole Third Age's hinge: the day the Ring surfaced."
    ],

    // Grimbeorn: tag h,l → l; DEEP tightened to book-attested details only
    "grimbeorn": ["l",
      "Grimbeorn the Old, son of Beorn, lord of many sturdy men between the Mountains and Mirkwood where neither orc nor wolf dared to go.",
      "The Beornings are valiant men and keep open the High Pass and the Ford of Carrock; but their tolls are high, and like Beorn of old they are not over fond of dwarves — still, they are trusty, and that is much in these days. Gimli calls them the best bakers he knows, though none too willing to deal out their cakes to travellers. In the War of the Ring the land of the Beornings was aflame; their fate thereafter the books do not tell."
    ],

    // Theodred: add book-attested detail — only child, mother Elfhild died in childbirth
    "theodred": ["l",
      "Théoden's only son and heir, Second Marshal of the Mark — his mother Elfhild died in childbirth, and Théoden did not wed again. His loss at the Fords of Isen, offstage, opens the grim middle of The Two Towers.",
      "He commanded Rohan's western defence against Saruman's first stroke and fell at the Fords of Isen on 25 February 3019, defending the crossing to the last. Théoden's grief at his grave is the hinge of the old king's rising."
    ],
  },
};