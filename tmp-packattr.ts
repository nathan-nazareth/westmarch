// Packed storage attributed to routine-introduced blobs, by path.
// Each blob is counted ONCE, using the path rev-list reports for it.
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

const CWD = "C:/Users/Admin/development/westmarch";
const NL = String.fromCharCode(10);
const git = (a: string[]) =>
  execFileSync("git", a, { cwd: CWD, maxBuffer: 1 << 30 }).toString();

const packDir = `${CWD}/.git/objects/pack`;
const idx = `${packDir}/${readdirSync(packDir).filter((f) => f.endsWith(".idx"))[0]}`;

const packSizes = new Map<string, number>();
const blobRe = /^([0-9a-f]{40}) blob\s+(\d+)\s+(\d+)\s+(\d+)/;
for (const l of git(["verify-pack", "-v", idx]).split(NL)) {
  const m = blobRe.exec(l);
  if (m) packSizes.set(m[1], Number(m[3])); // packed (compressed) size
}

// path for each blob (rev-list reports one path per object)
const pathOf = new Map<string, string>();
for (const l of git(["rev-list", "--all", "--objects"]).split(NL)) {
  const sp = l.indexOf(" ");
  if (sp < 0) continue;
  pathOf.set(l.slice(0, sp), l.slice(sp + 1));
}

const ROUTINE = new RegExp(
  "^(chore: arena duel validation|docs: expand guide entry|feat: improve arena/guide usability|style: refine interface|perf: optimize hot path)$",
);

// Which commit FIRST introduced each blob, and who wrote it.
const log = git([
  "log", "--all", "--reverse", "--no-merges",
  "--pretty=format:@@@%H|%an|%s", "--raw", "--no-abbrev",
]);
let author = "", subject = "";
const firstIntro = new Map<string, { author: string; subject: string }>();
for (const line of log.split(NL)) {
  if (line.startsWith("@@@")) {
    const p = line.slice(3).split("|");
    author = p[1] ?? "";
    subject = p.slice(2).join("|");
    continue;
  }
  const m = /^:\d+ \d+ [0-9a-f]+ ([0-9a-f]{40}) ([A-Z])\t/.exec(line);
  if (!m) continue;
  if (m[2] === "D") continue;
  if (!firstIntro.has(m[1])) firstIntro.set(m[1], { author, subject });
}

const mb = (x: number) => (x / 1048576).toFixed(2) + " MB";
const byAuthor = new Map<string, number>();
const byPath = new Map<string, number>();
let total = 0, routineTotal = 0;

for (const [sha, packed] of packSizes) {
  const path = pathOf.get(sha) ?? "(unknown)";
  const top = path.includes("/") ? path.split("/")[0] : path;
  const intro = firstIntro.get(sha);
  total += packed;
  byPath.set(top, (byPath.get(top) ?? 0) + packed);
  if (intro) {
    byAuthor.set(intro.author, (byAuthor.get(intro.author) ?? 0) + packed);
    if (ROUTINE.test(intro.subject)) routineTotal += packed;
  }
}

console.log("packed blob storage by FIRST INTRODUCER (author)");
for (const [a, b] of [...byAuthor].sort((x, y) => y[1] - x[1])) {
  console.log("  " + mb(b).padStart(11) + "  " + a);
}
console.log("\npacked blob storage by PATH");
for (const [p, b] of [...byPath].sort((x, y) => y[1] - x[1]).slice(0, 8)) {
  console.log("  " + mb(b).padStart(11) + "  " + p);
}
console.log("\ntotal packed blob storage: " + mb(total));
console.log("attributable to ROUTINE commits: " + mb(routineTotal));
