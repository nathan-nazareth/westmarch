// Loose (unpacked) object bytes attributable to routine commits vs others.
import { execFileSync } from "node:child_process";
import { readdirSync, statSync, existsSync } from "node:fs";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (args: string[]) =>
  execFileSync("git", args, { cwd: CWD, maxBuffer: 1 << 30, shell: false }).toString();

const ROUTINE = /^(chore: arena duel validation|docs: expand guide entry|feat: improve arena\/guide usability|style: refine interface|perf: optimize hot path)$/;

// loose object sizes on disk (compressed file size)
const loose = new Map<string, number>();
for (const d of readdirSync(`${CWD}/.git/objects`)) {
  if (d.length !== 2) continue;
  for (const f of readdirSync(`${CWD}/.git/objects/${d}`)) {
    loose.set(d + f, statSync(`${CWD}/.git/objects/${d}/${f}`).size);
  }
}

const raw = git([
  "log", "--all", "--reverse", "--no-merges",
  "--pretty=format:@@@%H|%an|%ad|%s", "--date=format:%m-%d %H:%M",
  "--raw", "--no-abbrev",
]);
const intro = new Map<string, { date: string; subject: string; path: string }>();
let cur: { date: string; subject: string } | null = null;
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) {
    const [sha, author, date, ...rest] = line.slice(3).split("|");
    cur = { date, subject: rest.join("|") };
    continue;
  }
  const m = /^:\d+ \d+ [0-9a-f]+ ([0-9a-f]{40}) ([A-Z])\t(.+)$/.exec(line);
  if (!m || !cur) continue;
  const [, sha, status, pathRaw] = m;
  if (status === "D") continue;
  const path = pathRaw.replace(/^"(.*)"$/, "$1");
  if (!intro.has(sha)) intro.set(sha, { ...cur, path });
}

let routine = 0, other = 0, routineN = 0, otherN = 0;
const byMsg = new Map<string, { bytes: number; n: number }>();
for (const [sha, meta] of intro) {
  const b = loose.get(sha) ?? 0;
  if (b === 0) continue;
  if (ROUTINE.test(meta.subject)) {
    routine += b; routineN++;
    const e = byMsg.get(meta.subject) ?? { bytes: 0, n: 0 };
    e.bytes += b; e.n++; byMsg.set(meta.subject, e);
  } else { other += b; otherN++; }
}
const mb = (n: number) => (n / 1048576).toFixed(2) + " MB";
console.log(`loose bytes from ROUTINE commits: ${mb(routine)} (${routineN} objects)`);
console.log(`loose bytes from other commits : ${mb(other)} (${otherN} objects)`);
console.log("\n=== routine loose bytes by message ===");
for (const [m, e] of [...byMsg].sort((x, y) => y[1].bytes - x[1].bytes))
  console.log(`${mb(e.bytes).padStart(12)}  ${String(e.n).padStart(4)} objs  ${m}`);
