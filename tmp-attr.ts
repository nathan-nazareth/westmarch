// Attribute packed object bytes to the commit that introduced each blob.
import { execSync, execFileSync } from "node:child_process";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (args: string[]) =>
  execFileSync("git", args, { cwd: CWD, maxBuffer: 1 << 30, shell: false }).toString();

// 1. pack bytes per object
const packFiles = execSync("ls .git/objects/pack/*.idx", { cwd: CWD }).toString().trim().split(/\r?\n/);
const packBytes = new Map<string, number>();
for (const idx of packFiles) {
  const out = execFileSync("git", ["verify-pack", "-v", idx], { cwd: CWD, maxBuffer: 1 << 30 }).toString();
  for (const line of out.split(/\r?\n/)) {
    const p = line.split(/\s+/);
    if (p.length >= 5 && p[1] === "blob") packBytes.set(p[0], Number(p[3])); // size-in-packfile
  }
}

// 2. first commit that wrote each blob (oldest first)
const raw = git(["log", "--all", "--reverse", "--no-merges", "--pretty=format:@@@%H|%an|%ad", "--date=short", "--raw", "--no-abbrev"]);
let cur = { sha: "", author: "", date: "" };
const intro = new Map<string, { author: string; date: string; path: string }>();
let addedByAgent = 0;
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) {
    const [sha, author, date] = line.slice(3).split("|");
    cur = { sha, author, date };
    continue;
  }
  const m = /^:\d+ \d+ [0-9a-f]+ ([0-9a-f]{40}) ([A-Z])\t(.+)$/.exec(line);
  if (!m) continue;
  const [, sha, status, path] = m;
  if (status === "D") continue;
  if (!intro.has(sha)) intro.set(sha, { author: cur.author, date: cur.date, path });
}

// 3. sum pack bytes by introducing author, and by top dir
const byAuthor = new Map<string, number>();
const byDir = new Map<string, number>();
const byPathPrefix = new Map<string, number>();
let total = 0;
for (const [sha, meta] of intro) {
  const bytes = packBytes.get(sha) ?? 0;
  total += bytes;
  byAuthor.set(meta.author, (byAuthor.get(meta.author) ?? 0) + bytes);
  const dir = meta.path.includes("/") ? meta.path.split("/")[0] : "(root)";
  byDir.set(dir, (byDir.get(dir) ?? 0) + bytes);
  const pfx = meta.path.startsWith("images/") ? "images/" : meta.path.startsWith("db/") ? "db/" : "code";
  byPathPrefix.set(pfx, (byPathPrefix.get(pfx) ?? 0) + bytes);
}

const mb = (n: number) => (n / 1048576).toFixed(1) + " MB";
console.log("=== packed bytes by introducing author ===");
for (const [a, b] of [...byAuthor].sort((x, y) => y[1] - x[1])) console.log(`${mb(b).padStart(12)}  ${a}`);
console.log(`TOTAL attributed: ${mb(total)}`);
console.log("\n=== by top dir ===");
for (const [d, b] of [...byDir].sort((x, y) => y[1] - x[1]).slice(0, 12)) console.log(`${mb(b).padStart(12)}  ${d}`);
console.log("\n=== images vs code vs db ===");
for (const [p, b] of [...byPathPrefix].sort((x, y) => y[1] - x[1])) console.log(`${mb(b).padStart(12)}  ${p}`);
