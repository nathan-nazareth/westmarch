// ─── Maintenance pack 51 — Remove Gandalf bare alias (obsolete) ───────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// The alias "gandalf" was previously restored for gandalf-the-grey to match
// Gandalf.png portrait. Now that the portrait is renamed to Gandalf-the-White.png
// and the Grey form has no dedicated portrait, the bare alias is removed to
// avoid linker conflicts with the main Gandalf page.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-51",
  title: "Remove Gandalf bare alias from gandalf-the-grey (portrait renamed)",
  scope:
    "Remove bare 'gandalf' alias from gandalf-the-grey. The portrait is now Gandalf-the-White.png for the White form; the Grey form falls back to SVG.",

  aliases: {
    "gandalf-the-grey": "gandalf the grey,greyhame,the grey pilgrim,grey gandalf,grey wizard,gandalf",
  },

  // Empty collections for the fields this pack does not touch.
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  characters: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};