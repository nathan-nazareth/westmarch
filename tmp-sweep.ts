import { readFileSync } from "fs";
import { GUIDE } from "./src/content/guide/characters.js";
import { PLACES } from "./src/content/guide/world.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { ROSTER } from "./src/content/roster.js";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u030f]/g, "").toLowerCase();
const S = norm(readFileSync(".tmp-books/silmarillion.txt", "utf8"));
const L = norm([
  readFileSync(".tmp-books/fot.txt","utf8"),
  readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"),
  readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"),
  readFileSync(".tmp-books/lotr-appendices.txt","utf8"),
].join("\n"));
const Hproxy = norm(readFileSync(".tmp-books/lotr-appendices.txt","utf8")); // appendices recount the Hobbit

const has = (hay: string, term: string) => {
  const t = norm(term).trim();
  if (!t || t.length < 3) return false;
  return hay.includes(t);
};

const rosterName: Record<string, string> = {};
const rosterAlias: Record<string, string[]> = {};
for (const r of ROSTER) {
  rosterName[r[0]] = r[0];
  rosterAlias[r[0]] = (r[1] || "").split(",").map(s=>s.trim()).filter(Boolean);
}

const out: string[] = [];
for (const [slug, row] of Object.entries(GUIDE)) {
  const tag = row[0];
  if (!tag) continue;
  const name = rosterName[slug] ?? slug;
  const terms = [name, ...(rosterAlias[slug] ?? [])];
  const inS = terms.some(t => has(S, t));
  const inL = terms.some(t => has(L, t));
  const claimsS = tag.includes("s"), claimsL = tag.includes("l");
  if (claimsS !== inS || claimsL !== inL) {
    out.push(`CHAR ${slug} "${name}" tag=${tag} | sil=${inS?"Y":"n"} lotr=${inL?"Y":"n"}`);
  }
}
for (const p of PLACES) {
  const [slug, name, type, tag] = p;
  if (!tag) continue;
  const inS = has(S, name), inL = has(L, name);
  const claimsS = tag.includes("s"), claimsL = tag.includes("l");
  if (claimsS !== inS || claimsL !== inL) {
    out.push(`PLACE ${slug} "${name}" tag=${tag} | sil=${inS?"Y":"n"} lotr=${inL?"Y":"n"}`);
  }
}
for (const d of DICTIONARY) {
  const [word, gloss, origin, tag] = d;
  if (!tag) continue;
  const inS = has(S, word), inL = has(L, word);
  const claimsS = tag.includes("s"), claimsL = tag.includes("l");
  if (claimsS !== inS || claimsL !== inL) {
    out.push(`DICT "${word}" tag=${tag} | sil=${inS?"Y":"n"} lotr=${inL?"Y":"n"}`);
  }
}
console.log(out.join("\n"));
console.log("TOTAL", out.length);
