// ─── Maintenance pack 02 — dictionary & long-form articles ────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack is filled by the scheduled "maint-02" T3 Code pass (see
// docs/maintenance/prompt-02-dictionary-articles.md).
//
// Shapes (see ../types.ts):
//   dictionary: [word, gloss, origin ("" or a language), books]
//   articles:   { slug, title, kicker?, body }
//
// The seed rejects a duplicate dictionary word (case- and accent-insensitive),
// so a word that already exists in src/content/guide/dictionary.ts must be
// improved there, not added here.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-02",
  title: "Dictionary & long-form articles",
  scope:
    "The reference half of the Red Book: words that deserve an entry, glosses that are thin or wrong, and long-form articles that need another paragraph or a truer source.",
  dictionary: [],
  articles: [],
};
