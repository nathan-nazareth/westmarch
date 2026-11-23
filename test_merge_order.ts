import { PACKS } from "./src/content/packs/index.js";

let out: Record<string, string[]> = {};
let seen: Record<string, string> = {};
let dup: string[] = [];

for (const p of PACKS) {
  for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
    for (const s of slugs) {
      if (seen[s] && seen[s] !== region) {
        if (!dup.includes(s)) dup.push(s);
      }
      seen[s] = region;
    }
    out[region] = [...new Set([...(out[region] ?? []), ...slugs])];
  }
}

console.log("Duplicates found:", dup);
console.log("\nnear-harad in regions:");
for (const [region, slugs] of Object.entries(out)) {
  if (slugs.includes("near-harad")) console.log("  " + region);
}

console.log("\northanc in regions:");
for (const [region, slugs] of Object.entries(out)) {
  if (slugs.includes("orthanc")) console.log("  " + region);
}
