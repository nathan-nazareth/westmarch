import { PACKS } from "./src/content/packs/index.js";
import type { Pack } from "./src/content/packs/types.js";

const out: Record<string, string[]> = {};
for (const p of PACKS) {
  for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
    console.log("Pack", p.id, "region", region, "slugs", slugs);
    out[region] = [...new Set([...(out[region] ?? []), ...slugs])];
  }
}
console.log("=== Merged ===");
for (const [region, slugs] of Object.entries(out)) {
  if (slugs.includes("icebay-of-forochel")) {
    console.log("FOUND icebay in", region);
  }
}
if (!Object.values(out).flat().includes("icebay-of-forochel")) {
  console.log("icebay NOT FOUND in any region!");
}
