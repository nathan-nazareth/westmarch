// Patches src/content/roster.ts from data/tune-payload.json:
// appends new rows, then stat retunes, then alias appends.
import { readFileSync, writeFileSync } from "node:fs";

const payload = JSON.parse(readFileSync("data/tune-payload.json", "utf8"));
const path = "src/content/roster.ts";
let text = readFileSync(path, "utf8");

function rowSpan(text, name) {
  const start = text.indexOf(`["${name}"`);
  if (start < 0) throw new Error(`row not found: ${name}`);
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "[" || c === "{") depth++;
    else if (c === "]" || c === "}") {
      depth--;
      if (depth === 0) return [start, i + 1];
    }
  }
  throw new Error(`row not terminated: ${name}`);
}

function fields(text, start, end) {
  const parts = [];
  let depth = 0, inStr = false, esc = false, last = start;
  for (let i = start; i < end; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "[" || c === "{") depth++;
    else if (c === "]") break;
    else if (c === "," && depth === 1) { parts.push([last, i]); last = i + 1; }
  }
  parts.push([last, end]);
  return parts;
}

// 1. append new rows into BASE_ROSTER
const newRows = payload.newRows.map((r) => {
  const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
  const aliasStr = aliases.replace(/"/g, '\\"');
  const blurbStr = blurb.replace(/"/g, '\\"');
  const ovStr = ov ? `, [${ov[0]}, "${ov[1]}"]` : "";
  return `  ["${name}", "${aliasStr}", "${species}", "${faction}", ${s}, ${m}, ${w}, ${a}, ${e}, ${age}, "${blurbStr}"${ovStr}],`;
});
const exportPos = text.indexOf("export const ROSTER");
const closer = text.lastIndexOf("\n];", exportPos);
if (closer < 0) throw new Error("BASE_ROSTER closer not found");
text = text.slice(0, closer + 1) + newRows.join("\n") + "\n" + text.slice(closer + 1);

// 2. stat retunes and alias appends (positions computed after the append)
const edits = [];
for (const [name, st] of Object.entries(payload.stats)) {
  const [start, end] = rowSpan(text, name);
  const f = fields(text, start, end);
  if (f.length < 11) throw new Error(`unexpected field count for ${name}: ${f.length}`);
  edits.push({ start: f[4][0], end: f[8][1], text: st.join(", ") });
}
for (const [name, alias] of Object.entries(payload.aliases)) {
  const [start, end] = rowSpan(text, name);
  const f = fields(text, start, end);
  const cur = text.slice(f[1][0], f[1][1]).trim();
  const next = cur === `""` ? `"${alias}"` : cur.slice(0, -1) + `,${alias}"`;
  edits.push({ start: f[1][0], end: f[1][1], text: next });
}
edits.sort((a, b) => b.start - a.start);
for (const e of edits) text = text.slice(0, e.start) + e.text + text.slice(e.end);

writeFileSync(path, text);
console.log(`roster.ts patched: ${newRows.length} new rows, ${Object.keys(payload.stats).length} stats, ${Object.keys(payload.aliases).length} aliases`);
