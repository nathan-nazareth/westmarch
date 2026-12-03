import { readFileSync, writeFileSync } from "node:fs";

// Folk rows already covered by session-29 collide with the new roster rows.
// Promote: folk row -> roster stats (already in roster.ts) + characters guide entry.
const TARGETS = new Set([
  "nob", "bob", "hob-hayward", "belladonna-took", "sancho-proudfoot", "odo-proudfoot",
  "everard-took", "melilot-brandybuck", "robin-smallburrow", "otho-sackville-baggins",
  "lotho-sackville-baggins", "snowmane", "hasufel", "arod", "stybba", "thengel",
  "freca", "walda", "folca", "folcwine", "fengel", "duilin", "hyarmendacil-i",
  "cirion", "tar-meneldur", "tar-ancalimon", "tar-palantir", "valandil", "daeron",
  "egalmoth", "carc",
]);

const slugify = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const path = "src/content/packs/session-29.ts";
const lines = readFileSync(path, "utf8").split("\n");

function splitRow(line) {
  const out = [];
  let depth = 0, inStr = false, esc = false, cur = "";
  for (let i = line.indexOf("[") + 1; i < line.length; i++) {
    const c = line[i];
    if (inStr) {
      cur += c;
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') { inStr = false; }
      continue;
    }
    if (c === '"') { inStr = true; cur += c; continue; }
    if (c === "[" || c === "(") depth++;
    if (c === "]" || c === ")") depth--;
    if (c === "," && depth === 0) { out.push(cur); cur = ""; continue; }
    if (c === "]" && depth < 0) { out.push(cur); break; }
    cur += c;
  }
  return out.map((s) => s.trim());
}

const entries = [];
const kept = [];
for (const line of lines) {
  const m = line.match(/^  \["(.+?)",/);
  if (m) {
    const el = splitRow(line);
    const slug = slugify(m[1]);
    if (TARGETS.has(slug)) {
      const books = el[4], desc = el[6], deep = el[7];
      entries.push(`    "${slug}": [${books}, ${desc}, ${deep}],`);
      continue;
    }
  }
  kept.push(line);
}

if (entries.length !== TARGETS.size) {
  throw new Error(`promoted ${entries.length}, expected ${TARGETS.size}`);
}

let text = kept.join("\n");
const closer = text.lastIndexOf("\n};");
if (closer < 0) throw new Error("pack closer not found");
text = text.slice(0, closer) + "\n\n  // promoted from folk: these now fight (see roster.ts rows)\n  characters: {\n" + entries.join("\n") + "\n  }," + text.slice(closer);
writeFileSync(path, text);
console.log(`promoted ${entries.length} folk -> roster + characters guide entries`);
