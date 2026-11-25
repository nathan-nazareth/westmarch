// db/duels.db blob history: how many versions, bytes, and who introduced them.
import { execFileSync } from "node:child_process";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (args: string[]) =>
  execFileSync("git", args, { cwd: CWD, maxBuffer: 1 << 30, shell: false }).toString();

const raw = git([
  "log", "--all", "--reverse", "--no-merges",
  "--pretty=format:@@@%H|%an|%ad|%s", "--date=format:%m-%d %H:%M",
  "--raw", "--no-abbrev", "--", "db/duels.db",
]);
const versions: Array<{ date: string; author: string; subject: string; sha: string }> = [];
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) {
    const [sha, author, date, ...rest] = line.slice(3).split("|");
    versions.push({ date, author, subject: rest.join("|"), sha });
  }
}
const ROUTINE = /^(chore: arena duel validation|docs: expand guide entry|feat: improve arena\/guide usability|style: refine interface|perf: optimize hot path)$/;
const byAuthor = new Map<string, number>();
let routineN = 0;
for (const v of versions) {
  byAuthor.set(v.author, (byAuthor.get(v.author) ?? 0) + 1);
  if (ROUTINE.test(v.subject)) routineN++;
}
console.log(`db/duels.db blob versions in history: ${versions.length}`);
console.log(`  introduced by routine commits: ${routineN}`);
for (const [a, n] of [...byAuthor].sort((x, y) => y[1] - x[1])) console.log(`  ${String(n).padStart(5)}  ${a}`);
console.log("\nlast 12 versions:");
for (const v of versions.slice(-12)) console.log(`  ${v.date}  ${v.sha.slice(0,7)}  ${v.subject}`);
