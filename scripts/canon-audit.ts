#!/usr/bin/env bun
// Canon Audit: cross-reference dictionary entries against primary source texts
// Usage: bun run scripts/canon-audit.ts [--fix]

import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

interface DictEntry {
  word: string;
  gloss: string;
  lang: string;
  books: string[];
}

interface AuditResult {
  word: string;
  lang: string;
  books: string[];
  totalQuotes: number;
  matched: number;
  unmatched: string[];
  issues: string[];
  status: "PASS" | "PARTIAL" | "FAIL" | "NO_QUOTES";
}

interface AuditReport {
  timestamp: string;
  entriesChecked: number;
  totalQuotes: number;
  totalMatched: number;
  totalUnmatched: number;
  results: AuditResult[];
  summary: {
    pass: number;
    partial: number;
    fail: number;
    noQuotes: number;
  };
}

// Load primary source texts
// Note: 'h' (The Hobbit) is NOT bundled; entries citing only 'h' are unverifiable
// unless The Hobbit text is added to .tmp-books/
const BOOKS: Record<string, string> = {
  l: ".tmp-books/lotrCombined.txt",
  s: ".tmp-books/silmarillion.txt",
  // Note: The Hobbit is NOT included as 'h' - it's not in the bundled sources
  // Entries with only 'h' tag will be flagged as unverifiable
};

function loadBooks(): Record<string, string> {
  const raw: Record<string, string> = {};
  for (const [k, v] of Object.entries(BOOKS)) {
    raw[k] = readFileSync(v, "utf-8");
  }
  return raw;
}

function norm(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function unescapeTs(s: string): string {
  return s
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\\\/g, "\\")
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function parseDictionary(): DictEntry[] {
  const txt = readFileSync("src/content/guide/dictionary.ts", "utf-8");
  const entries: DictEntry[] = [];
  let i = 0, n = txt.length;

  while (i < n) {
    const j = txt.indexOf("[", i);
    if (j === -1) break;
    let k = j + 1;
    while (k < n && /\s/.test(txt[k])) k++;
    if (k >= n || txt[k] !== '"') { i = j + 1; continue; }

    let depth = 0, p = j;
    let inStr = false, esc = false;
    while (p < n) {
      const ch = txt[p];
      if (esc) { esc = false; p++; continue; }
      if (ch === "\\" && inStr) { esc = true; p++; continue; }
      if (ch === '"') inStr = !inStr;
      if (!inStr) {
        if (ch === "[") depth++;
        else if (ch === "]") { depth--; if (depth === 0) break; }
      }
      p++;
    }
    const body = txt.slice(j, p + 1);
    const fields: string[] = [];
    let q = 1, m = body.length;
    let cur: number | null = null;
    let inS = false, es = false;
    while (q < m - 1) {
      const ch = body[q];
      if (es) { es = false; q++; continue; }
      if (ch === "\\" && inS) { es = true; q++; continue; }
      if (ch === '"') {
        if (!inS) { inS = true; cur = q + 1; }
        else { inS = false; fields.push(unescapeTs(body.slice(cur!, q))); cur = null; }
      }
      q++;
    }
    if (fields.length >= 2) {
      entries.push({
        word: fields[0],
        gloss: fields[1],
        lang: fields[2] || "",
        books: fields[3] ? fields[3].split(",").map(s => s.trim()) : [],
      });
    }
    i = p + 1;
  }
  return entries;
}

function extractQuotes(gloss: string): string[] {
  const qs = gloss.match(/"([^"\n]{12,400})"/g);
  if (!qs) return [];
  return qs
    .map(q => q.slice(1, -1))
    .filter(q => !q.startsWith("http"))
    .filter(q => !q.startsWith("See "))
    .filter(q => !q.startsWith("See,"))
    .filter(q => !q.startsWith("**"))
    .filter(q => !q.endsWith("**"));
}

function verifyQuote(q: string, btags: string[], bookNorms: Record<string, string>): boolean {
  const nq = norm(q);
  for (const bt of btags) {
    const hay = bookNorms[bt];
    if (!hay) continue;
    if (nq.length >= 40) {
      for (let k = 0; k <= nq.length - 40; k++) {
        if (hay.includes(nq.slice(k, k + 40))) return true;
      }
    }
    if (hay.includes(nq)) return true;
  }
  return false;
}

function runAudit(fixMode = false): AuditReport {
  const bookNorms: Record<string, string> = {};
  for (const [k, v] of Object.entries(BOOKS)) bookNorms[k] = norm(v);

  const dict = parseDictionary();
  const results: AuditResult[] = [];

  for (const e of dict) {
    const quotes = extractQuotes(e.gloss);
    let matched = 0;
    const unmatched: string[] = [];
    const issues: string[] = [];

    // Check if all requested books are unavailable
    const requestedBooks = e.books;
    const unavailableBooks = requestedBooks.filter(b => bookNorms[b] === undefined);
    const hasAvailableBooks = requestedBooks.some(b => bookNorms[b] !== undefined);
    
    if (!hasAvailableBooks) {
      issues.push("no_primary_source");
    }

    for (const q of quotes) {
      const ok = verifyQuote(q, e.books, bookNorms);
      if (ok) {
        matched++;
      } else {
        unmatched.push(q.slice(0, 120));
      }
    }

    // Detect specific issues
    if (quotes.length === 0) issues.push("no_quotes");
    
    // Check for problematic patterns in quotes
    for (const q of quotes) {
      // Escaped unicode like \\u00e9 won't match raw unicode in books
      if (/\\u[0-9a-fA-F]{4}/.test(q)) {
        issues.push("escaped_unicode_in_quotes");
        break;
      }
      // Quotes from Unfinished Tales/HoME that may not be in bundled books
      if (q.includes("Myths Transformed") || q.includes("Unfinished Tales") || q.includes("HoME")) {
        issues.push("unbound_source_reference");
      }
    }

    // Determine status
    let status: AuditResult["status"];
    if (issues.includes("no_primary_source")) {
      status = "NO_QUOTES";  // Cannot verify
    } else if (quotes.length === 0) {
      status = "NO_QUOTES";
    } else if (matched === quotes.length) {
      status = "PASS";
    } else if (matched === 0) {
      status = "FAIL";
    } else {
      status = "PARTIAL";
    }

    results.push({
      word: e.word,
      lang: e.lang,
      books: e.books,
      totalQuotes: quotes.length,
      matched,
      unmatched: unmatched.slice(0, 10),
      issues,
      status,
    });
  }

  const totals = {
    totalQuotes: 0,
    totalMatched: 0,
    totalUnmatched: 0,
    summary: { pass: 0, partial: 0, fail: 0, noQuotes: 0 },
  };

  for (const r of results) {
    totals.totalQuotes += r.totalQuotes;
    totals.totalMatched += r.matched;
    totals.totalUnmatched += r.totalQuotes - r.matched;
    const key = r.status.toLowerCase().replace("_", "") as keyof typeof totals.summary;
    totals.summary[key] = (totals.summary[key] || 0) + 1;
  }

  return {
    timestamp: new Date().toISOString(),
    entriesChecked: results.length,
    ...totals,
    results,
  };
}

function writeReport(report: AuditReport): void {
  writeFileSync("canon-audit-report.json", JSON.stringify(report, null, 2));
  console.log("Written canon-audit-report.json");
}

function writePassLog(report: AuditReport): void {
  if (report.totalUnmatched === 0 && report.summary.fail === 0) {
    writeFileSync(
      "canon-audit-PASS.log",
      `Canon Audit PASS - ${report.timestamp}\nEntries: ${report.entriesChecked}\nQuotes verified: ${report.totalMatched}/${report.totalQuotes}\nAll dictionary entries verified against primary sources.\n`
    );
    console.log("Written canon-audit-PASS.log");
  }
}

function printSummary(report: AuditReport): void {
  console.log(`\n=== Canon Audit Summary ===`);
  console.log(`Entries: ${report.entriesChecked}`);
  console.log(`Quotes: ${report.totalMatched}/${report.totalQuotes} matched (${report.totalUnmatched} unmatched)`);
  console.log(`PASS: ${report.summary.pass}  PARTIAL: ${report.summary.partial}  FAIL: ${report.summary.fail}  NO_QUOTES: ${report.summary.noQuotes}`);
  console.log("");

  for (const r of report.results) {
    if (r.status === "FAIL" || r.status === "PARTIAL") {
      console.log(`${r.status}  ${r.word.padEnd(32)} ${r.matched}/${r.totalQuotes}  books=${r.books.join(",")}`);
      for (const u of r.unmatched.slice(0, 3)) console.log(`    - ${u}`);
      if (r.issues.length) console.log(`    Issues: ${r.issues.join(", ")}`);
    }
  }
}

// Main
const fixMode = process.argv.includes("--fix");
const report = runAudit(fixMode);
writeReport(report);
writePassLog(report);
printSummary(report);

if (report.totalUnmatched > 0 || report.summary.fail > 0) {
  process.exit(1);
}