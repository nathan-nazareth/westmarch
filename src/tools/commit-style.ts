// ─── Commit-style checker CLI ──────────────────────────────────────────────
// Run: `bun run commit:style` (default: last 30 commits)
//       `bun run commit:style -- --last 10` (last N)
//       `bun run commit:style -- --since <ref>` (since a ref)
//       `bun run commit:style -- --message "subject"` (check one message)

import { validateCommits, validateSubject, countErrors } from "../domain/commit-style.js";

async function getGitLog(
  last?: number,
  since?: string
): Promise<Array<{ sha: string; subject: string }>> {
  const args = ["log", "--pretty=format:%H|%s", "--no-merges"];
  if (since) {
    args.push(`${since}..HEAD`);
  } else if (last) {
    args.push(`-${last}`);
  } else {
    args.push("-30");
  }
  const proc = Bun.spawnSync(["git", ...args], {
    cwd: import.meta.dirname ? import.meta.dirname.replace("/src/tools", "") : process.cwd(),
  });
  if (proc.exitCode !== 0) {
    console.error("Failed to run git log:", new TextDecoder().decode(proc.stderr));
    process.exit(1);
  }
  const output = new TextDecoder().decode(proc.stdout).trim();
  if (!output) return [];
  return output.split("\n").map((line) => {
    const [sha, subject] = line.split("|", 2);
    return { sha, subject };
  });
}

/**
 * The scopes the council has actually used, counted over the recent history.
 * A scope used twice or more is treated as known, so a new agent scope does
 * not cry wolf; a scope seen once is still a typo until it is used again.
 */
function scopesUsedInHistory(lookback = 200): Set<string> {
  const root = import.meta.dirname ? import.meta.dirname.replace("/src/tools", "") : process.cwd();
  const proc = Bun.spawnSync(
    ["git", "log", `-${lookback}`, "--pretty=format:%s", "--no-merges"],
    { cwd: root }
  );
  const counts = new Map<string, number>();
  if (proc.exitCode !== 0) return new Set();
  for (const line of new TextDecoder().decode(proc.stdout).split("\n")) {
    const match = line.match(/^([a-z][a-z0-9_-]*):\s/);
    if (!match) continue;
    counts.set(match[1], (counts.get(match[1]) ?? 0) + 1);
  }
  const known = new Set<string>();
  for (const [scope, count] of counts) {
    if (count >= 2) known.add(scope);
  }
  return known;
}

function printFindings(findings: Array<{ sha?: string; subject: string; rule: string; severity: string; detail: string }>) {
  if (findings.length === 0) {
    console.log("✓ All checked commits follow house style");
    return;
  }
  // Group by commit
  const bySha = new Map<string, typeof findings>();
  for (const f of findings) {
    const key = f.sha ?? "(single message)";
    if (!bySha.has(key)) bySha.set(key, []);
    bySha.get(key)!.push(f);
  }
  for (const [sha, fs] of bySha) {
    const shortSha = /^[0-9a-f]{7,}$/i.test(sha) ? sha.slice(0, 8) : sha;
    console.log(`\n${shortSha}:`);
    for (const f of fs) {
      const icon = f.severity === "error" ? "✗" : "⚠";
      console.log(`  ${icon} [${f.rule}] ${f.detail}`);
      console.log(`     "${f.subject}"`);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  let last: number | undefined;
  let since: string | undefined;
  let message: string | undefined;
  let strict = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--last" && i + 1 < args.length) {
      last = parseInt(args[++i], 10);
    } else if (a === "--since" && i + 1 < args.length) {
      since = args[++i];
    } else if (a === "--message" && i + 1 < args.length) {
      message = args[++i];
    } else if (a === "--strict") {
      strict = true;
    } else if (a === "--help" || a === "-h") {
      console.log(`Usage: bun run commit:style [options]
Options:
  --last N      Check last N commits (default: 30)
  --since REF   Check commits since REF (exclusive)
  --message S   Check a single commit subject
  --strict      Treat warnings as errors (exit non-zero on any finding)
  --help        Show this help`);
      process.exit(0);
    }
  }

  let findings: Array<{ sha?: string; subject: string; rule: string; severity: "error" | "warn"; detail: string }> = [];

  if (message) {
    const f = validateSubject(message);
    findings = f.map((x) => ({ ...x, sha: undefined }));
  } else {
    const commits = await getGitLog(last, since);
    findings = validateCommits(commits, scopesUsedInHistory());
  }

  printFindings(findings);

  const errors = countErrors(findings);
  const warnings = findings.filter((f) => f.severity === "warn").length;

  if (errors > 0 || (strict && warnings > 0)) {
    console.log(`\n${errors} error(s), ${warnings} warning(s) — FAIL`);
    process.exit(1);
  }

  if (findings.length === 0) {
    console.log("\nAll clean — OK");
  } else {
    console.log(`\n${errors} error(s), ${warnings} warning(s) — OK (warnings only)`);
  }
}

main();