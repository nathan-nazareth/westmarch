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
const L = [FOT, TT, RK, APP];
const LABEL = ["fot","tt","rk","appx"];

const count = (H: string, term: string) => {
  const words = tok(term).split(" ").filter(Boolean);
  if (!words.length) return 0;
  let n = 0;
  if (H.includes(" " + words.join(" ") + " ")) n++;
  for (let i = 0; i < words.length - 1; i++) if (H.includes(" " + words[i] + words[i+1] + " ")) n++;
  return n;
};
const hits = (term: string) => {
  const s = count(S, term);
  const l = L.map((H,i)=>count(H,term)).reduce((a,b)=>a+b,0);
  return {s, l, lWhere: LABEL.filter((_,i)=>count(L[i],term)>0).join(",")};
};

const rosterName: Record<string,string> = {}, rosterAlias: Record<string,string[]> = {};
for (const r of ROSTER) { rosterName[r[0]] = r[0]; rosterAlias[r[0]] = (r[1]||"").split(",").map(s=>s.trim()).filter(Boolean); }

const rows: string[] = [];
const check = (kind: string, slug: string, label: string, tag: string, terms: string[]) => {
  if (!tag) return;
  let best = {s:0,l:0,lWhere:""};
  for (const t of terms) { const h = hits(t); if (h.s + h.l > best.s + best.l) best = h; }
  const cs = tag.includes("s"), cl = tag.includes("l");
  const missS = cs && best.s === 0, missL = cl && best.l === 0;
  const addS = !cs && best.s > 0, addL = !cl && best.l > 0;
  if (missS || missL || addS || addL) {
    const kind2 = missS ? "OVER-s" : missL ? "OVER-l" : addS ? "UNDER-s" : "UNDER-l";
    rows.push(`${kind2}  ${kind} ${slug} "${label}" tag=[${tag}] sil=${best.s} lotr=${best.l} (${best.lWhere})`);
  }
};
for (const [slug, row] of Object.entries(GUIDE)) {
  const name = rosterName[slug]; if (!name) continue;
  check("CHAR", slug, name, row[0], [name, ...(rosterAlias[slug]??[])]);
}
for (const p of PLACES) check("PLACE", p[0], p[1], p[3], [p[1]]);
for (const d of DICTIONARY) check("DICT", d[0], d[0], d[3], [d[0]]);
console.log(rows.join("\n"));
console.log("TOTAL", rows.length);
