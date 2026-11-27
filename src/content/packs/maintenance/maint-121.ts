// Maintenance pack: book-attribution corrections (batch 1)
// Fixes clear over-claims and under-claims found by corpus sweep.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-121",
  title: "Book-attribution corrections: batch 1",
  scope: "Fix clear under-claims for Valinor, Mordor, Isengard, Mirkwood, Dol Guldur (missing 's' tag); fix over-claim for Mablung of Ithilien (spurious 's' tag).",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Mablung of Ithilien: only appears in LotR. The 's' tag was an over-claim —
    // the First Age Mablung of Doriath is a different character.
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."],
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  places: [
    // Valinor: appears in LotR (Frodo sails there at the end) → add 'l'
    ["valinor", "Valinor", "the Blessed Realm", "l,s",
      "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],

    // Mordor: extensively described in Silmarillion ('Of the Rings of Power and the Third Age') → add 's'
    ["mordor", "Mordor", "realm", "l,s",
      "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],

    // Isengard: explicitly named in Silmarillion ('the circle of Angrenost, which Men called Isengard') → add 's'
    ["isengard", "Isengard", "fortress", "h,l,s",
      "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."],

    // Mirkwood: explicitly named in Silmarillion ('the name of the forest was changed and Mirkwood it was called') → add 's'
    ["mirkwood", "Mirkwood", "forest", "h,l,s",
      "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],

    // Dol Guldur: explicitly named in Silmarillion ('the Sorcerer of Dol Guldur') → add 's'
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
  ],

  // Deepened place endings (spoiler-gated) — unchanged, just ensuring keys exist
  placeDeep: {
    "valinor": "The Straight Road bends away; the white towers of Tirion gleam under the Everlasting Sun. Frodo's ship passes Tol Eressëa, and the green shore rises — the Undying Lands, where the hurt is healed and the weariness ends.",
    "mordor": "The ash blows cold over the plain of Gorgoroth; Barad-dûr is gone, the Eye is gone, and the mountains stand empty. The land will not soon be green, but the Shadow has passed.",
    "isengard": "The ring-wall stands broken, the trees return, and the Ents keep their watch. Orthanc's black pillar remains, locked and keyless, a monument to a wizard's pride.",
    "mirkwood": "The shadow lifts; the forest is Eryn Lasgalen again, the Wood of Greenleaves. Thranduil's folk hold the north, and the Éothéod the south, and the darkness that came from Dol Guldur is gone.",
    "dol-guldur": "The hill is bare; the sorcerer's pits are filled, and no shadow dwells there. The forest breathes free for the first time in two thousand years.",
  },

  // Place regions and aliases unchanged — these places already filed correctly
  placeRegions: {},
  placeAliases: {},

  // No dictionary changes this batch
  // No canon duel changes this batch
  // No lore checks to weaken
};