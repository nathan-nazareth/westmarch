// Routine-era (today 15:00+) attribution: which blobs, how big, which files.
import { execFileSync } from "node:child_process";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (args: string[]) =>
  execFileSync("git", args, { cwd: CWD, maxBuffer: 1 << 30, shell: false }).toString();

const SINCE = "2026-11-25 15:00";
const ROUTINE = /^(chore: arena duel validation|docs: expand guide entry|feat: improve arena\/guide usability|style: refine interface|perf: optimize hot path)$/;

// raw log with per-commit file lists
const raw = git([
  "log", "--all", "--no-merges", `--since=${SINCE}`,
  "--pretty=format:@@@%H|%an|%ad|%s", "--date=format:%m-%d %H:%M",
  "--raw", "--no-abbrev",
]);

type Rec = { sha: string; author: string; date: string; subject: string; files: string[] };
const commits: Rec[] = [];
let cur: Rec | null = null;
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) {
    const [sha, author, date, ...rest] = line.slice(3).split("|");
    cur = { sha, author, date, subject: rest.join("|"), files: [] };
    commits.push(cur);
    continue;
  }
  const m = /^:\d+ \d+ ([0-9a-f]{40}) ([0-9a-f]{40}) ([A-Z])\t(.+)$/.exec(line);
  if (!m || !cur) continue;
  const path = m[4].replace(/^"(.*)"$/, "$1");
  cur.files.push(path);
}

const routine = commits.filter((c) => ROUTINE.test(c.subject));
const other = commits.filter((c) => !ROUTINE.test(c.subject));
console.log(`commits since ${SINCE}: ${commits.length} (routine ${routine.length}, other ${other.length})`);

// per-commit: files touched, and whether commit also swept unrelated files
const byRoutineMsg = new Map<string, number>();
for (const c of routine) byRoutineMsg.set(c.subject, (byRoutineMsg.get(c.subject) ?? 0) + 1);
console.log("\n=== routine commit counts by message ===");
for (const [m, n] of byRoutineMsg) console.log(`${String(n).padStart(4)}  ${m}`);

// Net diff over routine era for tracked files
const base = git(["rev-list", "--max-parents=0", "HEAD"]).trim().split("\n")[0];
const net = git(["diff", "--numstat", "63b7c42", "HEAD"]);
let add = 0, del = 0;
const perFile: Array<[string, number, number]> = [];
for (const line of net.split(/\r?\n/)) {
  const p = line.split("\t");
  if (p.length < 3) continue;
  const a = Number(p[0]) || 0, d = Number(p[1]) || 0;
  add += a; del += d;
  perFile.push([p[2], a, d]);
}
perFile.sort((x, y) => (y[1] + y[2]) - (x[1] + x[2]));
console.log(`\n=== net change over routine era (63b7c42..HEAD, all commits) ===`);
console.log(`+${add} / -${del} across ${perFile.length} files`);
console.log("\ntop churn files:");
for (const [f, a, d] of perFile.slice(0, 15)) console.log(`  +${String(a).padStart(5)} -${String(d).padStart(5)}  ${f}`);

// commits that touched db/duels.db or images in routine era
const bulky = routine.filter((c) => c.files.some((f) => f.startsWith("db/") || f.startsWith("images/")));
console.log(`\n=== routine commits touching db/ or images/: ${bulky.length} of ${routine.length} ===`);
for (const c of bulky.slice(0, 20)) console.log(`  ${c.date} ${c.sha.slice(0,7)} ${c.subject} :: ${c.files.filter((f) => f.startsWith("db/") || f.startsWith("images/")).join(", ")}`);

// scratch files swept in
const scratch = routine.filter((c) => c.files.some((f) => /^(tmp-|\.|_)/.test(f) || f.endsWith(".jsonl")));
console.log(`\n=== routine commits sweeping scratch/tape files: ${scratch.length} ===`);
for (const c of scratch.slice(0, 25)) console.log(`  ${c.date} ${c.sha.slice(0,7)} ${c.subject} :: ${c.files.filter((f) => /^(tmp-|\.|_)/.test(f) || f.endsWith(".jsonl")).join(", ")}`);
