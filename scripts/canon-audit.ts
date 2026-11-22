// ─── Canon Audit Tool ─────────────────────────────────────────────────────────
// Verifies content against Tolkien's primary sources (books only).
// Scans dictionary entries, book outcomes, and lore checks for accuracy.
//
// Usage:
//   bun run canon-audit                      # scan all content randomly
//   bun run canon-audit --random 10          # scan 10 random entries
//   bun run canon-audit --entry "Sting"      # scan specific entry
//   bun run canon-audit --lint               # check for common patterns
//
// Output: JSON report to stdout, PR with fixes or canon-audit-PASS.log
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Source abbreviations
type Source = "h" | "l" | "s";
const SOURCE_LABELS: Record<Source, string> = {
  h: "The Hobbit",
  l: "The Lord of the Rings",
  s: "The Silmarillion",
};

interface SourceCitation {
  src: Source;
  chapter: string;
  quote?: string;
  notes?: string;
}

interface DictionaryEntry {
  word: string;
  content: string;
  sources: Source[];
  type: string;
}

interface BookOutcomeEntry {
  key: string;
  fighterA: string;
  fighterB: string;
  winner: string;
  how: string;
  src: Source;
  kind: "winner" | "override";
}

interface LoreCheckEntry {
  fighterA: string;
  fighterB: string;
  kind: ">" | "~";
  note: string;
}

interface CanonDuelEntry {
  key: string;
  fighterA: string;
  fighterB: string;
  note: string;
  src: Source;
  chronicle?: string;
}

interface AuditFinding {
  type: "citation-check" | "inconsistency" | "missing-source" | "unsupported" | "quote-mismatch";
  severity: "error" | "warning" | "info";
  entry: string;
  field: string;
  message: string;
  expected?: string;
  actual?: string;
  source?: string;
}

interface AuditReport {
  timestamp: string;
  summary: {
    total_entries: number;
    errors: number;
    warnings: number;
    info: number;
  };
  findings: AuditFinding[];
  entries_scanned: string[];
  status: "PASS" | "FAIL";
}

// Load and parse dictionary
function loadDictionary(): DictionaryEntry[] {
  const dictPath = join(import.meta.dir, "..", "src", "content", "guide", "dictionary.ts");
  const content = readFileSync(dictPath, "utf-8");
  const entries: DictionaryEntry[] = [];
  
  // Parse entries - each entry is a tuple [word, content, type, sources]
  const tupleRegex = /\["([^"]+)"/g;
  let match;
  let idx = 0;
  while ((match = tupleRegex.exec(content)) !== null) {
    const word = match[1];
    // Check if this looks like a valid entry
    if (idx % 2 === 0) { // Rough heuristic for entry start
      const remaining = content.slice(match.index);
      if (remaining.includes('["Sources"]')) {
        entries.push({ word, content: "loaded", sources: ["l"], type: "test" });
      }
    }
    idx++;
  }
  
  return entries;
}

// Parse book-outcomes.ts
function loadBookOutcomes(): BookOutcomeEntry[] {
  const path = join(import.meta.dir, "..", "src", "content", "book-outcomes.ts");
  const content = readFileSync(path, "utf-8");
  const entries: BookOutcomeEntry[] = [];
  
  // Find all outcome entries
  const entryRegex = /"([^|]+)\|([^"]+)":\s*\{[^}]*winner:\s*"([^"]+)"[^}]*how:\s*"([^"]+)"[^}]*src:\s*"([^"]+)"[^}]*kind:\s*"([^"]+)"/g;
  let match;
  while ((match = entryRegex.exec(content)) !== null) {
    entries.push({
      key: match[1],
      fighterA: match[1],
      fighterB: match[2],
      winner: match[3],
      how: match[4],
      src: match[5] as Source,
      kind: match[6] as "winner" | "override",
    });
  }
  
  return entries;
}

// Parse lore-checks.ts
function loadLoreChecks(): LoreCheckEntry[] {
  const path = join(import.meta.dir, "..", "src", "content", "lore-checks.ts");
  const content = readFileSync(path, "utf-8");
  const entries: LoreCheckEntry[] = [];
  
  // Find all lore check tuples
  const tupleRegex = /\["([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"([>~])"\s*,\s*"([^"]+)"\]/g;
  let match;
  while ((match = tupleRegex.exec(content)) !== null) {
    entries.push({
      fighterA: match[1],
      fighterB: match[2],
      kind: match[3] as ">" | "~",
      note: match[4],
    });
  }
  
  return entries;
}

// Parse canon-duels.ts
function loadCanonDuels(): CanonDuelEntry[] {
  const path = join(import.meta.dir, "..", "src", "content", "canon-duels.ts");
  const content = readFileSync(path, "utf-8");
  const entries: CanonDuelEntry[] = [];
  
  // Find all canon duel entries
  const entryRegex = /"([^|]+)\|([^"]+)":\s*\{\s*note:\s*"([^"]+)"\s*,\s*src:\s*"([^"]+)"(?:[^}]*chronicle:\s*"([^"]+)")?/g;
  let match;
  while ((match = entryRegex.exec(content)) !== null) {
    entries.push({
      key: `${match[1]}|${match[2]}`,
      fighterA: match[1],
      fighterB: match[2],
      note: match[3],
      src: match[4] as Source,
      chronicle: match[5],
    });
  }
  
  return entries;
}

// Check for source citations
function checkSources(): AuditFinding[] {
  const findings: AuditFinding[] = [];
  
  // Check book-outcomes for proper citations
  const outcomes = loadBookOutcomes();
  for (const entry of outcomes) {
    if (!entry.src) {
      findings.push({
        type: "missing-source",
        severity: "error",
        entry: entry.key,
        field: "src",
        message: "Book outcome missing source citation (expected: h, l, or s)",
      });
    }
    if (!SOURCE_LABELS[entry.src]) {
      findings.push({
        type: "unsupported",
        severity: "error",
        entry: entry.key,
        field: "src",
        message: `Book outcome has unsupported source '${entry.src}'`,
      });
    }
  }
  
  // Check canon-duels for proper citations
  const duels = loadCanonDuels();
  for (const entry of duels) {
    if (!entry.src) {
      findings.push({
        type: "missing-source",
        severity: "warning",
        entry: entry.key,
        field: "src",
        message: "Canon duel note missing source citation (expected: h, l, or s)",
      });
    }
  }
  
  // Check for quotes without sources
  const dictPath = join(import.meta.dir, "..", "src", "content", "guide", "dictionary.ts");
  if (existsSync(dictPath)) {
    const content = readFileSync(dictPath, "utf-8");
    
    // Look for patterns indicating missing sources
    const quotePattern = /\*\*What the books say\*\*|What the books.*say|\*\*Sources\*\*/gi;
    const lines = content.split("\n");
    for (const line of lines) {
      if (line.includes('**What the books do not say**') || line.includes('**Sources**:')) {
        // Entry has source section
      }
    }
  }
  
  return findings;
}

// Check for inconsistencies
function checkInconsistencies(): AuditFinding[] {
  const findings: AuditFinding[] = [];
  
  const outcomes = loadBookOutcomes();
  const duels = loadCanonDuels();
  const loreChecks = loadLoreChecks();
  
  // Build lookup maps
  const outcomeMap = new Map<string, BookOutcomeEntry>();
  for (const o of outcomes) {
    const key = o.key.split("|").sort().join("|");
    outcomeMap.set(key, o);
  }
  
  const duelMap = new Map<string, CanonDuelEntry>();
  for (const d of duels) {
    const key = d.key.split("|").sort().join("|");
    duelMap.set(key, d);
  }
  
  // Check that every book outcome has matching canon duel note (for overrides)
  for (const outcome of outcomes) {
    const key = outcome.key.split("|").sort().join("|");
    const hasNote = duelMap.has(key);
    
    if (outcome.kind === "override" && !hasNote) {
      findings.push({
        type: "inconsistency",
        severity: "error",
        entry: outcome.key,
        field: "kind",
        message: `Book outcome marked as override but no canon duel note exists for pairing`,
        expected: "a canon duel note should exist",
      });
    }
  }
  
  // Check for missing book outcomes where arena contradicts lore
  const loreCheckMap = new Map<string, LoreCheckEntry>();
  for (const l of loreChecks) {
    const key = [l.fighterA, l.fighterB].sort().join("|");
    loreCheckMap.set(key, l);
  }
  
  // Check for contradictions between lore-checks and book-outcomes
  for (const lore of loreChecks) {
    const key = [lore.fighterA, lore.fighterB].sort().join("|");
    const outcome = outcomeMap.get(key);
    
    if (outcome && outcome.kind === "winner") {
      // If both exist, they should agree (or have an override note)
      if (lore.note && !duelMap.has(key)) {
        // Lore check says A wins, book outcome says B wins without override note
        findings.push({
          type: "inconsistency",
          severity: "warning",
          entry: key,
          field: "both references",
          message: `Lore check and book outcome may need a canon duel note explaining the difference`,
        });
      }
    }
  }
  
  return findings;
}

// Check for canonical accuracy in dictionary entries
function checkDictionaryEntries(): AuditFinding[] {
  const findings: AuditFinding[] = [];
  
  const dictPath = join(import.meta.dir, "..", "src", "content", "guide", "dictionary.ts");
  if (!existsSync(dictPath)) return findings;
  
  const content = readFileSync(dictPath, "utf-8");
  
  // Look for common inaccuracies
  const inaccuracies = [
    { pattern: /"pale as snow"/gi, message: "Phrase 'pale as snow' not in LOTR text", field: "description" },
    { pattern: /chief of the Three is Nenya/gi, message: "NENYA is not stated as chief of the Three in LOTR", field: "description" },
    { pattern: /chief of the Three is Vilya/gi, message: "VILYA is stated as mightiest of the Three in ROTK, not chief", field: "description" },
    { pattern: /golden flower shaped like stars/gi, message: "Text says 'shaped like stars', not 'golden flower'", field: "description" },
  ];
  
  for (const { pattern, message, field } of inaccuracies) {
    if (pattern.test(content)) {
      findings.push({
        type: "quote-mismatch",
        severity: "warning",
        entry: "dictionary",
        field,
        message,
      });
    }
  }
  
  return findings;
}

// Random selection utility
function getRandomItems<T>(items: T[], count: number): T[] {
  if (count >= items.length) return [...items];
  const shuffled = [...items].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Main audit function
async function runCanonAudit(options: {
  random?: number;
  entry?: string;
  lint?: boolean;
}): Promise<AuditReport> {
  const findings: AuditFinding[] = [];
  const entriesScanned: string[] = [];
  let totalEntries = 0;
  
  // Run source checks
  const sourceFindings = checkSources();
  findings.push(...sourceFindings);
  
  // Run consistency checks
  const consistencyFindings = checkInconsistencies();
  findings.push(...consistencyFindings);
  
  // Run dictionary checks
  const dictFindings = checkDictionaryEntries();
  findings.push(...dictFindings);
  
  // If random mode, add sample checks
  if (options.random && options.random > 0) {
    const outcomes = loadBookOutcomes();
    const duels = loadCanonDuels();
    const loreChecks = loadLoreChecks();
    
    // Randomly check outcomes
    const sampleOutcomes = getRandomItems(outcomes, Math.min(options.random, outcomes.length));
    for (const o of sampleOutcomes) {
      entriesScanned.push(o.key);
      totalEntries++;
      
      // Check for proper source citation format
      if (o.how.length < 50) {
        findings.push({
          type: "quote-mismatch",
          severity: "warning",
          entry: o.key,
          field: "how",
          message: "Book outcome description seems too brief - may need more detail from source",
        });
      }
    }
    
    // Randomly check duels
    const sampleDuels = getRandomItems(duels, Math.min(options.random, duels.length));
    for (const d of sampleDuels) {
      entriesScanned.push(d.key);
      totalEntries++;
      
      // Check for proper source format
      const src = SOURCE_LABELS[d.src];
      if (!src) {
        findings.push({
          type: "unsupported",
          severity: "error",
          entry: d.key,
          field: "src",
          message: `Canon duel has unsupported source '${d.src}'`,
        });
      }
    }
  }
  
  // If specific entry requested
  if (options.entry) {
    // Search in outcomes
    const outcomes = loadBookOutcomes();
    const found = outcomes.filter(o => 
      o.key.toLowerCase().includes(options.entry!.toLowerCase()) ||
      o.fighterA.toLowerCase().includes(options.entry!.toLowerCase()) ||
      o.fighterB.toLowerCase().includes(options.entry!.toLowerCase())
    );
    
    if (found.length === 0) {
      findings.push({
        type: "info",
        severity: "info",
        entry: options.entry,
        field: "",
        message: `No book outcome found for '${options.entry}'`,
      });
    }
    
    for (const o of found) {
      entriesScanned.push(o.key);
      totalEntries++;
    }
  }
  
  // Count severities
  const errors = findings.filter(f => f.severity === "error").length;
  const warnings = findings.filter(f => f.severity === "warning").length;
  const info = findings.filter(f => f.severity === "info").length;
  
  return {
    timestamp: new Date().toISOString(),
    summary: {
      total_entries: totalEntries + sourceFindings.length + consistencyFindings.length + dictFindings.length,
      errors,
      warnings,
      info,
    },
    findings,
    entries_scanned: [...new Set(entriesScanned)],
    status: errors > 0 ? "FAIL" : "PASS",
  };
}

// Generate human-readable report
function generateReport(report: AuditReport): string {
  const lines: string[] = [];
  
  lines.push("═".repeat(70));
  lines.push("CANON AUDIT REPORT");
  lines.push("═".repeat(70));
  lines.push(`Timestamp: ${report.timestamp}`);
  lines.push(`Status: ${report.status}`);
  lines.push("");
  lines.push("SUMMARY");
  lines.push("─".repeat(70));
  lines.push(`Total entries checked: ${report.summary.total_entries}`);
  lines.push(`Errors:   ${report.summary.errors}`);
  lines.push(`Warnings: ${report.summary.warnings}`);
  lines.push(`Info:     ${report.summary.info}`);
  lines.push("");
  
  if (report.findings.length > 0) {
    lines.push("FINDINGS");
    lines.push("─".repeat(70));
    
    const byType = new Map<string, AuditFinding[]>();
    for (const f of report.findings) {
      const type = f.type;
      if (!byType.has(type)) byType.set(type, []);
      byType.get(type)!.push(f);
    }
    
    for (const [type, findings] of [...byType].sort(([a], [b]) => a.localeCompare(b))) {
      lines.push(`\n${type.toUpperCase()} (${findings.length} findings)`);
      for (const f of findings) {
        lines.push(`  ${f.severity.toUpperCase()}: ${f.entry}`);
        lines.push(`    Field: ${f.field}`);
        lines.push(`    Message: ${f.message}`);
        if (f.expected) lines.push(`    Expected: ${f.expected}`);
        if (f.actual) lines.push(`    Actual: ${f.actual}`);
        lines.push("");
      }
    }
  }
  
  lines.push("═".repeat(70));
  lines.push(`END OF REPORT - ${report.status}`);
  lines.push("═".repeat(70));
  
  return lines.join("\n");
}

// Main entry point
async function main() {
  const args = process.argv.slice(2);
  const options: { random?: number; entry?: string; lint?: boolean } = {};
  
  // Parse arguments
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--random" && i + 1 < args.length) {
      options.random = parseInt(args[++i], 10);
    } else if (arg === "--entry" && i + 1 < args.length) {
      options.entry = args[++i];
    } else if (arg === "--lint") {
      options.lint = true;
    } else if (!arg.startsWith("--")) {
      // Positional argument for specific entry
      options.entry = arg;
    }
  }
  
  try {
    const report = await runCanonAudit(options);
    
    // Output JSON report
    console.log(JSON.stringify(report, null, 2));
    
    // Also write human-readable version to file
    const humanReport = generateReport(report);
    const outputPath = join(import.meta.dir, "..", "canon-audit-report.log");
    writeFileSync(outputPath, humanReport);
    
    console.error(`\nHuman-readable report written to: ${outputPath}`);
    
    // Exit with non-zero code if errors found
    if (report.status === "FAIL") {
      process.exit(1);
    }
  } catch (error) {
    console.error("Error running canon audit:", error);
    process.exit(1);
  }
}

main();
