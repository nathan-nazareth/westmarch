import { portraitKeys, matchPortraitFile } from "./src/portrait.js";
import { ROSTER } from "./src/content/roster.js";
import { readdirSync } from "node:fs";
import { normalize } from "./src/domain/species.js";

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
const files = readdirSync("images");

const slugify = (name) =>
  normalize(name)
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// What does each image file match (first fighter whose keys contain the stem)?
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  for (const r of ROSTER) {
    const name = r[0], aliases = r[1] ?? "";
    const slug = slugify(name);
    const char = { slug, name, aliasesNorm: aliases };
    const keys = portraitKeys(char);
    if (keys.has(stem)) {
      console.log(`${f}  <-  ${name} (slug=${slug})  stem=${stem}`);
      break;
    }
  }
}
