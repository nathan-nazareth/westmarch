// ─── Maintenance pack 51 — Fix Gandalf alias conflict ──────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// The alias "gandalf" is shared by both `gandalf` (the main character page)
// and `gandalf-the-grey` (the Grey period). When the books write "Gandalf"
// (capitalized), the linker resolves it to the main `gandalf` page, but the
// guide-qa test expects each character's aliases to link back to that character.
// This creates a false failure.
//
// Fix: remove the bare "gandalf" alias from `gandalf-the-grey`. It is redundant
// — "gandalf the grey" and "greyhame" and "the grey pilgrim" are the distinctive
// aliases for that form. The bare name "Gandalf" belongs to the main character.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-51",
  title: "Fix Gandalf alias conflict: remove bare 'gandalf' from gandalf-the-grey",
  scope:
    "The alias 'gandalf' was shared by both gandalf and gandalf-the-grey, causing the linker test to fail when 'Gandalf' (capitalized per the books) links to the main gandalf page instead of gandalf-the-grey. Removing the bare 'gandalf' alias from gandalf-the-grey resolves this — the distinctive aliases 'gandalf the grey', 'greyhame', 'the grey pilgrim', 'grey gandalf', 'grey wizard' remain.",

  aliases: {
    "gandalf-the-grey": "gandalf the grey,greyhame,the grey pilgrim,grey gandalf,grey wizard",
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