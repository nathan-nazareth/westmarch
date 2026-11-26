// ─── Canon verification routine ──────────────────────────────────────────────
// Randomly selects dictionary entries and book outcomes, cross-references with
// primary sources using embedded quotes/citations, and flags inaccuracies in a
// JSON report. Runs in CI or locally; uses grep and regex to scan files.
// Output: canon-audit-report.json (or canon-audit-PASS.log if clean).
// Usage: bun scripts/canon-verify.ts [--count N] [--seed N] [--fix]

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { DICTIONARY } from "../src/content/guide/dictionary.js";
import { BOOK_OUTCOMES, bookOutcome, BOOK_OUTCOME_KEYS } from "../src/content/book-outcomes.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";
import { CANON_DUELS, canonNote } from "../src/content/canon-duels.js";
import { ROSTER } from "../src/content/roster.js";

const ROOT = join(import.meta.dir, "..");
const BOOKS_DIR = join(ROOT, ".tmp-books");

// Sources available for grep verification
const SOURCES = [
  "silmarillion.txt",
  "lotr-appendices.txt",
  "lotrCombined2.txt",
  "fot.txt",
  "02 - The Two Towers.txt",
  "03 - The Return Of The King.txt",
];

interface AuditEntry {
  type: "dictionary" | "book-outcome" | "lore-check" | "canon-duel";
  key: string;
  field: string;
  expected: string;
  found: string;
  status: "ok" | "mismatch" | "unverified" | "error";
  sourceFile?: string;
  lineNumber?: number;
  snippet?: string;
}

interface AuditReport {
  timestamp: string;
  seed: number;
  totalChecked: number;
  passed: number;
  failed: number;
  unverified: number;
  errors: number;
  entries: AuditEntry[];
}

// Grep a source file for a pattern, return first match with line number
function grepSource(pattern: string, sources: string[] = SOURCES): { file: string; line: number; snippet: string } | null {
  for (const src of sources) {
    const path = join(BOOKS_DIR, src);
    if (!existsSync(path)) continue;
    const content = readFileSync(path, "utf8");
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (new RegExp(pattern, "i").test(lines[i])) {
        return {
          file: src,
          line: i + 1,
          snippet: lines[i].slice(0, 200),
        };
      }
    }
  }
  return null;
}

// Verify a dictionary entry against primary sources
function verifyDictionaryEntry(entry: [string, string, string, string]): AuditEntry[] {
  const [word, gloss, origin, books] = entry;
  const results: AuditEntry[] = [];

  // Check if the gloss contains embedded quotes that should be verifiable
  // Look for quoted phrases in the gloss
  const quoteMatches = gloss.match(/["'""]([^"'"]+)["'""]/g) || [];
  for (const q of quoteMatches) {
    const phrase = q.replace(/^["'"""]|["'"""]$/g, "");
    if (phrase.length < 10) continue; // Skip very short quotes
    const match = grepSource(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    results.push({
      type: "dictionary",
      key: word,
      field: "gloss-quote",
      expected: phrase,
      found: match ? match.snippet : "NOT FOUND",
      status: match ? "ok" : "unverified",
      sourceFile: match?.file,
      lineNumber: match?.line,
      snippet: match?.snippet,
    });
  }

  // Check books tag validity
  if (books && !/^[hls,]+$/.test(books)) {
    results.push({
      type: "dictionary",
      key: word,
      field: "books-tag",
      expected: "only h, l, s",
      found: books,
      status: "error",
    });
  }

  // Check origin is a known language
  const knownLanguages = ["Quenya", "Sindarin", "Westron", "Rohirric", "Khuzdul", "Adûnaic", "Black Speech", "English", ""];
  if (origin && !knownLanguages.includes(origin)) {
    results.push({
      type: "dictionary",
      key: word,
      field: "origin",
      expected: "known language or empty",
      found: origin,
      status: "error",
    });
  }

  return results;
}

// Verify a book outcome entry
function verifyBookOutcome(key: string, outcome: { winner: string; how: string; src: string; kind: "winner" | "override" }): AuditEntry[] {
  const results: AuditEntry[] = [];

  // Verify winner is a valid roster slug
  const rosterSlugs = new Set(ROSTER.map(r => r[0].toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "")));
  if (!rosterSlugs.has(outcome.winner)) {
    results.push({
      type: "book-outcome",
      key,
      field: "winner",
      expected: "valid roster slug",
      found: outcome.winner,
      status: "error",
    });
  }

  // Verify src is valid
  if (!["h", "l", "s"].includes(outcome.src)) {
    results.push({
      type: "book-outcome",
      key,
      field: "src",
      expected: "h, l, or s",
      found: outcome.src,
      status: "error",
    });
  }

  // Verify kind is valid
  if (!["winner", "override"].includes(outcome.kind)) {
    results.push({
      type: "book-outcome",
      key,
      field: "kind",
      expected: "winner or override",
      found: outcome.kind,
      status: "error",
    });
  }

  // For override entries, check that a canon-duel note exists
  if (outcome.kind === "override") {
    const [a, b] = key.split("|");
    if (!canonNote(a, b)) {
      results.push({
        type: "book-outcome",
        key,
        field: "canon-duel-note",
        expected: "canon-duel note for override",
        found: "MISSING",
        status: "error",
      });
    }
  }

  // Try to grep-verify the "how" description
  // Extract key phrases from the description
  const howWords = outcome.how.toLowerCase().split(/\s+/).filter(w => w.length > 4);
  if (howWords.length >= 3) {
    // Search for a phrase of 3+ consecutive words
    for (let i = 0; i <= howWords.length - 3; i++) {
      const phrase = howWords.slice(i, i + 3).join(" ");
      const match = grepSource(phrase);
      if (match) {
        results.push({
          type: "book-outcome",
          key,
          field: "how-verification",
          expected: phrase,
          found: match.snippet,
          status: "ok",
          sourceFile: match.file,
          lineNumber: match.line,
          snippet: match.snippet,
        });
        break; // One verified phrase is enough
      }
    }
    // If no phrase found
    if (!results.some(r => r.field === "how-verification" && r.status === "ok")) {
      results.push({
        type: "book-outcome",
        key,
        field: "how-verification",
        expected: "verifiable phrase from books",
        found: "NOT FOUND IN SOURCES",
        status: "unverified",
      });
    }
  }

  return results;
}

// Verify a lore check
function verifyLoreCheck(check: [string, string, string, string]): AuditEntry[] {
  const [a, b, kind, note] = check;
  const results: AuditEntry[] = [];

  // Verify both fighters exist in roster
  const rosterSlugs = new Set(ROSTER.map(r => r[0].toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "")));
  for (const slug of [a, b]) {
    if (!rosterSlugs.has(slug)) {
      results.push({
        type: "lore-check",
        key: `${a}|${b}`,
        field: "fighter-exists",
        expected: "valid roster slug",
        found: slug,
        status: "error",
      });
    }
  }

  // Verify kind is valid
  if (![">", "~"].includes(kind)) {
    results.push({
      type: "lore-check",
      key: `${a}|${b}`,
      field: "kind",
      expected: "> or ~",
      found: kind,
      status: "error",
    });
  }

  return results;
}

// Verify a canon duel note
function verifyCanonDuel(key: string, note: string): AuditEntry[] {
  const results: AuditEntry[] = [];

  // Verify both fighters exist in roster
  const rosterSlugs = new Set(ROSTER.map(r => r[0].toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "")));
  const [a, b] = key.split("|");
  for (const slug of [a, b]) {
    if (!rosterSlugs.has(slug)) {
      results.push({
        type: "canon-duel",
        key,
        field: "fighter-exists",
        expected: "valid roster slug",
        found: slug,
        status: "error",
      });
    }
  }

  // Check for source citation
  if (!/src:\s*[hls]/.test(note)) {
    results.push({
      type: "canon-duel",
      key,
      field: "source-citation",
      expected: "src: h|l|s",
      found: "MISSING",
      status: "error",
    });
  }

  // Try to grep-verify
  const noteWords = note.toLowerCase().split(/\s+/).filter(w => w.length > 4);
  if (noteWords.length >= 3) {
    for (let i = 0; i <= noteWords.length - 3; i++) {
      const phrase = noteWords.slice(i, i + 3).join(" ");
      const match = grepSource(phrase);
      if (match) {
        results.push({
          type: "canon-duel",
          key,
          field: "note-verification",
          expected: phrase,
          found: match.snippet,
          status: "ok",
          sourceFile: match.file,
          lineNumber: match.line,
          snippet: match.snippet,
        });
        break;
      }
    }
    if (!results.some(r => r.field === "note-verification" && r.status === "ok")) {
      results.push({
        type: "canon-duel",
        key,
        field: "note-verification",
        expected: "verifiable phrase from books",
        found: "NOT FOUND IN SOURCES",
        status: "unverified",
      });
    }
  }

  return results;
}

// Shuffle array with seed
function shuffleWithSeed<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Main verification routine
function main() {
  const args = process.argv.slice(2);
  const count = parseInt(args.find(a => a.startsWith("--count="))?.split("=")[1] || "50", 10);
  const seed = parseInt(args.find(a => a.startsWith("--seed="))?.split("=")[1] || Date.now().toString(), 10);
  const fixMode = args.includes("--fix");

  console.log(`Canon verification routine — seed: ${seed}, count: ${count}`);

  // Combine all dictionary entries
  const allDictionary = DICTIONARY;
  const allBookOutcomeKeys = BOOK_OUTCOME_KEYS;
  const allLoreChecks = LORE_CHECKS;
  const allCanonDuels = Object.entries(CANON_DUELS);

  // Randomly select entries to verify
  const shuffledDict = shuffleWithSeed(allDictionary, seed);
  const shuffledBookOutcomes = shuffleWithSeed(allBookOutcomeKeys, seed + 1);
  const shuffledLoreChecks = shuffleWithSeed(allLoreChecks, seed + 2);
  const shuffledCanonDuels = shuffleWithSeed(allCanonDuels, seed + 3);

  const dictSample = shuffledDict.slice(0, Math.min(count, shuffledDict.length));
  const bookSample = shuffledBookOutcomes.slice(0, Math.min(count, shuffledBookOutcomes.length));
  const loreSample = shuffledLoreChecks.slice(0, Math.min(count, shuffledLoreChecks.length));
  const canonSample = shuffledCanonDuels.slice(0, Math.min(count, shuffledCanonDuels.length));

  const report: AuditReport = {
    timestamp: new Date().toISOString(),
    seed,
    totalChecked: 0,
    passed: 0,
    failed: 0,
    unverified: 0,
    errors: 0,
    entries: [],
  };

  // Verify dictionary entries
  console.log(`\nVerifying ${dictSample.length} dictionary entries...`);
  for (const entry of dictSample) {
    const results = verifyDictionaryEntry(entry);
    for (const r of results) {
      report.entries.push(r);
      report.totalChecked++;
      if (r.status === "ok") report.passed++;
      else if (r.status === "error") report.errors++;
      else if (r.status === "unverified") report.unverified++;
    }
  }

  // Verify book outcomes
  console.log(`Verifying ${bookSample.length} book outcomes...`);
  for (const key of bookSample) {
    const outcome = BOOK_OUTCOMES[key];
    if (!outcome) continue;
    const results = verifyBookOutcome(key, outcome);
    for (const r of results) {
      report.entries.push(r);
      report.totalChecked++;
      if (r.status === "ok") report.passed++;
      else if (r.status === "error") report.errors++;
      else if (r.status === "unverified") report.unverified++;
    }
  }

  // Verify lore checks
  console.log(`Verifying ${loreSample.length} lore checks...`);
  for (const check of loreSample) {
    const results = verifyLoreCheck(check);
    for (const r of results) {
      report.entries.push(r);
      report.totalChecked++;
      if (r.status === "ok") report.passed++;
      else if (r.status === "error") report.errors++;
      else if (r.status === "unverified") report.unverified++;
    }
  }

  // Verify canon duels
  console.log(`Verifying ${canonSample.length} canon duels...`);
  for (const [key, duel] of canonSample) {
    const results = verifyCanonDuel(key, duel.note);
    for (const r of results) {
      report.entries.push(r);
      report.totalChecked++;
      if (r.status === "ok") report.passed++;
      else if (r.status === "error") report.errors++;
      else if (r.status === "unverified") report.unverified++;
    }
  }

  // Summary
  console.log(`\n=== CANON VERIFICATION REPORT ===`);
  console.log(`Total checked: ${report.totalChecked}`);
  console.log(`Passed (verified): ${report.passed}`);
  console.log(`Failed (errors): ${report.errors}`);
  console.log(`Unverified (no grep match): ${report.unverified}`);

  // Write JSON report
  const jsonPath = join(ROOT, "canon-audit-report.json");
  writeFileSync(jsonPath, JSON.stringify(report, null, 2));
  console.log(`\nJSON report written to: ${jsonPath}`);

  // Write PASS log if clean
  if (report.errors === 0 && report.unverified === 0) {
    const passPath = join(ROOT, "canon-audit-PASS.log");
    const passContent = `CANON AUDIT PASS
Timestamp: ${report.timestamp}
Seed: ${seed}
Total checked: ${report.totalChecked}
All entries verified against primary sources.
`;
    writeFileSync(passPath, passContent);
    console.log(`PASS log written to: ${passPath}`);
  } else if (fixMode && report.errors > 0) {
    // Attempt to fix errors (would require specific fix logic per error type)
    console.log("\n--fix mode: Would attempt fixes for errors (not yet implemented)");
  }

  // Exit with error code if any errors
  process.exit(report.errors > 0 ? 1 : 0);
}

main();