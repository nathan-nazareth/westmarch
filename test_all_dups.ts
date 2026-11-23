import { PACKS } from "./src/content/packs/index.js";

let seen: Record<string, string> = {};
let dups: string[] = [];

for (const p of PACKS) {
  for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
    for (const s of slugs) {
      if (seen[s] && seen[s] !== region) {
        if (!dups.includes(s)) dups.push(`${s}: ${seen[s]} vs ${region}`);
      }
      seen[s] = region;
    }
  }
}

console.log("All duplicates:");
dups.forEach(d => console.log("  " + d));
