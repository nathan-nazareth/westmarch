import { readFileSync } from "fs";
import { GUIDE } from "./src/content/guide/characters.js";
import { PLACES } from "./src/content/guide/world.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { ROSTER } from "./src/content/roster.ts";

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u030f]/g, "").toLowerCase();
const tok = (s: string) => fold(s).replace(/[^a-z0-9]+/g, " ").trim();
const S = tok(readFileSync(".tmp-books/silmarillion.txt", "utf8"));
const APP = tok(readFileSync(".tmp-books/lotr-appendices.txt", "utf8"));
const FOT = tok(readFileSync(".tmp-books/fot.txt", "utf8"));
const TT = tok(readFileSync(".tmp-books/02 - The Two Towers.txt", "utf8"));
const RK = tok(readFileSync(".tmp-books/03 - The Return Of The King.txt", "utf8"));
const LSET: [string,string][] = [["fot",FOT],["tt",TT],["rk",RK],["appx",APP]];

const count = (H: string, term: string) => {
  const w = tok(term).split(" ").filter(Boolean);
  if (!w.length) return 0;
  let n = 0;
  if (H.includes(" " + w.join(" ") + " ")) n++;
  for (let i = 0; i < w.length - 1; i++) if (H.includes(" " + w[i] + w[i+1] + " ")) n++;
  return n;
};
/** split a display name into its head and any parenthetical alias */
const parts = (name: string) => {
  const m = name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  const out = [name];
  if (m) { out.push(m[1].trim()); out.push(m[2].trim()); }
  return out.filter(Boolean);
};
const probe = (terms: string[]) => {
  let best = {s:0,l:0,where:""};
  for (const t of terms) for (const p of parts(t)) {
    const s = count(S, p);
    const per = LSET.map(([k,H]) => [k, count(H,p)] as [string,number]);
    const l = per.reduce((a,b)=>a+b[1],0);
    if (s + l > best.s + best.l) best = {s, l, where: per.filter(x=>x[1]>0).map(x=>x[0]).join(",")};
  }
  return best;
};

const rosterName: Record<string,string> = {}, rosterAlias: Record<string,string[]> = {};
for (const r of ROSTER) { rosterName[r[0]] = r[0]; rosterAlias[r[0]] = (r[1]||"").split(",").map(s=>s.trim()).filter(Boolean); }

const rows: string[] = [];
const check = (kind: string, slug: string, label: string, tag: string, terms: string[]) => {
  if (!tag) return;
  const b = probe(terms);
  const cs = tag.includes("s"), cl = tag.includes("l");
  const missS = cs && b.s === 0, missL = cl && b.l === 0;
  const addS = !cs && b.s > 0, addL = !cl && b.l > 0;
  if (missS || missL || addS || addL) {
    const k = [missS && "OVER-s", missL && "OVER-l", addS && "UNDER-s", addL && "UNDER-l"].filter(Boolean).join("+");
    rows.push(`${k.padEnd(14)} ${kind} ${slug} "${label}" tag=[${tag}] sil=${b.s} lotr=${b.l} (${b.where})`);
  }
};
for (const [slug, row] of Object.entries(GUIDE)) {
  const name = rosterName[slug]; if (!name) continue;
  check("CHAR", slug, name, row[0], [name, ...(rosterAlias[slug]??[])]);
}
for (const p of PLACES) check("PLACE", p[0], p[1], p[3], [p[1]]);
for (const d of DICTIONARY) check("DICT", d[0], d[0], d[3], [d[0].replace(/, the$/,"")]);
console.log(rows.join("\n"));
console.log("TOTAL", rows.length);
