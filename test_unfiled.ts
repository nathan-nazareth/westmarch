import { PACKS } from "./src/content/packs/index.js";

let out: Record<string, string[]> = {};
for (const p of PACKS) {
  for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
    out[region] = [...new Set([...(out[region] ?? []), ...slugs])];
  }
}

const allSlugs = new Set<string>();
for (const [region, slugs] of Object.entries(out)) {
  for (const s of slugs) allSlugs.add(s);
}

for (const region of Object.keys(out)) {
  for (const s of out[region]) {
    if (!s.startsWith("far-") && !s.startsWith("orthanc")) continue;
  }
}

// list all slugs ever in places and check which are unfiled
const allPlaceSlugs = new Set<string>();
for (const p of PACKS) {
  for (const pl of p.places ?? []) {
    allPlaceSlugs.add(pl[0]);
  }
}

console.log("All place slugs (union):");
console.log([...allPlaceSlugs].join(", "));
console.log("\nUnfiled (in places but not in any region):");
for (const s of allPlaceSlugs) {
  let found = false;
  for (const region of Object.keys(out)) {
    if (out[region].includes(s)) { found = true; break; }
  }
  if (!found) console.log(s);
}
