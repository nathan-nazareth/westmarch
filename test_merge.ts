import { PACKS } from "./src/content/packs/index.js";

let out: Record<string, string[]> = {};
for (const p of PACKS) {
  for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
    out[region] = [...new Set([...(out[region] ?? []), ...slugs])];
  }
}

console.log("=== MERGED PLACE REGIONS ===");
for (const [region, slugs] of Object.entries(out)) {
  console.log(region + ": " + slugs.join(", "));
}

console.log("\n=== orthanc ===");
console.log(out["The Misty Mountains & the North"]?.includes("orthanc"));

console.log("\n=== far-harad ===");
console.log(out["The Far East, Far South & Outer World"]?.includes("far-harad"));
