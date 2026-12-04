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

// Compat views for the tools: the female list keyed by slug, and the set of
// species that read as human.
export const FEMALE_HUMANS: Record<string, true> = Object.fromEntries(
  [...FEMALES].map((s) => [s, true as const]),
);
export const HUMAN_SPECIES = MEN_SPECIES;

export function kindOf(slug: string, species: string): string {
  if (MEN_SPECIES.has(species) && FEMALES.has(slug)) {
    return "Woman";
  }
  return species;
}
