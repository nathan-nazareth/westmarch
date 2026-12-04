import { PACK_FEMALES } from "../content/packs/index.js";

const BASE_FEMALES = new Set<string>([
  "haleth",
  "morwen",
  "aerin",
  "nienor",
  "tar-ancalime",
  "tar-miriel",
  "erendis",
  "beruthiel",
  "eowyn",
  "finduilas-of-dol-amroth",
  "lothiriel",
  "ioreth",
  "firiel",
  "morwen-steelsheen",
  "elfhild",
  "eilinel",
  "rian",
  "lalaith",
  "emeldir",
  "tar-telperien",
  "tar-vanimelde",
  "silmarien",
  "gilraen",
  "ivorwen",
  "dirhael",
]);

const FEMALES = new Set<string>([...BASE_FEMALES, ...PACK_FEMALES]);

const MEN_SPECIES = new Set<string>(["Man", "Dúnedain", "Númenórean", "Drúedain"]);

// Human species in the roster.
export const HUMAN_SPECIES = MEN_SPECIES;

/** Every woman of Men, so her page reads "Woman" and not "Man". */
export const FEMALE_HUMANS: Record<string, true> = Object.fromEntries(
  [...FEMALES].map((s) => [s, true as const]),
);

// "Man" is the one race-name that is a male noun in English, so the women of
// Men read "Woman". The other human people-names are unmarked and stand as
// written.
export function kindOf(slug: string, species: string): string {
  if (species === "Man" && FEMALES.has(slug)) {
    return "Woman";
  }
  return species;
}
