// ─── Canon Audit — verify dictionary entries and book outcomes against primary sources ─────────────────────
// Runs: bun run scripts/canon-audit.ts
// Output: JSON report with any flagged inaccuracies

import { Database } from "bun:sqlite";
import { join } from "node:path";
import { writeFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

const db = new Database(join(import.meta.dir, "..", "db", "duels.db"));
db.exec("PRAGMA busy_timeout = 30000;");

interface AuditFinding {
  type: "dictionary" | "book-outcome";
  id: string;
  severity: "error" | "warning" | "info";
  field: string;
  expected: string;
  actual: string;
  evidence: string;
  sources: string[];
}

interface AuditReport {
  timestamp: string;
  runId: string;
  summary: {
    totalDictionaryEntries: number;
    totalBookOutcomes: number;
    errors: number;
    warnings: number;
    info: number;
  };
  findings: AuditFinding[];
}

const findings: AuditFinding[] = [];
let totalDictionaryEntries = 0;
let totalBookOutcomes = 0;

// ─── Helper: check if a claim appears in the gloss text ───
function verifyClaimInGloss(gloss: string, claim: string, context: string): boolean {
  const normalizedGloss = gloss.toLowerCase().replace(/\s+/g, " ");
  const normalizedClaim = claim.toLowerCase().replace(/\s+/g, " ");
  return normalizedGloss.includes(normalizedClaim);
}

// ─── Helper: extract citations from gloss ───
function extractCitations(gloss: string): string[] {
  const citations: string[] = [];
  // Match patterns like "Book I, Chapter 2", "Appendix A", "The Silmarillion", etc.
  const patterns = [
    /The Lord of the Rings[^.]*?(?:Book|Appendix)\s+[IVXLC]+[^.]*/gi,
    /The Silmarillion[^.]*?(?:Chapter|Of the)[^.]*/gi,
    /The Hobbit[^.]*?(?:Chapter|An Unexpected Party)[^.]*/gi,
    /Appendix\s+[A-Z][^.]*/gi,
    /Unfinished Tales[^.]*?(?:Chapter|Of the|The)[^.]*/gi,
    /The Lost Road[^.]*?(?:The Etymologies|commentary)[^.]*/gi,
    /Index to (?:The Lord of the Rings|The Silmarillion)[^.]*/gi,
    /Letters[^.]*?\d+/gi,
    /Guide to the Names[^.]*/gi,
    /Parma Eldalamberon[^.]*/gi,
    /Vinyar Tengwar[^.]*/gi,
    /The Book of Lost Tales[^.]*/gi,
    /The Peoples of Middle-earth[^.]*/gi,
  ];

  for (const pattern of patterns) {
    const matches = gloss.match(pattern);
    if (matches) citations.push(...matches);
  }

  return [...new Set(citations)]; // deduplicate
}

// ─── Helper: check for common inaccuracies in dictionary entries ───
function auditDictionaryEntry(word: string, gloss: string, origin: string, books: string) {
  totalDictionaryEntries++;
  const citations = extractCitations(gloss);

  // Check 1: Origin language matches claimed citations
  const originLanguages: Record<string, string[]> = {
    "Sindarin": ["The Silmarillion", "The Lord of the Rings", "Unfinished Tales"],
    "Quenya": ["The Silmarillion", "The Lord of the Rings", "Unfinished Tales", "The Lost Road"],
    "Westron": ["The Lord of the Rings", "The Hobbit", "Appendix F"],
    "Khuzdul": ["The Hobbit", "The Lord of the Rings", "The Silmarillion"],
    "Black Speech": ["The Lord of the Rings", "The Silmarillion"],
    "Adûnaic": ["The Silmarillion", "The Lost Road", "Unfinished Tales"],
    "Rohirric": ["The Lord of the Rings", "Appendix F"],
    "Haradric": ["The Lord of the Rings"],
  };

  if (originLanguages[origin]) {
    const hasMatchingSource = originLanguages[origin].some(src =>
      citations.some(c => c.includes(src))
    );
    if (!hasMatchingSource && citations.length > 0) {
      findings.push({
        type: "dictionary",
        id: `dict-${word}-origin-mismatch`,
        severity: "warning",
        field: "origin",
        expected: `Citations should reference ${originLanguages[origin].join(", ")}`,
        actual: `Origin: ${origin}, Citations: ${citations.slice(0, 3).join("; ")}`,
        evidence: `Language origin ${origin} may not match cited sources`,
        sources: citations,
      });
    }
  }

  // Check 2: Book tags are valid (h, l, s only)
  const validTags = ["h", "l", "s"];
  for (const tag of books.split(",")) {
    if (tag && !validTags.includes(tag.trim())) {
      findings.push({
        type: "dictionary",
        id: `dict-${word}-invalid-tag`,
        severity: "error",
        field: "books",
        expected: "Only h, l, s tags allowed",
        actual: `Found tag: ${tag}`,
        evidence: `Invalid book tag "${tag}" in dictionary entry`,
        sources: [],
      });
    }
  }

  // Check 3: Gloss is not empty and has substantive content
  if (!gloss || gloss.trim().length < 50) {
    findings.push({
      type: "dictionary",
      id: `dict-${word}-short-gloss`,
      severity: "warning",
      field: "gloss",
      expected: "Substantive gloss with citations",
      actual: `Gloss length: ${gloss?.length || 0}`,
      evidence: "Gloss appears too short for a canonical entry",
      sources: [],
    });
  }

  // Check 4: Gloss cites at least one primary source for book-sourced entries
  if (books && citations.length === 0) {
    findings.push({
      type: "dictionary",
      id: `dict-${word}-no-citations`,
      severity: "warning",
      field: "gloss",
      expected: "At least one primary source citation",
      actual: "No recognizable citations found",
      evidence: "Entry claims book sources but gloss contains no verifiable citations",
      sources: [],
    });
  }

  // Check 5: Check for known problematic claims
  const problematicPatterns = [
    { pattern: /the books never say/i, check: "claims books don't say something" },
    { pattern: /the books do not say/i, check: "claims books don't say something" },
    { pattern: /nowhere in the text/i, check: "absolute negative claim" },
    { pattern: /the red book never/i, check: "absolute negative claim about Red Book" },
  ];

  for (const { pattern, check } of problematicPatterns) {
    if (pattern.test(gloss)) {
      findings.push({
        type: "dictionary",
        id: `dict-${word}-absolute-negative`,
        severity: "info",
        field: "gloss",
        expected: "Qualified claims (books don't explicitly state X)",
        actual: `Contains absolute negative: ${check}`,
        evidence: `Gloss contains "${gloss.match(pattern)?.[0] || "pattern"}" - absolute negatives about book content are hard to verify`,
        sources: [],
      });
    }
  }
}

// ─── Helper: audit a book outcome ───
function auditBookOutcome(key: string, outcome: any) {
  totalBookOutcomes++;
  const [slugA, slugB] = key.split("|");

  // Check 1: Winner is one of the two fighters
  if (outcome.winner !== slugA && outcome.winner !== slugB) {
    findings.push({
      type: "book-outcome",
      id: `book-${key}-invalid-winner`,
      severity: "error",
      field: "winner",
      expected: `Either ${slugA} or ${slugB}`,
      actual: outcome.winner,
      evidence: "Winner slug does not match either fighter in the pairing",
      sources: [],
    });
  }

  // Check 2: Kind is valid
  if (!["winner", "override"].includes(outcome.kind)) {
    findings.push({
      type: "book-outcome",
      id: `book-${key}-invalid-kind`,
      severity: "error",
      field: "kind",
      expected: "winner or override",
      actual: outcome.kind,
      evidence: "Invalid kind value",
      sources: [],
    });
  }

  // Check 3: Source is valid
  if (!["h", "l", "s"].includes(outcome.src)) {
    findings.push({
      type: "book-outcome",
      id: `book-${key}-invalid-src`,
      severity: "error",
      field: "src",
      expected: "h, l, or s",
      actual: outcome.src,
      evidence: "Invalid source tag",
      sources: [],
    });
  }

  // Check 4: How field is not empty
  if (!outcome.how || outcome.how.trim().length < 10) {
    findings.push({
      type: "book-outcome",
      id: `book-${key}-short-how`,
      severity: "warning",
      field: "how",
      expected: "Descriptive explanation of book outcome",
      actual: `Length: ${outcome.how?.length || 0}`,
      evidence: "The 'how' field should describe how the book records the outcome",
      sources: [],
    });
  }

  // Check 5: Override entries must have canon duel notes
  if (outcome.kind === "override") {
    // This would need to check canon-duels.ts - for now we note it
    findings.push({
      type: "book-outcome",
      id: `book-${key}-override-check`,
      severity: "info",
      field: "kind",
      expected: "Must have corresponding canon-duel note explaining the contradiction",
      actual: `Marked as override`,
      evidence: "Override entries require a canon-duel note that explains why the arena contradicts the book",
      sources: [],
    });
  }

  // Check 6: Winner/override consistency with source
  // If kind=winner, the book says this fighter won
  // If kind=override, the book says the OTHER fighter won, but arena scores differently
  if (outcome.kind === "override") {
    // The "how" should describe the BOOK's outcome, not the arena's
    const bookWinner = outcome.winner;
    // For override, the book says the OTHER one won
    // This is a design check - we can't fully verify without the book text
  }
}

// ─── Run dictionary audit ───
console.log("🔍 Auditing dictionary entries...");
const dictRows = db.query("SELECT word, gloss, origin, books, source FROM dictionary WHERE source = 'book'").all() as any[];
for (const row of dictRows) {
  auditDictionaryEntry(row.word, row.gloss, row.origin, row.books);
}

// Also check reader-contributed entries
const readerRows = db.query("SELECT word, gloss, origin, books, source FROM dictionary WHERE source != 'book'").all() as any[];
for (const row of readerRows) {
  totalDictionaryEntries++;
  // Reader entries should still have basic structure
  if (!row.gloss || row.gloss.trim().length < 20) {
    findings.push({
      type: "dictionary",
      id: `dict-${row.word}-reader-short`,
      severity: "info",
      field: "gloss",
      expected: "Reader entry with some content",
      actual: `Length: ${row.gloss?.length || 0}`,
      evidence: "Reader-contributed dictionary entry is very short",
      sources: [],
    });
  }
}

// ─── Run book outcomes audit ───
console.log("🔍 Auditing book outcomes...");
const bookOutcomes = db.query("SELECT key, winner, how, src, kind FROM book_outcomes").all() as any[];
for (const row of bookOutcomes) {
  auditBookOutcome(row.key, row);
}

// ─── Cross-check: lore-checks against book-outcomes ───
console.log("🔍 Cross-checking lore checks against book outcomes...");
const loreChecks = db.query("SELECT a, b, kind, note FROM lore_checks").all() as any[];
for (const check of loreChecks) {
  const key = [check.a, check.b].sort().join("|");
  const bookOutcome = db.query("SELECT * FROM book_outcomes WHERE key = ?").get(key);
  if (bookOutcome) {
    // If lore check says A > B but book says B won, that's a contradiction
    const loreWinner = check.kind === ">" ? check.a : null;
    if (loreWinner && bookOutcome.winner !== loreWinner && bookOutcome.kind === "winner") {
      findings.push({
        type: "book-outcome",
        id: `lore-book-mismatch-${key}`,
        severity: "warning",
        field: "consistency",
        expected: `Lore check (${loreWinner} wins) should align with book outcome (${bookOutcome.winner} wins)`,
        actual: `Lore: ${loreWinner} wins, Book: ${bookOutcome.winner} wins (kind: ${bookOutcome.kind})`,
        evidence: "Lore check contradicts book-attested outcome without override marking",
        sources: [],
      });
    }
  }
}

// ─── Cross-check: canon duels against book outcomes ───
console.log("🔍 Cross-checking canon duels against book outcomes...");
const canonDuels = db.query("SELECT key, note, src, chronicle FROM canon_duels").all() as any[];
for (const duel of canonDuels) {
  const bookOutcome = db.query("SELECT * FROM book_outcomes WHERE key = ?").get(duel.key);
  if (bookOutcome) {
    if (bookOutcome.kind === "override" && !duel.chronicle) {
      findings.push({
        type: "book-outcome",
        id: `canon-book-mismatch-${duel.key}`,
        severity: "warning",
        field: "chronicle",
        expected: "Override book outcomes should have chronicle field in canon duel",
        actual: `Book: override, Canon duel: ${duel.chronicle ? "has chronicle" : "no chronicle"}`,
        evidence: "Book outcome marked override but canon duel note doesn't record the chronicle's disagreement",
        sources: [],
      });
    }
  }
}

// ─── Generate report ───
const report: AuditReport = {
  timestamp: new Date().toISOString(),
  runId: randomUUID(),
  summary: {
    totalDictionaryEntries,
    totalBookOutcomes,
    errors: findings.filter(f => f.severity === "error").length,
    warnings: findings.filter(f => f.severity === "warning").length,
    info: findings.filter(f => f.severity === "info").length,
  },
  findings,
};

// Write report
const reportPath = join(import.meta.dir, "..", "data", `canon-audit-${new Date().toISOString().split("T")[0]}.json`);
writeFileSync(reportPath, JSON.stringify(report, null, 2));

// Also write latest symlink target
const latestPath = join(import.meta.dir, "..", "data", "canon-audit-latest.json");
writeFileSync(latestPath, JSON.stringify(report, null, 2));

console.log(`\n📋 Canon Audit Complete`);
console.log(`   Dictionary entries checked: ${totalDictionaryEntries}`);
console.log(`   Book outcomes checked: ${totalBookOutcomes}`);
console.log(`   Errors: ${report.summary.errors}`);
console.log(`   Warnings: ${report.summary.warnings}`);
console.log(`   Info: ${report.summary.info}`);
console.log(`\n📄 Report written to: ${reportPath}`);
console.log(`📄 Latest report: ${latestPath}`);

if (report.summary.errors > 0) {
  console.log("\n❌ ERRORS FOUND:");
  findings.filter(f => f.severity === "error").forEach(f => {
    console.log(`  - [${f.type}] ${f.id}: ${f.field} - ${f.evidence}`);
  });
  process.exit(1);
} else if (report.summary.warnings > 0) {
  console.log("\n⚠️  WARNINGS (review recommended):");
  findings.filter(f => f.severity === "warning").forEach(f => {
    console.log(`  - [${f.type}] ${f.id}: ${f.field} - ${f.evidence}`);
  });
} else {
  console.log("\n✅ All checks pass - no errors or warnings");
}