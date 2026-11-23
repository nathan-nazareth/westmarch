/* eslint-disable @typescript-eslint/no-unused-vars */
// ─── Maintenance pack 41 — Book-tag audit: Silmarillion & LOTR cross-references ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. VALINOR — tag s → s,l
//    LOTR narrative: Fellowship Prologue "the knees of Valinor", Return of the King
//    "song of Valinor", plus extensive Appendices index coverage.
// 2. EREGION — tag s → s,l
//    LOTR narrative: Fellowship "in Eregion long ago many elven rings were made",
//    Return of the King "passed into Eregion", plus extensive Appendices coverage.
// 3. FORNOST — tag s → s,l
//    LOTR narrative: Fellowship "high king at fornost", Return of the King
//    "at Fornost said Aragorn", plus extensive Appendices coverage.
// 4. MIRKWOOD — tag h,l → h,l,s
//    The Silmarillion (Of the Rings of Power): "the dark lord arose in mirkwood
//    again now of old the name of that forest was greenwood the great".
// 5. DOL GULDUR — tag h,l → h,l,s
//    The Silmarillion (Of the Rings of Power): "all folk feared the sorcerer
//    of dol guldur... he went to dol guldur and the sorcerer fled from him".
// 6. ISENGARD — tag h,l → h,l,s
//    The Silmarillion (Of the Rings of Power): "in the circle of angrenost
//    which men called isengard they made the pinnacle of orthanc".
// 7. MOUNT GRAM — tag s → l
//    Mount Gram is a LOTR-era place (Battle of Greenfields, TA 2747). The
//    Silmarillion narrative contains no mention of Mount Gram; it appears in
//    LOTR Appendices (Appendix A Durin's Folk) and Fellowship Prologue
//    ("the goblins of Mount Gram"). Tag corrected to l.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-41",
  title: "Book-attribution fixes: Silmarillion & LOTR cross-references",
  scope:
    "Add missing l/s tags where corpus proves cross-book appearance; remove s from Mount Gram (LOTR-only place).",

  // ── Places: fix book tags (copy full current rows, adjust books field) ──
  places: [
    // ── VALINOR: s → s,l ──
    [
      "valinor",
      "Valinor",
      "the Blessed Realm",
      "s,l",
      "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."
    ],
    // ── EREGION: s → s,l ──
    [
      "eregion",
      "Eregion (Hollin)",
      "realm",
      "s,l",
      "The realm of the Gwaith-i-Mírdain, the Jewel-smiths, where Celebrimbor forged the Rings of Power. Destroyed by Sauron in SA 1697."
    ],
    // ── FORNOST: s → s,l ──
    [
      "fornost",
      "Fornost Erain (Norbury)",
      "city",
      "s,l",
      "The capital of Arthedain after Annúminas was abandoned, called Norbury by the Bree-folk. The Witch-king took it in TA 1945 and was its master again in TA 1974, when Arvedui was lost in the Bay of Forochel."
    ],
    // ── MIRKWOOD: h,l → h,l,s ──
    [
      "mirkwood",
      "Mirkwood",
      "forest",
      "h,l,s",
      "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."
    ],
    // ── DOL GULDUR: h,l → h,l,s ──
    [
      "dol-guldur",
      "Dol Guldur",
      "fortress",
      "h,l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."
    ],
    // ── ISENGARD: h,l → h,l,s ──
    [
      "isengard",
      "Isengard",
      "fortress",
      "h,l,s",
      "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."
    ],
    // ── MOUNT GRAM: s → l ──
    [
      "mount-gram",
      "Mount Gram",
      "mountain",
      "l",
      "The mountain in the Misty Mountains above which the Battle of Greenfields was fought, TA 2747, where Bandobras Took slew the goblin Golfimbul. The goblins of Mount Gram are named in the Fellowship Prologue and the Appendices; the Silmarillion does not name this mountain."
    ],
  ],

  // Empty collections for the fields this pack does not touch.
  characters: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
  roster: [],
};
