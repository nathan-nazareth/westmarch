// Maintenance pack: book-verification corrections (batch X)
// Fixes clear book-attribution errors and tightens thin entries found by corpus sweep.
// Rule: copy current text in full; only change the books tag or tighten phrasing.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-verification corrections: batch X",
  scope: "Fix Saeros Morwen→Túrin error; tighten Huan 'very good dog' colloquialism; sharpen Brandir with book-attested 'heir of the house of Haleth'.",

  characters: {
    // ── Saeros: fix factual error — he mocked TÚRIN, not Morwen ──
    "saeros": ["s",
      "The proud counsellor of Doriath who mocked [[turin]] at the king's table. Túrin stripped him and drove him naked through the woods at sword-point — the poke in the buttock — and Saeros ran himself off a cliff.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods to settle it. Túrin mastered him, took his sword and his clothes, and whipped him naked into the trees as a hunted deer — and Saeros, terror-mad, leapt a stream and dashed his head on the rocks below. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    // ── Huan: tighten colloquial 'very good dog' in desc ──
    "huan": ["s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron himself and won, loved Lúthien, and met his end at last in joy — faithful to his doom.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, broke Carcharoth at the gates of Doriath as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."],

    // ── Brandir: add book-attested 'heir of the house of Haleth', tighten phrasing ──
    "brandir": ["s",
      "Brandir the Lame, heir of the house of Haleth, ruled the People of Brethil from Ephel Brandir upon Amon Obel. A healer and a kindly man, he trusted in secrecy over war. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],
  },

  // No places, dictionary, canon duels, or lore checks this batch.
};