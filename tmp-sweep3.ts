import { readFileSync } from "fs";
import { GUIDE } from "./src/content/guide/characters.js";
import { PLACES } from "./src/content/guide/world.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { ROSTER } from "./src/content/roster.ts";

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u030f]/g, "").toLowerCase();
const tok = (s: string) => fold(s).replace(/[^a-z0-9]+/g, " ").trim();

const S = tok(readFileSync(".tmp-books/silmarillion.txt", "utf8"));
const L = tok([
  readFileSync(".tmp-books/fot.txt","utf8"),
  readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"),
  readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"),
  readFileSync(".tmp-books/lotr-appendices.txt","utf8"),
].join("\n"));

/** Match a term on token boundaries, allowing hyphen/space/apostrophe insensitivity. */
const has = (H: string, term: string) => {
  const words = tok(term).split(" ").filter(Boolean);
  if (!words.length) return false;
  // exact phrase
  if (H.includes(" " + words.join(" ") + " ")) return true;
  // contiguous match ignoring one separating space (hyphenated forms)
  for (let i = 0; i < words.length - 1; i++) {
    if (H.includes(" " + words[i] + words[i+1] + " ")) return true;
  }
  return false;
};

const rosterName: Record<string,string> = {}, rosterAlias: Record<string,string[]> = {};
for (const r of ROSTER) { rosterName[r[0]] = r[0]; rosterAlias[r[0]] = (r[1]||"").split(",").map(s=>s.trim()).filter(Boolean); }

const report: string[] = [];
const check = (kind: string, slug: string, label: string, tag: string, terms: string[]) => {
  if (!tag) return;
  const inS = terms.some(t => has(S, t));
  const inL = terms.some(t => has(L, t));
  const cs = tag.includes("s"), cl = tag.includes("l");
  if (cs !== inS || cl !== inL) {
    report.push(`${kind} ${slug} "${label}" tag=[${tag}] sil=${inS?"Y":"-"} lotr=${inL?"Y":"-"}`);
  }
};
for (const [slug, row] of Object.entries(GUIDE)) {
  const name = rosterName[slug]; if (!name) continue;
  check("CHAR", slug, name, row[0], [name, ...(rosterAlias[slug]??[])]);
}
for (const p of PLACES) check("PLACE", p[0], p[1], p[3], [p[1]]);
for (const d of DICTIONARY) check("DICT", d[0], d[0], d[3], [d[0]]);
console.log(report.join("\n"));
console.log("TOTAL", report.length);
