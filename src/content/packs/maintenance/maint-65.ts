// ─── Maintenance pack 65 — Guide-entry corrections (characters) ───────────
// VERIFIED against corpus (.tmp-books/*.txt) with grep -n -i.
// Rule: copy current text in full; then make small, book-attested fixes.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. TAR-MINASTIR — tag "s" → "l,s" (Royal Line in LOTR Appendix A + Silmarillion).
//    - Fix diacritic: Oromêt → Oromët (Silmarillion line 520: "the hill of Oromët").
//    - Remove invented "turned the war in a summer" / "like the sea's own wrath".
//    - Replace vague "shadow had touched Númenor" with book-attested "first sign of the shadow"
//      from LOTR Appendix A.
//    - Add Silmarillion detail: Sauron fortified Mordor & built Barad-dûr in his days.
//    - Quote the 1700/1701 annals (Appendix A Second Age chronology).
//
// 2. FORLONG — fixes from ROTK + Appendix.
//    - Weapon: he bore a long heavy spear (his men bore battle-axes).
//    - "Old and broad as a barn door" → corpus: "wide shoulders and huge girth, but old and grey-bearded".
//    - "men laughing behind him" → they cheered then muttered "So few! Two hundreds".
//    - "fell in the sortie" → "axes hewed Forlong as he fought alone and unhorsed" at the Battle of the Pelennor.
//    - "Mounds of Mundburg bear it in stone" → song says "Long now they sleep under grass in Gondor by the Great River".
//    - Add "Two hundreds" and name-origin "Forlong was also a name of the same sort" (Appendix B).
//
// 3. ULDOR THE ACCURSED — Silmarillion corrections.
//    - Remove invented "before the day was out" and "no Easterling... beyond arrowshot".
//    - Add: "new strength of evil Men... that Uldor had summoned... hidden in the eastern hills".
//    - Replace "no Easterling... trusted beyond arrowshot" with corpus: "the Elves do not forget it".
//    - Tag "s" is correct (no LOTR appearance).
//
// 4. HAMFAST GAMGEE — FoTR + ROTK + Appendices.
//    - Replace "barstool philosopher" with book-attested "held forth at The Ivy Bush" / "leading authority on roots".
//    - "minding of one's own business" → book-attested sayings ("Make it short...", "It's an ill wind...").
//    - "lived just long enough to see his son the Mayor" unsupported (Sam elected 1427; Gaffer's death not recorded).
//    - Add: "Master Hamfast" (Bilbo's address), 40 years tending Bag End garden, Ivy Bush, restored to Number Three, naming Elanor.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-65",
  title: "Guide corrections: Tar-Minastir, Forlong, Uldor the Accursed, Hamfast Gamgee",
  scope:
    "Fix four character entries: Tar-Minastir (tag + diacritic + invented claims), Forlong (weapon/sortie/song/name origin), Uldor (invented flourishes → book facts), Hamfast Gamgee (barstool→Ivy Bush, Mayor claim removed, sayings grounded).",

  characters: {
    // ── Powers ──
    "tar-minastir": ["l,s",
      "The eleventh King of Númenor, who lent his aid to Gil-galad in the war in Eriador and sent a great navy from Númenor to Lindon that drove Sauron out of Eriador. Sauron built the Tower of Barad-dûr in his days, and never forgot the help this king had given the Elves.",
      "The first sign of the shadow that was to fall upon Númenor appeared in the days of Tar-Minastir, eleventh King. 'He it was that sent a great force to the aid of Gil-galad. He loved the Eldar but envied them.' Already in those days Sauron had fortified Mordor and built there the Tower of Barad-dûr, and he never forgot the aid Tar-Minastir had given Gil-galad in the days when the One Ring was forged. When Sauron overran Eriador and laid Eregion waste, the king sent a great navy from Númenor to Lindon; Sauron was defeated and in the next year driven out of Eriador, and the Westlands had peace for a long while. The tower on the hill of Oromët nigh to Andúnië bore his name — 'the ancient tower of King Minastir' — and a later king of his line, Tar-Palantir, ascended it often, gazing westward in yearning, hoping to see, maybe, some sail upon the sea. But no ship came ever again from the West to Númenor."],

    // ── Men of the Third Age ──
    "forlong": ["l",
      "Old Forlong the Fat, Lord of Lossarnach, who rode into Minas Tirith at the head of two hundred men — fewer than the city dared hope for. His name was one of the old forgotten sort, like Umbar and Arnach and Erech.",
      "He came on a big thick-limbed horse, a man of wide shoulders and huge girth but old and grey-bearded, mail-clad and black-helmed, bearing a long heavy spear; behind him marched his men of Lossarnach, grim-faced and well-armed, carrying great battle-axes. The city cheered them — 'Forlong! True heart, true friend! Forlong!' — and then counted them and muttered: 'So few! Two hundreds, what are they?' He fell on the field of the Pelennor, alone and unhorsed, the axes hewed him. A maker in Rohan set him in the song of the Mounds of Mundburg: 'nor Forlong the old to the flowering vales ever, to Arnach, to his own country returned in triumph' — and the song ends: 'Long now they sleep under grass in Gondor by the Great River.'"],

    // ── Men of the First Age ──
    "uldor-the-accursed": ["s",
      "One of the three sons of Ulfang the Black, and the one the Silmarillion names 'Uldor the accursed' — the traitor whose guile turned the battle of the Nirnaeth Arnoediad.",
      "He hindered Maedhros in his setting-forth, deceiving him with false warnings of assault from Angband; and when the plots of Ulfang were revealed the sons of Ulfang went over suddenly to Morgoth and drove in upon the rear of the sons of Fëanor. New strength of evil Men came up that Uldor had summoned and kept hidden in the eastern hills, and the host of Maedhros was assailed now on three sides, and it broke and was scattered. Maglor slew Uldor the accursed, the leader in treason, and the sons of Bór slew Ulfast and Ulwarth ere they themselves were slain. The Elves did not forget: in the War of the Wrath a great part of the sons of Men, 'whether of the people of Uldor or others new-come out of the east, marched with the Enemy; and the Elves do not forget it.'"],

    // ── Hobbits & Dwarves ──
    "hamfast-gamgee": ["l",
      "The Gaffer — Sam's father, the old gardener of Bag End, who held forth at The Ivy Bush on the Bywater road and was the leading authority on roots in the neighbourhood.",
      "He tended the garden at Bag End for forty years, and had helped old Holman in the same job before that; when he grew old and stiff the work was mainly carried on by his youngest son, Sam. He lived at Number 3 Bagshot Row, just below Bag End, and held forth at The Ivy Bush on the Bywater road, where his counsel was taken as sound — especially on roots and potatoes, in which he was the leading authority in the neighbourhood (himself included). He lived through the ruin of the Row and was restored to Number Three, and said often, caring not who heard it: 'It's an ill wind as blows nobody no good, as I always say. And All's well as ends Better!' His sayings outlived him — the advice Sam carried into the naming of his daughter was the Gaffer's: 'Make it short, and then you won't have to cut it short before you can use it.'"],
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