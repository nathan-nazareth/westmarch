// Maintenance pack: character guide improvements (batch 3)
// Fixes clear factual errors found by corpus sweep against .tmp-books/silmarillion.txt.
// Rule: copy current text in full; only change guide_desc and guide_deep.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-115",
  title: "Character guide improvements: batch 3",
  scope: "Fix saeros hide-strap/fell-detail error (no strap in Silmarillion; fell into chasm of stream). Fix brandir location error (finds Níniel at Nen Girith, not Cabed-en-Aras). Fix nienor origin/error (went with Morwen, not sent by her; met Glaurung at Amon Ethir, not Nargothrond ruin).",

  characters: {
    // ── saeros: fix hide-strap and fell details ────────────────────────────────
    // Corpus: "took his sword and clothes, and set him to run naked as a hunted beast"
    // Corpus: "fell into the chasm of a stream, and his body was broken on a great rock in the water"
    "saeros": ["s",
      "A proud and overbearing courtier of [[thingol]] in Doriath, hostile to [[morwen]] and [[turin]]. His taunts at the king's table and his attempt to waylay Túrin in the woods helped drive Túrin from his first home in Doriath.",
      "At the feast in Menegroth, Saeros mocked Morwen and Túrin; Morwen answered him sharply, and Thingol rebuked him for his discourtesy. Later Saeros waylaid Túrin in the woods. Túrin overcame him, took his sword and clothes, and set him to run naked as a hunted beast through the woods. Saeros fled in terror, fell into the chasm of a stream, and his body was broken on a great rock in the water. The Elves blamed Túrin, who could not make them believe the truth and fled Doriath in exile; the tale follows his long road toward Nargothrond and [[glaurung]]. **Book source:** *The Silmarillion*, \"Of Túrin Turámbar\" (ch. 16)."],

    // ── brandir: fix location where he finds Níniel ───────────────────────────
    // Corpus: Brandir finds Níniel at Nen Girith (the Shuddering Water), not at Cabed-en-Aras.
    // She goes to Cabed-en-Aras alone after Glaurung's death; Brandir follows but is far behind.
    "brandir": ["s",
      "Brandir the Lame, chief of the Haleth in Brethil, was a healer and a kindly man. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her at Nen Girith, the Shuddering Water, and tries to lead her away; but she flees to Cabed-en-Aras, where she throws herself into the ravine. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],

    // ── nienor: fix origin of journey and location of Glaurung encounter ────────
    // Corpus: She went WITH Morwen (disguised), not sent by Morwen.
    // Corpus: Met Glaurung at Amon Ethir (Hill of Spies), "a league before the doors of Nargothrond", not at the ruin itself.
    "nienor": ["s",
      "Húrin and Morwen's daughter, named Nienor 'Mourning' at birth. She rode with her mother to seek Túrin, met Glaurung's eyes at Amon Ethir, and his spell wiped her memory clean. Found on Haudh-en-Elleth by Turambar, she was named Níniel 'Tear-maiden' and wed him not knowing he was her brother. When Glaurung died his last breath broke the spell — she remembered all, and leapt into the ravine of Cabed-en-Aras, Cabed Naeramarth the Leap of Dreadful Doom.",
      "Sent with Morwen to seek Túrin, she came to Amon Ethir, the Hill of Spies a league before Nargothrond's doors, and met Glaurung's eyes: the dragon's spell wiped her memory clean. Found and named Níniel — tear-maiden — she wed Turambar in Brethil not knowing he was her brother; when the dragon died his spell broke with him, and the truth came on the cliff-edge all at once. She leapt into the ravine of Cabed-en-Aras, whose name became Cabed Naeramarth, the Leap of Dreadful Doom."],
  },
};