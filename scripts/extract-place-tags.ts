// Extract place tags from world.ts

import { readFileSync } from "fs";

const content = readFileSync("src/content/guide/world.ts", "utf-8");

// Find the BASE_PLACES array
const start = content.indexOf("const BASE_PLACES:");
const end = content.indexOf("];", start);
const placesSection = content.slice(start, end + 2);

// Match each place entry: ["slug", "name", "type", "tags", "desc"]
const regex = /\["([^"]+)",\s*"[^"]+",\s*"[^"]+",\s*"([hls,]*)"/g;
let match;
const places: Array<{slug: string; tags: string}> = [];
while ((match = regex.exec(placesSection)) !== null) {
  places.push({ slug: match[1], tags: match[2] });
}

console.log(`Found ${places.length} places\n`);

// Group by tag
const byTag: Record<string, string[]> = {};
for (const p of places) {
  const tag = p.tags || "(none)";
  if (!byTag[tag]) byTag[tag] = [];
  byTag[tag].push(p.slug);
}

for (const [tag, slugs] of Object.entries(byTag).sort((a,b) => b[1].length - a[1].length)) {
  console.log(`${tag} (${slugs.length}): ${slugs.join(", ")}`);
}