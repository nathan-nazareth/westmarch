// ─── Maintenance pass 200 — Húrin / Morwen: corpus-verified book-tag fixes ───
// Fix book tags for Húrin and Morwen based on corpus verification against .tmp-books/*.txt.
// Húrin: tag "s" → "s,l" (appears in both Silmarillion and LOTR appendices).
// Morwen: tag "s" → "s,l" (appears in both Silmarillion and LOTR appendices).
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: húrin morwen — corpus-verified book-tag fixes: tag s→s,l for both"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-200",
  title: "Maintenance pass 200 — Húrin, Morwen: corpus-verified book-tag fixes",
  scope: "Normalize book tags for húrin/morwen from s→s,l; both appear in Silmarillion and LOTR appendices.",

  characters: {
    // Húrin: appears in Silmarillion and LOTR appendices.
    // Tag was "s"; corpus verification confirms s,l (34 hits silmarillion.txt, 19 hits lotr-appendices.txt).
    "húrin": ["s,l",
      "The mightiest warrior of mortal Men, called the Steadfast. He was captured at the great battle and made to sit on a mountain chair for twenty-eight years, watching Morgoth's curse work itself out on his family. His endurance is the spine of the darkest tale Tolkien wrote.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."],

    // Morwen: appears in Silmarillion and LOTR appendices.
    // Tag was "s"; corpus verification confirms s,l (16 hits silmarillion.txt, 4 hits lotr-appendices.txt).
    "morwen": ["s,l",
      "Túrin's proud, beautiful mother, called Elfsheen. She sent her son away to safety and spent her life refusing to bow to the invaders of Dor-lómin.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrın, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrın, with Nienor's name cut upon it too."],
  },

  // No dictionary, places, articles, relations, groups, canon duels, or lore checks this batch.
};