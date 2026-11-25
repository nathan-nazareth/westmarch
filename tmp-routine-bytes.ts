// Packed bytes attributable to the five cron routines' commits only.
import { execFileSync } from "node:child_process";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (args: string[]) =>
  execFileSync("git", args, { cwd: CWD, maxBuffer: 1 << 30, shell: false }).toString();

const ROUTINE = /^(chore: arena duel validation|docs: expand guide entry|feat: improve arena\/guide usability|style: refine interface|perf: optimize hot path)$/;

// pack bytes per blob
const packBytes = new Map<string, number>();
for (const idx of execSyncList()) {
  const out = execFileSync("git", ["verify-pack", "-v", idx], { cwd: CWD, maxBuffer: 1 << 30 }).toString();
  for (const line of out.split(/\r?\n/)) {
    const p = line.split(/\s+/);
    if (p.length >= 5 && p[1] === "blob") packBytes.set(p[0], Number(p[3]));
  }
}
function execSyncList(): string[] {
  const { execSync } = require("node:child_process");
  return execSync("ls .git/objects/pack/*.idx", { cwd: CWD }).toString().trim().split(/\r?\n/);
}

// walk history oldest->newest, tracking which commit first introduced each blob
const raw = git([
  "log", "--all", "--reverse", "--no-merges",
  "--pretty=format:@@@%H|%an|%ad|%s", "--date=format:%m-%d %H:%M",
  "--raw", "--no-abbrev",
]);
const intro = new Map<string, { author: string; date: string; subject: string; path: string }>();
let cur: { author: string; date: string; subject: string } | null = null;
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) {
    const [sha, author, date, ...rest] = line.slice(3).split("|");
    cur = { author, date, subject: rest.join("|") };
    continue;
  }
  const m = /^:\d+ \d+ [0-9a-f]+ ([0-9a-f]{40}) ([A-Z])\t(.+)$/.exec(line);
  if (!m || !cur) continue;
  const [, sha, status, pathRaw] = m;
  if (status === "D") continue;
  const path = pathRaw.replace(/^"(.*)"$/, "$1");
  if (!intro.has(sha)) intro.set(sha, { ...cur, path });
}

let routineBytes = 0, otherBytes = 0, routineBlobs = 0, otherBlobs = 0;
const routineFiles = new Map<string, number>();
const routineMessages = new Map<string, { bytes: number; blobs: number }>();
for (const [sha, meta] of intro) {
  const b = packBytes.get(sha) ?? 0;
  if (ROUTINE.test(meta.subject)) {
    routineBytes += b; routineBlobs++;
    routineFiles.set(meta.path, (routineFiles.get(meta.path) ?? 0) + b);
    const e = routineMessages.get(meta.subject) ?? { bytes: 0, blobs: 0 };
    e.bytes += b; e.blobs++;
    routineMessages.set(meta.subject, e);
  } else {
    otherBytes += b; otherBlobs++;
  }
}
const mb = (n: number) => (n / 1048576).toFixed(2) + " MB";
console.log(`packed bytes introduced by ROUTINE commits : ${mb(routineBytes)}  (${routineBlobs} blobs)`);
console.log(`packed bytes introduced by ALL other commits: ${mb(otherBytes)}  (${otherBlobs} blobs)`);
console.log(`total attributed: ${mb(routineBytes + otherBytes)}`);
console.log("\n=== routine bytes by message ===");
for (const [m, e] of [...routineMessages].sort((x, y) => y[1].bytes - x[1].bytes))
  console.log(`${mb(e.bytes).padStart(12)}  ${String(e.blobs).padStart(5)} blobs  ${m}`);
console.log("\n=== top routine-introduced files ===");
for (const [f, b] of [...routineFiles].sort((x, y) => y[1] - x[1]).slice(0, 20))
  console.log(`${mb(b).padStart(12)}  ${f}`);
