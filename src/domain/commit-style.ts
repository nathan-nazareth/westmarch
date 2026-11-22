// ─── Commit-style rules ────────────────────────────────────────────────────
// Pure domain logic for validating Westmarch commit subjects.
// House style: "lowercase verb, subject, dash" — i.e. `scope: subject — detail`
// where scope is a lowercase verb (arena, lore, roster, guide, seed, aliases, etc.),
// subject is the main change, and an em dash separates the subject from any detail clause.

export type Severity = "error" | "warn";

export interface StyleFinding {
  rule: string;
  severity: Severity;
  detail: string;
  subject: string;
}

const KNOWN_SCOPES = new Set([
  "arena",
  "lore",
  "roster",
  "guide",
  "seed",
  "aliases",
  "dictionary",
  "sync",
  "expand",
  "chronicle",
  "anthology",
  "portraits",
  "chore",
  "fix",
  "docs",
  "tool",
  "data",
  "db",
  "nightshift",
  "guide-qa",
  "balance",
  "audit",
  "coverage",
  "watchdog",
  "repower",
  "drift",
  "typecheck",
  "verify",
  "smoke",
  "security",
  "prepare",
  "deploy",
  "ci",
  "security",
  // The council's working scopes (used on main and still in house use):
  "council",
  "council_log",
  "ledger",
  "lineage",
  "place",
  "places",
  "duel-of-hour",
  "duel-of-the-hour",
  "shift",
  "cartographer",
  "heirloom",
  "battle-historian",
  "dep-track",
  "search-normalization",
  "riddle",
  "spoiler-gate",
  "book-outcomes",
  "canon",
  "article",
  "deps",
  "vigour",
  // scopes the council has used on main and not yet listed
  "mordor",
  "arbiter",
]);

// Subjects that are placeholder/junk
const PLACEHOLDERS = new Set([
  "asdf",
  "asf",
  "test",
  "testing",
  "temp",
  "tmp",
  "wip",
  "todo",
  "fix",
  "fixes",
  "fixed",
  "update",
  "updates",
  "changes",
  "change",
  "misc",
  "stuff",
  "foo",
  "bar",
  "baz",
  "commit",
  "commits",
  "x",
  "xx",
  "lorem",
  "ipsum",
]);

// Merge/revert commits are exempt from style checks
const EXEMPT_PREFIXES = ["Merge ", "Revert ", "fixup! ", "squash! "];

function isExempt(subject: string): boolean {
  return EXEMPT_PREFIXES.some((p) => subject.startsWith(p));
}

function hasEmDash(subject: string): boolean {
  // The subject may contain an em dash — check after the scope
  const idx = subject.indexOf(":");
  if (idx === -1) return false;
  return subject.slice(idx + 1).includes("—");
}

// Abbreviations whose full stop is not a sentence end: "Ch. 18", "Vol. II",
// "e.g." and initials like "J. R. R." must not be read as a clause break.
const CLAUSE_ABBREVIATIONS = new Set([
  "ch",
  "chap",
  "chapter",
  "vol",
  "vols",
  "part",
  "pt",
  "pp",
  "no",
  "nos",
  "mr",
  "mrs",
  "ms",
  "dr",
  "st",
  "cf",
  "ca",
  "ed",
  "eds",
  "trans",
  "fig",
  "figs",
  "sec",
  "al",
  "ta",
  "vs",
]);

/** Hide abbreviation full stops so they cannot look like a sentence end. */
function withoutAbbreviationPeriods(text: string): string {
  return text.replace(/\b([A-Za-z][A-Za-z]*)\.(?=\s)/g, (match, token: string) => {
    const lower = token.toLowerCase();
    if (lower.length === 1) return match.replace(".", ""); // an initial, e.g. "J."
    if (CLAUSE_ABBREVIATIONS.has(lower)) return match.replace(".", "");
    return match;
  });
}

function hasDetailClause(subject: string): boolean {
  // A detail clause is present if there's a semicolon or a second sentence
  // after the scope. Parentheticals and "with" are part of the subject.
  const idx = subject.indexOf(":");
  if (idx === -1) return false;
  const rest = subject.slice(idx + 1).trim();
  // semicolon separating clauses
  if (rest.includes("; ")) return true;
  // period-space (end of sentence followed by another)
  if (/\.\s/.test(withoutAbbreviationPeriods(rest))) return true;
  return false;
}

function checkTrailingPeriod(subject: string): StyleFinding | null {
  if (subject.endsWith(".")) {
    return {
      rule: "trailing-period",
      severity: "error",
      detail: "Subject must not end with a period",
      subject,
    };
  }
  return null;
}

function checkScope(subject: string, extraScopes?: ReadonlySet<string>): StyleFinding | null {
  const match = subject.match(/^([a-z][a-z0-9_-]*):\s/);
  if (!match) {
    return {
      rule: "scope-missing",
      severity: "error",
      detail:
        "Subject must start with a lowercase scope and colon (e.g., 'lore: ...', 'roster: ...')",
      subject,
    };
  }
  const scope = match[1];
  if (!KNOWN_SCOPES.has(scope) && !(extraScopes?.has(scope) ?? false)) {
    return {
      rule: "scope-unknown",
      severity: "warn",
      detail: `Scope '${scope}' is not in the known list — consider one of: ${Array.from(KNOWN_SCOPES).sort().join(", ")}`,
      subject,
    };
  }
  return null;
}

function checkEmptyAfterScope(subject: string): StyleFinding | null {
  const idx = subject.indexOf(":");
  if (idx === -1) return null; // caught by scope-missing
  const rest = subject.slice(idx + 1).trim();
  if (rest.length === 0) {
    return {
      rule: "empty-subject",
      severity: "error",
      detail: "Subject is empty after the scope prefix",
      subject,
    };
  }
  return null;
}

function checkPlaceholder(subject: string): StyleFinding | null {
  const idx = subject.indexOf(":");
  if (idx === -1) return null; // caught by scope-missing
  const scope = subject.slice(0, idx);
  const rest = subject.slice(idx + 1).trim().toLowerCase();
  if (PLACEHOLDERS.has(rest)) {
    return {
      rule: "placeholder",
      severity: "error",
      detail: `Subject '${rest}' is a placeholder — describe the actual change`,
      subject,
    };
  }
  return null;
}

function checkDash(subject: string): StyleFinding | null {
  if (!hasDetailClause(subject)) return null; // no detail clause, dash not required
  if (hasEmDash(subject)) return null; // has proper em dash
  return {
    rule: "missing-dash",
    severity: "error",
    detail: "Multi-clause subject must use an em dash (—) to separate subject from detail",
    subject,
  };
}

function checkSubjectLength(subject: string): StyleFinding | null {
  if (subject.length > 100) {
    return {
      rule: "subject-long",
      severity: "warn",
      detail: `Subject is ${subject.length} chars (recommended max 100)`,
      subject,
    };
  }
  return null;
}

/**
 * Parse one line of `git log --pretty=format:%H|%s`.
 *
 * The sha is the first field and never holds a pipe, so the subject is
 * everything after the FIRST pipe. A subject may carry a pipe of its own —
 * the duel keys are written "a|b", e.g. "book-outcomes: luthien|morgoth" —
 * and splitting at every pipe would drop the tail of the subject, which is
 * exactly where the style rules live.
 */
export function parseLogLine(line: string): { sha: string; subject: string } {
  const sep = line.indexOf("|");
  if (sep === -1) return { sha: line, subject: "" };
  return { sha: line.slice(0, sep), subject: line.slice(sep + 1) };
}

/** Validate a single commit subject. Returns array of findings. */
export function validateSubject(
  subject: string,
  extraScopes?: ReadonlySet<string>
): StyleFinding[] {
  if (isExempt(subject)) return [];
  const findings: StyleFinding[] = [];
  const f1 = checkTrailingPeriod(subject);
  if (f1) findings.push(f1);
  const f2 = checkScope(subject, extraScopes);
  if (f2) findings.push(f2);
  const f3 = checkEmptyAfterScope(subject);
  if (f3) findings.push(f3);
  const f4 = checkPlaceholder(subject);
  if (f4) findings.push(f4);
  const f5 = checkDash(subject);
  if (f5) findings.push(f5);
  const f6 = checkSubjectLength(subject);
  if (f6) findings.push(f6);
  return findings;
}

/** Check multiple commit subjects, returning all findings with SHA if provided. */
export function validateCommits(
  commits: Array<{ sha: string; subject: string }>,
  extraScopes?: ReadonlySet<string>
): Array<StyleFinding & { sha: string }> {
  const all: Array<StyleFinding & { sha: string }> = [];
  for (const c of commits) {
    for (const f of validateSubject(c.subject, extraScopes)) {
      all.push({ ...f, sha: c.sha });
    }
  }
  return all;
}

/** Count errors in findings. */
export function countErrors(
  findings: Array<StyleFinding & { sha?: string }>
): number {
  return findings.filter((f) => f.severity === "error").length;
}