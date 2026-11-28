// Generate manifest from roster.ts directly (bypasses database issues)
import { ROSTER } from "../src/content/roster.ts";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const files = readdirSync("images");

const map = {};
for (const row of ROSTER) {
  const keys = portraitKeys(row);
  const file = matchPortraitFile(files, keys);
  if (file) {
    // Derive slug from name (same as portraitKeys does for array format)
    const name = row[0];
    const slug = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    map[slug] = file;
  }
}

mkdirSync("data", { recursive: true });
writeFileSync("data/images.json", JSON.stringify(map, null, 2));
console.log(`data/images.json: ${Object.keys(map).length} portraits mapped`);