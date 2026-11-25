// Pack storage attributable to db/duels.db blobs introduced by routine commits.
import { execFileSync } from "node:child_process";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (a: string[]) =>
  execFileSync("git", a, { cwd: CWD, maxBuffer: 1 << 30 }).toString();

const ROUTINE = /^(chore: arena duel validation|docs: expand guide entry|feat: improve arena\/guide usability|style: refine interface|perf: optimize hot path)$/;

// map blob sha -> packed size
const packSizes = new Map<string, number>();
for (const line of git(["verify-pack", "-v", ".git/objects/pack/pack-*.idx"]).split(/\r?\n/)) {
  const m = /^([0-9a-f]{40}) blob (\d+) (\d+) (\d+)/.exec(line);
  if (m) packSizes.set(m[1], Number(m[4])); // compressed size in pack
}

// routine-introduced db/duels.db blobs
const raw = git([
  "log", "--all", "--reverse", "--no-merges",
  "--pretty=format:@@@%H|%s", "--raw", "--no-abbrev", "--", "db/duels.db",
]);
let cur = "";
let routineDb = 0, routineDbPacked = 0, allDb = 0, allDbPacked = 0, n = 0;
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) { cur = line.slice(3).split("|")[1] ?? ""; continue; }
  const m = /^:\d+ \d+ ([0-9a-f]{40}) ([A-Z])\t/.exec(line);
  if (!m) continue;
  n++;
  const sha = m[1];
  const packed = packSizes.get(sha) ?? 0;
  allDb += Number(git(["cat-file", "-s", sha]));
  allDbPacked += packed;
  if (ROUTINE.test(cur)) { routineDb += Number(git(["cat-file", "-s", sha])); routineDbPacked += packed; }
}
const mb = (x: number) => (x / 1048576).toFixed(2) + " MB";
console.log(`db/duels.db blob versions: ${n}`);
console.log(`  all:    raw ${mb(allDb)}  packed ${mb(allDbPacked)}`);
console.log(`  routine:raw ${mb(routineDb)}  packed ${mb(routineDbPacked)}`);

// how much of the whole pack is db/duels.db blobs?
let dbPacked = 0, totalPacked = 0;
for (const [sha, size] of packSizes) {
  totalPacked += size;
  const p = git(["rev-list", "--all", "--objects"]).includes(sha) ? null : null;
}
const objs = git(["rev-list", "--all", "--objects"]).split(/\r?\n");
const pathOf = new Map<string, string>();
for (const l of objs) { const [s, ...rest] = l.split(" "); if (rest.length) pathOf.set(s, rest.join(" ")); }
for (const [sha, size] of packSizes) {
  const p = pathOf.get(sha);
  if (p && p.startsWith("db/duels.db")) dbPacked += size;
}
console.log(`\npacked db/duels.db blobs: ${mb(dbPacked)} of ${mb(totalPacked)} total packed blob storage`);
