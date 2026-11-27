import { readdirSync } from "node:fs";
import { join } from "node:path";
import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import { db } from "./src/db/index.ts";

const IMAGES_DIR = join(import.meta.dirname, "images");
const imageFiles = readdirSync(IMAGES_DIR).sort();

const manifestPath = join(import.meta.dirname, "..", "data", "images.json");
const manifest = JSON.parse(await Bun.file(manifestPath).text());

const drifted = (db.query("SELECT slug, name, aliases_norm FROM characters").all() as any[]).filter((c) => {
  const live = matchPortraitFile(imageFiles, portraitKeys(c));
  return (live ?? undefined) !== (manifest[c.slug] ?? undefined);
});

console.log("Drifted:", drifted.map((c) => c.slug).join(", ") || "all agree");
console.log("Drifted details:", drifted.map(c => ({
  slug: c.slug,
  live: matchPortraitFile(imageFiles, portraitKeys(c)),
  manifest: manifest[c.slug]
})));