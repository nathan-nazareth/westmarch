// ─── Maintenance pack 01 — guide entries: characters & places ─────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack is filled by the scheduled "maint-01" T3 Code pass (see
// docs/maintenance/prompt-01-guide-entries.md). Every entry here is merged
// OVER the shipped guide content, so a character or place can be deepened
// without touching the base files — but an entry here REPLACES the shipped
// one, so always copy the current text in full before you edit it.
//
// Shapes (see ../types.ts):
//   characters:  slug → [books, safe summary, ending behind the lamp]
//   places:      [slug, name, type, books, description]
//   placeDeep:   slug → the ending behind the lamp
//   placeRegions: "region heading" → [slugs filed under it]
//   placeAliases: slug → [other names the books give it]
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-01",
  title: "Guide entries: characters & places",
  scope:
    "Book-checked passes over the character and place pages: verify every claim against the corpus, keep the safe summary and the spoiler-gated ending apart, deepen thin pages, add the places that are missing.",
  characters: {},
  places: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
};
