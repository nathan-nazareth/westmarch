// Maintenance pack: book-attribution corrections (batch 2)
// Fixes clear over-claims and under-claims found by corpus sweep.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-02",
  title: "Book-attribution corrections: batch 2",
  scope: "Fix clear over/under-claims of book tags across characters and places.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Hobbits & Dwarves ──
    "fili": ["h,l",
      "One of Thorin's two young nephews — golden-bearded, cheerful, brave. He and his brother Kíli die defending Thorin's body at the Battle of Five Armies.",
      "The brothers fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line. The crown passed to Díin, and the songs of Erebor name the three together."],
    "kili": ["h,l",
      "The younger nephew — the fastest, friendliest Dwarf of the company. Falls beside Fíli and Thorin at the last.",
      "He was the company's scout and finest bow, and he died as he had lived, close to his brother: both fell at Ravenhill defending Thorin's body, sons of Dís, sister of the king."],
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did before.",
      "He had 'left home' in circumstances the book keeps politely dark, which is very Dwarvish. After Erebor he lived out his days among Durin's folk in honour; nothing more is told, and Nori would likely have wanted it so."],
    "bofur": ["h,l",
      "The cheerful yellow-hooded flute-player of the company — Bombur's brother.",
      "He asked the only sensible question at Bag End — where exactly are we going? — and after the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to get an unhurried old age."],
    "bombur": ["h,l",
      "The enormous fat Dwarf who falls into an enchanted river and sleeps for days, and has to be carried ever after. The books' running joke with a heart.",
      "He dreamed through six days of the forest's black sleep, and never fully forgave it. By the War of the Ring's days, the appendices tell, Bombur had grown so fat he could not walk from his couch to the table, and had to be carried to feasts on the shoulders of six young Dwarves. How he died, the tale does not say; the songs never forgot him."],
    "bifur": ["h,l",
      "A Dwarf of Moria's line, not of Durin's folk — Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. He was a toymaker by trade, carving wooden toys and playing clarinet in Thorin's company. One of the seven companions who survived the Battle of Five Armies and lived to see the Kingdom under the Mountain restored.",
      "The Appendices record that Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. At the Unexpected Party he played the clarinet (and Bombur the drum, Bofur the flute), and when the company was captured by goblins in the Misty Mountains he was among those driven before the Great Goblin. He fought at the Battle of Five Armies and lived on under Dáin's rule. In TA 3018 Glóin told Frodo at Rivendell that seven of the ten survivors still dwelt in Erebor — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur — and that Bombur had grown so fat he could not move from his couch to his chair without six young Dwarves to lift him. Bifur's own end is not recorded; the genealogies lose him politely, as the quiet ones among the Dwarves are often lost."],

    // ── Men of the First Age ──
    "tar-ancalime": ["l",
      "The first Ruling Queen of Númenor — a stubborn, proud woman who outlasted her father's disapproval and changed the law to make her reign possible.",
      "Raised fatherless while Aldarion sailed, she resolved to owe no man anything. She married Hallacar for duty and an heir and never forgave him the trick of it; her reign was long, rich and cold to the Faithful, and under it the Kings' Men grew while the Elf-friends were slighted — an early taste of what was coming."],

    // ── Maiar & wizards ──
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  // Deep text is inherited from BASE_DEEP_PLACES via keyed merge.
  places: [
    // From world.ts (BASE_PLACES)
    ["mount-gundabad", "Mount Gundabad", "mountain", "h",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
  ],

  // No dictionary changes this batch (word-form matching requires more care).
  // No canon duel changes (all h-sourced are correct).
  // No lore checks to weaken.
};