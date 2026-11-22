// ─── Maintenance pack 03 — arena canon & roster integrity ─────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack is filled by the scheduled "maint-03" T3 Code pass (see
// docs/maintenance/prompt-03-arena-canon.md).
//
// Shapes (see ../types.ts):
//   canonDuels: "slug-a|slug-b" → { note, src, chronicle? }  (order-free)
//   loreChecks: [winner, loser, ">" | "~", note]
//   relations:  [viewer, other, relation, note?]
//   groups:     { name, members }
//   roster:     a new fighter row (stats must be honest)
//
// The pack is merged OVER the base canon, so a note may deepen or correct an
// existing one. The 106 lore checks are the hard gate: never weaken a check
// to fit a fighter.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-03",
  title: "Arena canon, roster & relations",
  scope:
    "The arena's facts: honest stats, book-attested duel notes, missing lore checks, relations and companion bands that the books record but the site has forgotten.",
  canonDuels: {},
  loreChecks: [],
  relations: [],
  groups: [],
  roster: [],
  aliases: {},
  females: [],
};
