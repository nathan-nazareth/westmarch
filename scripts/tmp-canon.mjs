// Temporary: verify gazetteer names against the local Tolkien corpus,
// with the surrounding context so a human can judge each hit.
// Keeps an index map so context is quoted from the ORIGINAL text
// (accents intact) even though the search runs on a normalised copy.
import { readFileSync, writeFileSync } from "fs";

const raw = readFileSync("/tmp/corpus.txt", "utf8");

// Normalise while remembering where each normalised char came from.
let norm = "";
const map = new Int32Array(raw.length + 1);
let lastWasSpace = true;
for (let i = 0; i < raw.length; i++) {
  const ch = raw[i];
  const d = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const isAlnum = /[a-z0-9]/i.test(d);
  if (isAlnum) {
    if (lastWasSpace && norm.length > 0) {
      norm += " ";
      map[norm.length - 1] = i;
    }
    for (const c of d.toLowerCase()) {
      norm += c;
      map[norm.length - 1] = i;
    }
    lastWasSpace = false;
  } else {
    if (!lastWasSpace) {
      norm += " ";
      map[norm.length - 1] = i;
    }
    lastWasSpace = true;
  }
}
map[norm.length] = raw.length;

const nameNorm = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const primary = JSON.parse(readFileSync("/tmp/primary.json", "utf8"));
const supp = JSON.parse(readFileSync("/tmp/supp.json", "utf8"));

const clean = (n) => n.replace(/\s*\|\s*$/, "").replace(/\|/g, " ").replace(/\s+/g, " ").trim();

const seen = new Set();
const all = [];
for (const e of primary) all.push({ ...e, kind: "primary" });
for (const e of supp) {
  const n = clean(e.name);
  if (!n || seen.has(n)) continue;
  seen.add(n);
  all.push({ name: n, section: e.section, kind: "supp" });
}

const results = [];
for (const e of all) {
  const n = nameNorm(e.name);
  const rec = { ...e, hits: {} };
  if (n.length >= 3) {
    const re = new RegExp(`(?<![a-z0-9])(${n.split(" ").join("\\s+")})(?![a-z0-9])`, "g");
    let m, count = 0;
    const ctx = [];
    while ((m = re.exec(norm)) !== null && count < 3) {
      count++;
      const start = map[m.index];
      const end = map[Math.min(norm.length - 1, m.index + m[0].length)];
      ctx.push(raw.slice(Math.max(0, start - 110), Math.min(raw.length, end + 110)).replace(/\s+/g, " "));
    }
    if (count) {
      rec.hits.total = count;
      rec.hits.ctx = ctx;
    }
  }
  results.push(rec);
}

writeFileSync("/tmp/canon.json", JSON.stringify(results, null, 1));
const hit = results.filter((r) => r.hits.total);
console.log("total", results.length, "attested", hit.length, "unattested", results.length - hit.length);
console.log("\n== PRIMARY unattested:");
console.log(results.filter((r) => r.kind === "primary" && !r.hits.total).map((r) => r.name).join(" | "));
const sp = results.filter((r) => r.kind === "supp");
console.log("\n== SUPP attested:", sp.filter((r) => r.hits.total).length, "of", sp.length);
