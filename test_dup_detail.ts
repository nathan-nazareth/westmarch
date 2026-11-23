import { PACKS } from "./src/content/packs/index.js";

for (const p of PACKS) {
  for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
    if (slugs.includes("near-harad")) {
      console.log(`${p.id}: ${region} -> [${slugs.join(", ")}]`);
    }
  }
}
