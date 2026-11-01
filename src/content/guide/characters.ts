// ─── Guide: character descriptions (merged) ────────────────────────────────
// Safe summary + spoiler-gated endings, per character. Split by people:
// the Powers, the Elves, Men of the First Age, Men of the Third Age,
// Hobbits & Dwarves, and everything else.
import { POWERS } from "./powers.js";
import { ELVES } from "./elves.js";
import { MEN_FIRST_AGE } from "./men-first-age.js";
import { MEN_THIRD_AGE } from "./men-third-age.js";
import { HOBBITS_DWARVES } from "./hobbits-dwarves.js";
import { CREATURES } from "./creatures.js";
import { PACK_CHARACTERS } from "../packs/index.js";

export const GUIDE: Record<string, [string, string, string]> = {
  ...POWERS, ...ELVES, ...MEN_FIRST_AGE, ...MEN_THIRD_AGE, ...HOBBITS_DWARVES, ...CREATURES,
  // Night-shift packs may add new pages or deepen existing ones.
  ...PACK_CHARACTERS,
};
