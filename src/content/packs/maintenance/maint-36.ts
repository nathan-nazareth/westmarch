// ─── Maintenance pack 36 — Vala book-tag fixes & phrasing (Manwë, Nienna) ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. MANWË — books tag "s" → "s,l". Manwë appears in LOTR Appendices index
//    ("Elder King (Manwë) 235", "Mannish languages see Men: languages of Manwë (Elder King) 235").
//    The safe summary says "King of the gods"; the books say "King of Arda".
//    It says "sees almost everything"; the books give his sight through air
//    ("his eyes alone pierced through the night").
//    Add book-attested concrete detail: "Manwë and Varda loved most the Vanyar".
//
// 2. NIËNNA — books tag "s" is correct (Silmarillion only).
//    Safe summary: "goddess" → "Vala" (she is one of the Aratar, High Ones of Arda).
//    "She taught mercy" → "She taught pity and patience" (book-attested: of her Olórin learned pity and patience).
//    Deep: remove unattributed quote "who said he learned more from her than from any other".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-36",
  title: "Vala book-tag fixes & phrasing: Manwë, Nienna",
  scope:
    "Fix Manwë's books tag s → s,l (LOTR Appendices index); tighten vague claims; add book-attested concrete detail to Manwë's safe summary; rephrase Nienna's summary from book-attested wording; drop unattributed quote from Nienna's deep text.",

  characters: {
    // ── Manwë: books tag "s" → "s,l" ──
    "manwe": ["s,l",
      "King of Arda and master of the skies. He rules from Taniquetil, the highest mountain of the world, and his sight goes through air and cloud. The Vanyar are his most beloved people; Morgoth was his brother and his enemy.",
      "Manwë will not leave his throne until the final battle, when Morgoth returns through the Door of Night. In the Second Prophecy the last war ends with his brother's final defeat and the remaking of the world — but that lies beyond all the tales."],

    // ── Nienna: books tag "s" stays ──
    "nienna": ["s",
      "The Vala of grief and pity. She taught pity and patience, and her pupil Olórin — the Maia who would become Gandalf — kept her lessons close.",
      "She weeps for the marring of Arda itself, and those who hearken to her learn pity in grief — chief among them Olórin, the Maia who would become Gandalf."],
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
