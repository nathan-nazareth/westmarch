// ─── Gender ──────────────────────────────────────────────────────────────────
// The roster records each fighter's race; the guide also prints that race as a
// label. English marks one race-name for gender: the male of Men is a "man",
// the female a "woman". Every other race-name (Elf, Dwarf, Hobbit) and every
// people-name (Númenórean, Dúnedain, Drúedain) is unmarked in English, so it
// stands for both sexes.
//
// So a woman of Men must not be labelled "Man". This module is the one place
// that knows who she is: keyed by slug, like EXTRA_ALIASES in aliases.ts.
// Books only: these are the women of the Secondborn, by name.
import { PACK_FEMALES } from "../content/packs/index.js";

const BASE_FEMALE_HUMANS: Record<string, true> = {
  // the Haladin chieftain; the folk took her name
  "haleth": true,
  // Túrin's mother, of Dor-lómin
  "morwen": true,
  // Húrin's daughter
  "nienor": true,
  // the Shieldmaiden of Rohan
  "eowyn": true,
  // first Ruling Queen of Númenor
  "tar-ancalime": true,
  // Queen of Gondor
  "beruthiel": true,
  // Eldest of the women of the Houses of Healing
  "ioreth": true,
  // Húrin's kinswoman, wife of Brodda
  "aerin": true,
  // Imrahil's daughter, Queen of Rohan
  "lothiriel": true,
  // Denethor's wife of Dol Amroth
  "finduilas-of-dol-amroth": true,
};

// Human species in the roster.
export const HUMAN_SPECIES = new Set([
  "Man",
  "Númenórean",
  "Dúnedain",
  "Drúedain",
]);

// The kind of being as a reader should see it. "Man" is the one race-name that
// is a male noun in English, so the women of Men read "Woman". The other human
// people-names are unmarked and stand as written.
// The portrait and guide routes ask for the same fighters' kinds over and
// over, and the answer depends only on the slug + species pair, so memoize
// it: a repeat ask pays one map lookup instead of the record probe. The
// roster is finite, so the cache is bounded by it and nothing is retained
// past the kinds ever printed.
const KIND_CACHE: Map<string, string> = new Map();
export function kindOf(slug: string, species: string): string {
  const key = slug + "\0" + species;
  const cached = KIND_CACHE.get(key);
  if (cached !== undefined) return cached;
  const kind = species === "Man" && FEMALE_HUMANS[slug] ? "Woman" : species;
  KIND_CACHE.set(key, kind);
  return kind;
}

/** Every woman of Men, so her page reads "Woman" and not "Man". */
export const FEMALE_HUMANS: Record<string, true> = { ...BASE_FEMALE_HUMANS };
for (const slug of PACK_FEMALES) FEMALE_HUMANS[slug] = true;
