// Images: who introduced the 860 blob versions?
import { execFileSync } from "node:child_process";

const CWD = "C:/Users/Admin/development/westmarch";
const git = (args: string[]) =>
  execFileSync("git", args, { cwd: CWD, maxBuffer: 1 << 30, shell: false }).toString();

const raw = git([
  "log", "--all", "--reverse", "--no-merges",
  "--pretty=format:@@@%H|%an|%ad|%s", "--date=format:%m-%d",
  "--raw", "--no-abbrev", "--", "images/",
]);
const byAuthor = new Map<string, number>();
const byDate = new Map<string, number>();
let versions = 0;
for (const line of raw.split(/\r?\n/)) {
  if (line.startsWith("@@@")) {
    const [sha, author, date] = line.slice(3).split("|");
    byAuthor.set(author, (byAuthor.get(author) ?? 0) + 0);
    continue;
  }
  const m = /^:\d+ \d+ [0-9a-f]+ ([0-9a-f]{40}) ([A-Z])\t(.+)$/.exec(line);
  if (!m) continue;
  versions++;
  // find current commit author/date
  const header = raw.slice(0, raw.indexOf(line)).split("@@@").pop()!.split("|");
  const author = header[1], date = header[2];
  byAuthor.set(author, (byAuthor.get(author) ?? 0) + 1);
  byDate.set(date, (byDate.get(date) ?? 0) + 1);
}
console.log(`images/ blob versions introduced: ${versions}`);
console.log("\nby author:");
for (const [a, n] of [...byAuthor].sort((x, y) => y[1] - x[1])) console.log(`  ${String(n).padStart(5)}  ${a}`);
console.log("\nby date:");
for (const [d, n] of [...byDate].sort()) console.log(`  ${String(n).padStart(5)}  ${d}`);
