import { readFileSync } from "fs";
import { GUIDE } from "./src/content/guide/characters.js";
import { PLACES } from "./src/content/guide/world.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { ROSTER } from "./src/content/roster.ts";

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u030f]/g, "").toLowerCase();
const S = fold(readFileSync(".tmp-books/silmarillion.txt", "utf8"));
const L = fold([
  readFileSync(".tmp-books/fot.txt","utf8"),
  readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"),
  readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"),
  readFileSync(".tmp-books/lotr-appendices.txt","utf8"),
].join("\n"));

// word-boundary match on folded text, allowing hyphen/space/apostrophe variants
const hay = (h: string) => h.replace(/[^a-z0-9]+/g, " ");
const HS = hay(S), HL = hay(L);
const variants = (t: string): string[] => {
  const base = t.replace(/[^A-Za-z0-9]+/g, " ").trim().toLowerCase();
  if (!base) return [];
  const v = new Set<string>([base]);
  v.add(base.replace(/\s+/g, ""));
  return [...v];
};
const has = (H: string, t: string) => variants(t).some(v => H.includes(" " + v + " ") || H.startsWith(v + " ") || H.endsWith(" " + v));

const rosterName: Record<string,string> = {}, rosterAlias: Record<string,string[]> = {};
for (const r of ROSTER) { rosterName[r[0]] = r[0]; rosterAlias[r[0]] = (r[1]||"").split(",").map(s=>s.trim()).filter(Boolean); }

const report: string[] = [];
const check = (kind: string, slug: string, label: string, tag: string, terms: string[]) => {
  if (!tag) return;
  const inS = terms.some(t => has(HS, t));
  const inL = terms.some(t => has(HL, t));
  const cs = tag.includes("s"), cl = tag.includes("l");
  if (cs !== inS || cl !== inL) {
    report.push(`${kind} ${slug} "${label}" tag=[${tag}] sil=${inS?"Y":"-"} lotr=${inL?"Y":"-"}`);
  }
};
for (const [slug, row] of Object.entries(GUIDE)) {
  const name = rosterName[slug];
  if (!name) continue;
  check("CHAR", slug, name, row[0], [name, ...(rosterAlias[slug]??[])]);
}
for (const p of PLACES) check("PLACE", p[0], p[1], p[3], [p[1]]);
for (const d of DICTIONARY) check("DICT", d[0], d[0], d[3], [d[0]]);
console.log(report.join("\n"));
console.log("TOTAL", report.length);
