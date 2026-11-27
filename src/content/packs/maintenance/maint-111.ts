// Maintenance pack 111 — amras diacritic fix and aerin deepening
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
//
// This pack corrects the diacritic in amras (Fëanor not Fænor)
// and adds a book-attested detail to aerin's safe summary.
//
// Characters: keyed by slug; later packs override. Copy full [books, desc, deep].

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-111",
  title: "Amras diacritic fix and Aerin detail batch 111",
  scope:
    "Fix the ê → ë diacritic in amras; add book-attested detail to aerin's safe summary.",

  characters: {
    // ── Amras: fix diacritic Fêonor → Fëanor ────────────────────────────────
    "amras": ["s",
      "The younger twin of Amrod, one of Fëanor's seven sons to fall at the Mouths of Sirion.",
      "He and Amrod were the youngest of the house. At the Mouths of Sirion, where the sons of Fëanor assaulted Elwing's people and took the Havens by force, both brothers died in the surf; the Silmaril escaped them, and their oath was unfulfilled."
    ],

    // ── Aerin: add book-attested detail to safe summary ─────────────────────
    // Aerin secretly succoured Morwen in Dor-lómin (Silmarillion, "Narn i Chîn Húrin")
    // and died without a recorded end. The safe summary now names the corpus fact.
    "aerin": ["s",
      "Húrin's kinswoman in occupied Dor-lómin, taken as wife by the Easterling Brodda — who secretly succoured Morwen, Morwen's only elven aid while she was poor and without aid.",
      "She it was who told Túrin, in Brodda's hall, that Morwen had gone north to Doriath to seek her son; the truth of it loosed the last threads of Glaurung's spell, and Túrin slew Brodda that night with the Easterlings who feasted with him. The Silmarillion records no more of Aerin's own end."
    ],
  },

  // No place, dictionary, or canon-duel changes this batch.
};