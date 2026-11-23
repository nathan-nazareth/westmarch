import { portraitKeys, matchPortraitFile } from "./src/portrait.js";
import { ROSTER } from "./src/content/roster.ts";
import { readdirSync } from "node:fs";
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
const files = readdirSync("images");
console.log("Arena.svg in files:", files.includes("Arena.svg"));
const arenaFile = matchPortraitFile(files, portraitKeys({ slug: "arena", name: "Arena", aliasesNorm: "" }));
console.log("matchPortraitFile(Arena keys) returns:", arenaFile);
// which roster key contains "arena"?
for (const r of ROSTER) {
  const name = r[0], aliases = r[1] ?? "";
  const slug = name.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const keys = portraitKeys({ slug, name, aliasesNorm: aliases });
  for (const k of keys) if (k.includes("arena")) console.log("KEY contains arena:", name, "->", k);
}
