// One-off: fuzzy spelling scan of the without-image list vs imaged characters.
// Delete when the alias pass is done.
import { Database } from "bun:sqlite";
import { readdirSync, readFileSync } from "node:fs";

const db = new Database("db/duels.db", { readonly: true });
const clean = (s: string | null | undefined) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");

const imgStems = new Set(
  readdirSync("images")
    .map((f) => {
      const d = f.lastIndexOf(".");
      return d > 0 ? clean(f.slice(0, d)) : "";
    })
    .filter(Boolean),
);
const chars = db
  .query("SELECT slug, name, aliases, species FROM characters")
  .all() as { slug: string; name: string; aliases: string | null; species: string }[];

const md = readFileSync("C:/Users/Admin/Downloads/characters-without-image.md", "utf8")
  .split(/\r?\n/)
  .filter((l) => /^- /.test(l))
  .map((l) => l.slice(2));
const mdSet = new Set(md.map(clean));

const imaged = chars.filter((c) =>
  [c.slug, c.name, ...String(c.aliases ?? "").split(",")].some((k) => k && imgStems.has(clean(k))),
);

const lev = (a: string, b: string) => {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 9;
  const d: number[][] = [];
  for (let i = 0; i <= m; i++) d[i] = [i];
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
  return d[m][n];
};

console.log(`md: ${md.length}, imaged: ${imaged.length}`);
for (const n of md) {
  const nk = clean(n);
  for (const c of imaged) {
    const ck = clean(c.name);
    if (mdSet.has(ck)) continue; // both on the todo list — already handled
    if (lev(nk, ck) <= 2 && nk !== ck) console.log(`CLOSE: ${n}  vs  ${c.name} [${c.species}]`);
  }
}
