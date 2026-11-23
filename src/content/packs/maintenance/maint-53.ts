// ─── Maintenance pack 53 — Fix Mablung alias conflict ──────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// The alias "mablung" is shared by both `mablung` (the main character page)
// and `mablung-of-ithilien` (the Ithilien Ranger period). When the books write "Mablung"
// (capitalized), the linker resolves it to the main `mablung` page, but the
// guide-qa test expects each character's aliases to link back to that character.
// This creates a false failure.
//
// Fix: remove the bare "mablung" alias from `mablung-of-ithilien`. It is redundant
// — "ranger mablung" and "mablung of gondor" are the distinctive
// aliases for that form. The bare name "Mablung" belongs to the main character.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-53",
  title: "Fix Mablung alias conflict: remove bare 'mablung' from mablung-of-ithilien",
  scope:
    "The alias 'mablung' was shared by both mablung and mablung-of-ithilien, causing the linker test to fail when 'Mablung' (capitalized per the books) links to the main mablung page instead of mablung-of-ithilien. Removing the bare 'mablung' alias from mablung-of-ithilien resolves this — the distinctive aliases 'ranger mablung', 'mablung of gondor' remain.",

  aliases: {
    "mablung-of-ithilien": "ranger mablung,mablung of gondor",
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