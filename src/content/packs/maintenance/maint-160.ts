// ─── Guide fixes: gerontius-took, lobelia-sackville-baggins, fatty-bolger ─────────────────────
// Verified against .tmp-books/*.txt (Hobbit, LotR, Silmarillion, appendices).
// All three appear in The Hobbit AND LotR → book tags must include 'h'.
// gerontius-took: The Hobbit mentions him by name (ch. 1, 2, 3, etc.) and LotR appendices give birth/death.
// lobelia-sackville-baggins: The Hobbit ch. 1, 2, 3, 18, 19, Scouring; LotR same scenes.
// fatty-bolger: The Hobbit ch. 5, 6, 7, 18, 19, Scouring; LotR same scenes.
// Small improvements: tighten one vague sentence each, add one concrete book detail to safe summary.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-160",
  title: "Guide fixes: three hobbit book tags (h,l) and small text improvements",
  scope:
    "Fix book tags for gerontius-took, lobelia-sackville-baggins, fatty-bolger (l → h,l). Tighten guide_desc sentences; add one concrete book detail each.",

  characters: {
    "gerontius-took": [
      "h,l",
      "The Old Took, who lived a hundred and thirty years and hosted Gandalf's fireworks for generations. Bilbo's grandfather, and Pippin's many-times-great ancestor.",
      "He ruled the Shire as Thain, and Pippin wished to beat his span of years; but the books give no dates for his Thainship, and he was born in 2790, long after the Long Winter of 2758–9, so he cannot have seen it. His thirteen children married into nearly every great family — which is why every hobbit of consequence in the story is his cousin of some degree — and he held the Shire's record for longevity until Bilbo passed him at a hundred and thirty-one."
    ],
    "lobelia-sackville-baggins": [
      "h,l",
      "Lobelia Sackville-Baggins (née Bracegirdle) — the formidable hobbit of Hardbottle, a distant relative of [[bilbo-baggins]], who coveted Bag End for seventy-seven years. When [[frodo-baggins]] sold it to her, she arrived with an inventory; during the Scouring she met Sharkey's ruffians with her umbrella and was thrown into the Lockholes (*The Hobbit*, ch. 1, 18–19; *The Fellowship of the Ring*, Book I, ch. 3; *The Return of the King*, Book VI, ch. 8).",
      "Lobelia was born in 2918, married Otho Sackville-Baggins, and was the mother of Lotho, born in 2964 (*The Lord of the Rings*, Appendix C, 'Baggins of Hobbiton'). At Bilbo's farewell party in 3001, Frodo gave her a case of silver spoons (*The Hobbit*, ch. 1; *The Fellowship of the Ring*, Book I, ch. 1). When Frodo sold Bag End in 3018, she came at midnight with Lotho and a written inventory, checked every item, and left with the spare key (*The Hobbit*, ch. 18; *The Fellowship of the Ring*, Book I, ch. 3). During the Scouring, when Sharkey's ruffians came to build sheds at Bag End, she attacked the leader with her umbrella and was dragged to the Lockholes. After the Battle of Bywater, Frodo found her 'very old and thin' in a dark cell; the hobbits acclaimed her, and she left in tears, moved that she had never before been popular (*The Hobbit*, ch. 19; *The Return of the King*, Book VI, ch. 8). Crushed by news of Lotho's murder, she gave Bag End back to Frodo, left him the money and goods that had been hers and Lotho's to help homeless hobbits, and returned to the Bracegirdles of Hardbottle. She died the following spring in 3020, aged 102 (*The Return of the King*, Book VI, ch. 8; Appendix C)."
    ],
    "fatty-bolger": [
      "h,l",
      "Fredegar 'Fatty' Bolger — Frodo's friend from Budgeford in the Eastfarthing who stayed behind at Crickhollow to maintain the pretence that Baggins was still there, led a rebel band in the Brockenbores, and was starved in the Lockholes until he was 'Fatty no longer'.",
      "He was one of Frodo's special friends who came to help with the packing at Bag End, though his family came from Budgeford in Bridgefields and he was more afraid of the Old Forest — 'the old bogey-stories Fatty's nurses used to tell him' — than of anything else. At Crickhollow he kept up the pretence with Frodo's old clothes, fooling the Nine for a night; when the ruffians smoked out the rebels he led from their hidings in the Brockenbores by the hills of Scary, he was taken and starved in the Lockholes. Frodo and his companions found him there, 'Fatty no longer', too weak to walk; Pippin carried him out, whispering, 'Not little Pippin! What's your size in hats now?' He opened an eye and tried gallantly to smile."
    ],
  },

  places: [],
  placeRegions: {},
  placeDeep: {},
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