import { portraitKeys, matchPortraitFile } from "./src/portrait.js";
import { ROSTER } from "./src/content/roster.js";
import { readdirSync } from "node:fs";

const files = readdirSync("images");
for (const r of ROSTER) {
  const name = r[0], aliases = r[1] ?? "";
  const slug = name.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const char = { slug, name, aliasesNorm: aliases };
  const f = matchPortraitFile(files, portraitKeys(char));
  if (f && /mablung/i.test(f)) console.log(name, "(slug=" + slug + ") ->", f);
}
