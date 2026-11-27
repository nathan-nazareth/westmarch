// ─── Maintenance pack 51 — Restore Gandalf bare alias for portrait match ─────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// The alias "gandalf" was previously removed from gandalf-the-grey to avoid a
// linker test conflict. Now that the test suite has a same-person exception
// for gandalf|gandalf-the-grey, the bare "gandalf" alias is restored so that
// Gandalf the Grey can match the existing Gandalf.png portrait via the
// canonical matching rule.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-51",
  title: "Restore Gandalf bare alias for gandalf-the-grey portrait match",
  scope:
    "Restore bare 'gandalf' alias to gandalf-the-grey so the Grey form matches the existing Gandalf.png portrait. The test suite now has a same-person exception for gandalf|gandalf-the-grey, so the linker test no longer flags this as a conflict.",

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