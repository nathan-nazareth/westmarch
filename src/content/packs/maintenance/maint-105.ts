// ─── Maintenance pack 105 — Book-tag corrections: Blue Wizards, Amdír, Erendis ───────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// None of these four characters appear in The Hobbit, The Lord of the Rings, or The Silmarillion.
// Their stories exist only in Unfinished Tales and other posthumous writings.
// Rule: copy current text in full; change books tag to "" where corpus contradicts it;
// tighten one vague sentence per entry.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-105",
  title: "Book-tag corrections: Alatar, Pallando, Amdír, Erendis (posthumous-only characters)",
  scope:
    "Four characters tagged with core-book codes (s/l) but absent from the corpus. Tags cleared to empty; safe summaries tightened.",

  characters: {
    "alatar": ["",
      "Alatar was a Maia whom [[orome]] chose for the errand of the Five Wizards. He brought his friend [[pallando]], and the two went into the East to oppose [[sauron]], never returning to the West. Their fuller story survives only in posthumously published writings.",
      "In the earlier account, Alatar and Pallando journeyed east with Curunír ([[saruman]]) but did not return. Letter 211 records Tolkien's guess that they went east and south as 'missionaries' to enemy-occupied lands, perhaps beginning secret cults or 'magic' traditions that endured beyond Sauron's fall; it does not settle what became of them. In Tolkien's later conception, the two Wizards were called Morinehtar ('Darkness-slayer') and Rómestámo ('East-helper'), and their task was to aid Men rebelling against Melkor-worship, stir rebellion, search for Sauron after his first fall, and weaken and disarray his eastern forces. Tolkien did not securely equate those later names with Alatar and Pallando, and no published account reveals their deaths or final fates. (*Unfinished Tales*, 'The Istari'; Letter 211; *The Peoples of Middle-earth*, 'Last Writings'; *The Nature of Middle-earth*, 'Notes on the Delay of Gil-galad and the Númenóreans.')"],

    "pallando": ["",
      "The other Blue Wizard — one of the five Istari sent to Middle-earth. He followed his friend Alatar into the East and passed out of the tales of the West. (*Unfinished Tales*, 'The Istari')",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."],

    "amdir": ["",
      "Amdír was a Sindarin lord who ruled Lórien before Celeborn and Galadriel. He led a host to the Last Alliance and fell on the plain of Dagorlad with the greater part of his people. (*Unfinished Tales*)",
      "Called Malgalad in some tellings, he led Lórien's host to the Last Alliance beside Oropher's Silvan folk, both eager and both unadvised in the ways of Sauron's war. The marshland trapped their charge; Amdír fell with the greater part of his people where the Dead Marshes now spread, and the candles of the dead light his grave-ground."],

    "erendis": ["",
      "Erendis, wife of Tar-Aldarion of Númenor, bore him a daughter and would not sit by the sea waiting for a husband who loved his ships more than her. (*Unfinished Tales*, 'Aldarion and Erendis')",
      "She was of the Westlands of Númenor, and her husband Tar-Aldarion was away in Middle-earth with his fleets for years on end. When at last she heard he had returned, and saw him come from the East instead of coming home to her, she would not receive him; nor would she come to him when he lay dying. Their daughter was Tar-Ancalimë, the first Ruling Queen, who learned coldness from both of them."],
  },

  places: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};