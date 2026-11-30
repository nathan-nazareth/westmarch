// ─── Quote check ─────────────────────────────────────────────────────────────
// Usage: bun scripts/quote-check.ts [--min 12] [--fail 60] [--file path]
//
// Measures how much of the tracked content reproduces the local corpus
// (.tmp-books/) word for word. Every run of N or more words that matches the
// corpus is a verbatim passage, and a passage long enough to be recognisable
// is what a rights holder would object to.
//
// --fail N  exit non-zero when any single run reaches N words.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { execSync } from "node:child_process";
import { join } from "node:path";

const BOOKS_DIR = ".tmp-books";
const args = process.argv.slice(2);
const flag = (n: string, dflt: number) => {
  const i = args.indexOf("--" + n);
  return i >= 0 ? Number(args[i + 1]) : dflt;
};
const MIN = flag("min", 12);
const FAIL = flag("fail", 0);

function corpusFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...corpusFiles(p));
    else if (/\.(txt|md)$/i.test(entry.name) && statSync(p).size > 20_000) out.push(p);
  }
  return out;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

function existsSafe(p: string): boolean {
  try {
    statSync(p);
    return true;
  } catch {
    return false;
  }
}

if (!existsSafe(BOOKS_DIR)) {
  console.error("no corpus at " + BOOKS_DIR + " (see docs/CORPUS.md)");
  process.exit(1);
}

const grams = new Set<string>();
let corpusWords = 0;
const sources = corpusFiles(BOOKS_DIR);
for (const f of sources) {
  const words = norm(readFileSync(f, "utf8")).split(" ");
  corpusWords += words.length;
  for (let i = 0; i + MIN <= words.length; i++) grams.add(words.slice(i, i + MIN).join(" "));
}
if (!grams.size) {
  console.error("corpus is empty");
  process.exit(1);
}

const tracked = execSync("git ls-files", { encoding: "utf8" })
  .split("\n")
  .filter((f) => f && !f.startsWith("Python/") && /\.(md|ts|js|mjs|json|txt|html)$/i.test(f));

const onlyIndex = args.indexOf("--file");
const only = onlyIndex >= 0 ? args[onlyIndex + 1] : "";
const rows: { file: string; words: number; runs: number; longest: number; sample: string }[] = [];
for (const f of tracked) {
  if (only && !f.includes(only)) continue;
  let text: string;
  try {
    text = readFileSync(f, "utf8");
  } catch {
    continue;
  }
  const words = norm(text).split(" ");
  const mark = new Uint8Array(words.length);
  for (let i = 0; i + MIN <= words.length; i++) {
    if (grams.has(words.slice(i, i + MIN).join(" "))) mark[i] = 1;
  }
  let matched = 0;
  let runs = 0;
  let longest = 0;
  let start = 0;
  let runStart = -1;
  for (let i = 0; i <= words.length; i++) {
    if (i < words.length && mark[i]) {
      if (runStart < 0) runStart = i;
      continue;
    }
    if (runStart < 0) continue;
    const len = i - runStart;
    matched += len;
    runs++;
    if (len > longest) {
      longest = len;
      start = runStart;
    }
    runStart = -1;
  }
  if (matched) {
    rows.push({ file: f, words: matched, runs, longest, sample: words.slice(start, start + Math.min(longest, 30)).join(" ") });
  }
}

rows.sort((a, b) => b.words - a.words);
const total = rows.reduce((n, r) => n + r.words, 0);
console.log("corpus : " + sources.length + " files, " + corpusWords.toLocaleString() + " words");
console.log("match  : runs of " + MIN + "+ words against the corpus");
console.log("files  : " + rows.length + " tracked files carry a verbatim run");
console.log("total  : " + total.toLocaleString() + " verbatim words\n");
console.log("words\truns\tlongest\tfile");
for (const r of rows.slice(0, 40)) {
  console.log(r.words + "\t" + r.runs + "\t" + r.longest + "\t" + r.file);
  if (r.longest >= 40) console.log('        "' + r.sample + '"');
}
if (rows.length > 40) console.log("... " + (rows.length - 40) + " more files");

if (FAIL > 0) {
  const bad = rows.filter((r) => r.longest >= FAIL);
  if (bad.length) {
    console.log("\nFAIL: " + bad.length + " files hold a run of " + FAIL + "+ words");
    process.exit(1);
  }
}
