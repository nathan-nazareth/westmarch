// ─── Maintenance pack 95 — book-tag corrections from corpus sweep ───
// OWN THIS FILE ALONE. Do not edit any other source file.
//
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   durins-bane:    corpus shows LOTR only — tag l,s → l (over-claims s)
//   dori:           corpus shows LOTR + Silmarillion — tag h → h,l,s (under-claims l,s)
//   earnur:         corpus shows Silmarillion (Akallabêth) + LOTR — tag l → l,s (under-claims s)
//   gandalf-the-grey: corpus shows Silmarillion (Olórin) + LOTR + The Hobbit — tag h,l → h,l,s (under-claims s)
//
// Only the books tag changes. Desc and deep text are copied in full from the
// pack that currently owns each entry (later packs override earlier ones).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-95",
  title: "Book-tag corrections: durins-bane, dori, earnur, gandalf-the-grey",
  scope:
    "Fix one clear over-claim (durins-bane l,s→l) and three clear under-claims (dori h→h,l,s; earnur l→l,s; gandalf-the-grey h,l→h,l,s). Verified against corpus grep.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── durins-bane: owned by maint-78 with tag l,s → fix to l ──
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],

    // ── dori: owned by maint-89 with tag h → fix to h,l,s ──
    "dori": ["h,l,s",
      "One of Thorin Oakenshield's companions to Erebor, of the House of Durin. He survived the Battle of Five Armies and lived out his days in Dale.",
      "Of the companions who went with Thorin to Erebor, Ori, Nori, and Dori were of Durin's Folk, remote kinsmen of Thorin. Seven survived the Battle of Five Armies: Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. Dori dwelt thereafter in Dale under the Mountain, honoured and wealthy, until his long life ended."],

    // ── earnur: owned by maint-0X with tag l → fix to l,s ──
    // maint-0X's own sweep comment says "earnur: the Silmarillion names Eärnur
    // son of Eärnil — add s to l" but the tag was never changed. Done here.
    "earnur": ["l,s",
      "The last King of Gondor, who rode alone to a challenge from the Witch-king and was never seen again. After him, Stewards ruled for nearly a thousand years — until Aragorn.",
      "He was a fighting king, victor of Fornost against the Witch-king's host, but rode from that field taunted by the wraith lord. In TA 2050 the challenge came again, and against all counsel Eärnur went to Minas Morgul with a small escort, and passed the gate, and was seen no more. No tomb, no doom; the Steward Mardil ruled in his name, and the King's line waited a thousand years in the North."],

    // ── gandalf-the-grey: owned by maint-0X with tag h,l → fix to h,l,s ──
    // Gandalf is Olórin of the Silmarillion; the corpus attests him in all three books.
    "gandalf-the-grey": ["h,l,s",
      "The wizard in his grey robes — Olórin sent west in a grey robe, his power deliberately bounded by the Valar. He carried Glamdring and Narya, wandered the West for two thousand years, and led the Fellowship to Moria.",
      "At the Bridge of Khazad-dûm he broke the Balrog in its ruin — on the peak of Celebdil he threw it down in its ruin, and died of the winning. He returned as Gandalf the White, greater than before. At the Grey Havens Círdan surrendered his ring to Mithrandir — the Ring of Fire, Narya — 'for your labours will be heavy; but it will support you in the weariness that you have taken upon yourself.'"],
  },

  places: [],
  placeRegions: {},
  placeDeep: {
    // celduin: owned by maint-94 with no deep text — add book-attested ending
    "celduin": "The River Running flows south from the Grey Mountains past Erebor and Esgaroth to the Long Lake, where it joins the Running Stream and the waters of the Long Lake before running south again toward the Anduin.",
  },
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
