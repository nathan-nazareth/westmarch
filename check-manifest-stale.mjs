import { readFileSync } from "node:fs";
import { readdirSync } from "node:fs";
const manifest = JSON.parse(readFileSync("data/images.json", "utf8"));
const files = new Set(readdirSync("images"));
let missing = 0;
for (const [slug, f] of Object.entries(manifest)) {
  if (!files.has(f)) {
    console.log("STALE manifest entry:", slug, "->", f, "(file missing from images/)");
    missing++;
  }
}
console.log("manifest entries:", Object.keys(manifest).length, "stale/missing:", missing);
