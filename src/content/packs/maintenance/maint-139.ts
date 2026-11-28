// Maintenance pack: corpus-verified corrections for Amdir, Ancalagon, Ecthelion, Gothmog
// Amdir: empty books tag is correct (only in Unfinished Tales, not h/l/s) — clarify in guide_desc.
// Ancalagon: books tag s correct — sharpen "three mountains" to "the three peaks of Thangorodrim".
// Ecthelion: books tag s correct — remove Unfinished Tales reference from safe summary (guide_desc).
// Gothmog: books tag l,s technically correct (name in both) but conflates two characters — clarify distinction.
// Rule: copy current text in full; only change what needs fixing.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-139",
  title: "Corpus fixes: Amdir, Ancalagon, Ecthelion, Gothmog",
  scope: "Amdir empty tag correct (Unfinished Tales only). Ancalagon: 'three mountains' → 'three peaks of Thangorodrim'. Ecthelion: strip Unfinished Tales from guide_desc. Gothmog: distinguish Lord of Balrogs (S) from lieutenant of Morgul (L).",

  characters: {
    // Amdir: appears ONLY in Unfinished Tales, not in Hobbit/LotR/Silmarillion.
    // Empty books tag is correct. Guide already says this; sharpen wording slightly.
    "amdir": ["",
      "A king of Lórien in the Second Age — not named in The Hobbit, The Lord of the Rings, or The Silmarillion. His story appears only in Unfinished Tales, so the books tag is empty.",
      "Unfinished Tales names him Amdír (also Malgalad) and says he led Lórien's host to the Last Alliance beside Oropher, where he fell in the Battle of Dagorlad; the Dead Marshes now cover that ground. These details are not in the published books."
    ],

    // Ancalagon: appears in Silmarillion as "Ancalagon the Black".
    // Book says "he fell upon the towers of Thangorodrim, and they were broken in his ruin."
    // Thangorodrim are three peaks — sharpen "three mountains" to "the three peaks of Thangorodrim".
    "ancalagon": ["s",
      "The mightiest dragon ever bred, thrown against the gods at the end of the First Age — so vast that when Eärendil cast him down, his fall broke the three peaks of Thangorodrim.",
      "He led the winged dragons' final storm against the host of Valinor, and the sky itself darkened; but Eärendil came down out of the dawn with the Silmaril's light about him, and slew him in the air. Thangorodrim broke beneath his fall, and Angband's host broke with it. No dragon half his size was ever made again."
    ],

    // Ecthelion: appears in Silmarillion only (Of Tuor and the Fall of Gondolin).
    // Remove Unfinished Tales reference from guide_desc (safe summary).
    // Keep Unfinished Tales mention in guide_deep but clarify it's from that work.
    "ecthelion": ["s",
      "Ecthelion was captain of Gondolin's fountains and Warden of the Great Gate, as *The Silmarillion* records in 'Of Tuor and the Fall of Gondolin.'",
      "At Gondolin's fall, the Silmarillion says Ecthelion slew many Balrogs and at last [[gothmog]], Lord of Balrogs, at the Gate of Steel; they 'fell together into the fountain.' Thus [[turgon]]'s Gondolin lost its Warden, while Morgoth lost the commander of his Balrogs. *Unfinished Tales* ('Of Tuor and his Coming to Gondolin') gives a fuller description of his silver mail, diamond-tipped helm-spike, and crystal-studded shield."
    ],

    // Gothmog: name appears in BOTH Silmarillion (Lord of Balrogs) and LotR (lieutenant of Morgul).
    // These are TWO DIFFERENT CHARACTERS. Current guide only describes the Silmarillion one.
    // Clarify the distinction in both guide_desc and guide_deep.
    "gothmog": ["l,s",
      "The name Gothmog belongs to two different figures: in The Silmarillion, Gothmog is the Lord of Balrogs, Morgoth's high-captain of Angband; in The Lord of the Rings, Gothmog is the lieutenant of Morgul who takes command at the Pelennor after the Witch-king falls.",
      "Silmarillion Gothmog: Lord of Balrogs, high-captain of Angband. He slew Fëanor at Dagor-nuin-Giliath, felled Fingon at the Nirnaeth (after another Balrog ensnared him), bound Húrin, and met his end at Gondolin when Ecthelion drove his helm-spike into his breast as they fell together into the king's fountain. LotR Gothmog: lieutenant of Morgul, a Mannish commander (not a Balrog) who led the assault on Minas Tirith after the Witch-king's fall. The books never link the two."
    ],
  },
};