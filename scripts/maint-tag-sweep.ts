// One-off maintenance sweep: check book tags (h,l,s) on the effective merged
// content (places, characters, dictionary, canon duels) against the corpus.
//
//   s = The Silmarillion -> .tmp-books/silmarillion.txt
//   l = The Lord of the Rings -> fot.txt (Fellowship), 02 - The Two Towers.txt,
//       03 - The Return Of The King.txt, lotr-appendices.txt
//   h = The Hobbit -> NOT IN CORPUS (must be checked by hand against the book)
//
// Only reports OVER-CLAIMS (a book is claimed but the entry's own name has
// zero hits in that corpus), which is the direction that misleads readers.
import { readFileSync } from "node:fs";

const S = readFileSync(".tmp-books/silmarillion.txt", "utf8");
const L = [
  readFileSync(".tmp-books/fot.txt", "utf8"),
  readFileSync(".tmp-books/02 - The Two Towers.txt", "utf8"),
  readFileSync(".tmp-books/03 - The Return Of The King.txt", "utf8"),
  readFileSync(".tmp-books/lotr-appendices.txt", "utf8"),
].join("\n");

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const NS = norm(S);
const NL = norm(L);

const countIn = (hay: string, needle: string) => {
  if (!needle) return 0;
  let n = 0;
  let i = hay.indexOf(needle);
  while (i !== -1) {
    n++;
    i = hay.indexOf(needle, i + needle.length);
  }
  return n;
};

/** Search strings: the display name, minus any parenthetical, minus a lead
 *  article, minus a trailing epithet ("Melkor Prime" -> "Melkor"), plus the
 *  trailing noun of a multi-word name ("Gandalf the Grey" -> "Gandalf"). */
function variants(name: string): string[] {
  const out = new Set<string>();
  const raw = name.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const add = (s: string) => {
    const v = norm(s);
    if (v.length > 3) out.add(v);
  };
  add(raw);
  add(raw.replace(/^(the|a|an)\s+/i, ""));
  const stripped = raw.replace(/\s+(the\s+)?(prime|diminished|senior|junior|elder|younger|old|of\s+\w+)$/i, "");
  add(stripped);
  const words = raw.split(/\s+/);
  if (words.length > 1) {
    add(words[0]);
    add(words.slice(0, 2).join(" "));
  }
  return [...out];
}

const { PLACES } = await import("../src/content/guide/world.js");
const { GUIDE } = await import("../src/content/guide/characters.js");
const { DICTIONARY } = await import("../src/content/guide/dictionary.js");
const { ROSTER } = await import("../src/content/roster.js");
const cd = await import("../src/content/canon-duels.js");

const { slugify } = await import("../src/domain/species.js");
const nameBySlug = new Map<string, string>();
for (const r of ROSTER as any[]) nameBySlug.set(slugify(r[0]), r[0]);

type Row = { kind: string; key: string; name: string; books: string };

const rows: Row[] = [];
for (const p of PLACES) rows.push({ kind: "place", key: p[0], name: p[1], books: p[3] });
for (const [slug, g] of Object.entries(GUIDE)) rows.push({ kind: "char", key: slug, name: nameBySlug.get(slug) ?? slug, books: g[0] });
for (const d of DICTIONARY) rows.push({ kind: "dict", key: d[0], name: d[0], books: d[3] });
for (const [k, v] of Object.entries({ ...cd.BASE_CANON_DUELS, ...cd.PACK_CANON_DUELS })) {
  const [a, b] = k.split("|");
  rows.push({ kind: "duel", key: k, name: `${nameBySlug.get(a) ?? a} ${nameBySlug.get(b) ?? b}`, books: v.src });
}

const only = process.argv[2] ?? "";
const kindFilter = process.argv[3] ?? "";

for (const r of rows) {
  if (only && !r.key.includes(only)) continue;
  if (kindFilter && r.kind !== kindFilter) continue;
  const tags = r.books.split(",").map((t) => t.trim()).filter(Boolean);
  const vs = variants(r.name);
  const cs = Math.max(...vs.map((v) => countIn(NS, v)));
  const cl = Math.max(...vs.map((v) => countIn(NL, v)));
  const bad: string[] = [];
  if (tags.includes("s") && cs === 0) bad.push("CLAIMS s, 0 Silmarillion hits");
  if (tags.includes("l") && cl === 0) bad.push("CLAIMS l, 0 LotR hits");
  if (bad.length) console.log(`${r.kind}\t${r.key}\t[${r.books}]\t${bad.join("; ")}\ts=${cs} l=${cl}`);
}