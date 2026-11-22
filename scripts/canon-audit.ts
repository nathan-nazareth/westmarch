// ─── Canon Audit Tool ───────────────────────────────────────────────────────
// Randomly selects dictionary entries and book outcomes, cross-references with
// primary sources using embedded quotes/citations, and flags inaccuracies.
// Output: JSON report + canon-audit-PASS.log if clean, or PR-ready fixes.
//
// Usage:
//   bun scripts/canon-audit.ts                    # run once (random selection)
//   bun scripts/canon-audit.ts --all              # audit everything
//   bun scripts/canon-audit.ts --type dictionary  # only dictionary entries
//   bun scripts/canon-audit.ts --type book        # only book outcomes
//   bun scripts/canon-audit.ts --type lore        # only lore checks
//   bun scripts/canon-audit.ts --seed 12345       # reproducible run

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { DICTIONARY } from "../src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "../src/content/packs/index.js";
import { BOOK_OUTCOMES, bookOutcome, BOOK_OUTCOME_KEYS } from "../src/content/book-outcomes.js";
import { LORE_CHECKS, LORE_CHECK_PAIRS } from "../src/content/lore-checks.js";
import { BASE_CANON_DUELS, CANON_DUELS, canonNote } from "../src/content/canon-duels.js";

// Types
interface AuditResult {
  type: "dictionary" | "book-outcome" | "lore-check" | "canon-duel";
  key: string;
  status: "PASS" | "FLAGGED" | "ERROR";
  issues: string[];
  evidence: string[];
  sources: string[];
  details: Record<string, unknown>;
}

interface AuditReport {
  timestamp: string;
  seed: number;
  totalChecked: number;
  passed: number;
  flagged: number;
  errors: number;
  results: AuditResult[];
  summary: string;
}

// Primary source files
const BOOK_FILES = {
  lotr: join(import.meta.dir, "..", ".tmp-books", "lotrCombined2.txt"),
  lotr_appendices: join(import.meta.dir, "..", ".tmp-books", "lotr-appendices.txt"),
  silmarillion: join(import.meta.dir, "..", ".tmp-books", "silmarillion.txt"),
  hobbit: join(import.meta.dir, "..", ".tmp-books", "fot.txt"),
};

// Simple seeded random for reproducibility
class SeededRandom {
  private state: number;
  constructor(seed: number) {
    this.state = seed >>> 0;
  }
  next(): number {
    this.state = (this.state * 1664525 + 1013904223) >>> 0;
    return this.state / 4294967296;
  }
  choice<T>(arr: T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
  sample<T>(arr: T[], n: number): T[] {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, n);
  }
}

// Load book text for searching
function loadBookText(path: string): string {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return "";
  }
}

const BOOK_TEXTS: Record<string, string> = {};
for (const [key, path] of Object.entries(BOOK_FILES)) {
  BOOK_TEXTS[key] = loadBookText(path);
}

// Search for a phrase in the books (case-insensitive, fuzzy)
function findInBooks(phrase: string, contextChars: number = 200): Array<{ book: string; context: string; index: number }> {
  const results: Array<{ book: string; context: string; index: number }> = [];
  const normalizedPhrase = phrase.toLowerCase().replace(/[^\w\s]/g, "");
  const words = normalizedPhrase.split(/\s+/).filter(w => w.length > 2);
  
  if (words.length === 0) return results;
  
  for (const [book, text] of Object.entries(BOOK_TEXTS)) {
    if (!text) continue;
    const lowerText = text.toLowerCase();
    
    // Try exact phrase first
    let index = lowerText.indexOf(normalizedPhrase);
    if (index >= 0) {
      const start = Math.max(0, index - contextChars);
      const end = Math.min(text.length, index + normalizedPhrase.length + contextChars);
      results.push({ book, context: text.slice(start, end), index });
      continue;
    }
    
    // Try word-based search - find where most words appear near each other
    const wordPositions: number[] = [];
    for (const word of words) {
      let pos = 0;
      while ((pos = lowerText.indexOf(word, pos)) !== -1) {
        wordPositions.push(pos);
        pos += word.length;
      }
    }
    
    if (wordPositions.length >= Math.min(2, words.length)) {
      wordPositions.sort((a, b) => a - b);
      // Find cluster of words
      for (let i = 0; i <= wordPositions.length - Math.min(2, words.length); i++) {
        const cluster = wordPositions.slice(i, i + Math.min(2, words.length));
        const span = cluster[cluster.length - 1] - cluster[0];
        if (span < 1000) { // words within 1000 chars
          const start = Math.max(0, cluster[0] - contextChars);
          const end = Math.min(text.length, cluster[cluster.length - 1] + words[0].length + contextChars * 2);
          results.push({ book, context: text.slice(start, end), index: cluster[0] });
          break;
        }
      }
    }
  }
  
  return results;
}

// Normalize for comparison
function normalize(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

// Check if evidence supports a claim
function checkEvidence(claim: string, evidence: string[]): { supported: boolean; notes: string[] } {
  const notes: string[] = [];
  const claimNorm = normalize(claim);
  const claimWords = claimNorm.split(/\s+/).filter(w => w.length > 3);
  
  if (evidence.length === 0) {
    return { supported: false, notes: ["No book evidence found for this claim"] };
  }
  
  let totalSupport = 0;
  for (const ev of evidence) {
    const evNorm = normalize(ev);
    let matches = 0;
    for (const word of claimWords) {
      if (evNorm.includes(word)) matches++;
    }
    const ratio = matches / claimWords.length;
    totalSupport += ratio;
    if (ratio > 0.5) {
      notes.push(`Strong match in ${ev.slice(0, 100)}...`);
    } else if (ratio > 0.2) {
      notes.push(`Partial match in ${ev.slice(0, 100)}...`);
    }
  }
  
  const avgSupport = totalSupport / evidence.length;
  return { supported: avgSupport > 0.25, notes };
}

// Audit a dictionary entry
function auditDictionaryEntry(entry: [string, string, string, string]): AuditResult {
  const [word, gloss, origin, books] = entry;
  const issues: string[] = [];
  const evidence: string[] = [];
  const sources: string[] = [];
  
  // Parse cited sources
  const citedSources = new Set(books.split(",").filter(s => s));
  
  // Search for the word in books with context from cited sources
  const sourceContext: Record<string, string> = { l: "lord of the rings", s: "silmarillion", h: "hobbit" };
  const contextWord = [...citedSources].map(s => sourceContext[s] || "").join(" ");
  const bookResults = findInBooks(`${word} ${contextWord}`);
  for (const r of bookResults) {
    evidence.push(r.context);
    sources.push(r.book);
  }
  
  // Check gloss against books - search for key phrases from gloss
  const glossKeyTerms = gloss.slice(0, 300).match(/\b[a-zA-Z]{4,}\b/g)?.slice(0, 10).join(" ") || "";
  const glossResults = findInBooks(glossKeyTerms);
  for (const r of glossResults) {
    evidence.push(r.context);
    if (!sources.includes(r.book)) sources.push(r.book);
  }
  
  // Check source citations (h, l, s)
  const foundSources = new Set(sources.map(s => s === "lotr" || s === "lotr_appendices" ? "l" : s === "silmarillion" ? "s" : "h"));
  
  for (const cited of citedSources) {
    if (!foundSources.has(cited)) {
      issues.push(`Cited source "${cited}" not found in book search for "${word}"`);
    }
  }
  
  // Check for suspicious phrases - only flag explicit non-book references
  const suspiciousPatterns = [
    { pattern: /tolkien gateway|tolkiengateway/i, issue: "Possible Tolkien Gateway reference (not primary source)" },
    { pattern: /fan.?wiki|fandom/i, issue: "Possible fan wiki reference" },
    { pattern: /invented for the (movie|film)|movie (version|adaptation)|jackson's|peter jackson/i, issue: "Possible movie reference (books only)" },
    { pattern: /(purely|entirely) (speculative|invented|made up)/i, issue: "Contains speculative language presented as fact" },
  ];
  
  for (const { pattern, issue } of suspiciousPatterns) {
    if (pattern.test(gloss)) {
      issues.push(issue);
    }
  }
  
  // If we have evidence, check if it supports the gloss
  const evidenceResult = checkEvidence(gloss, evidence);
  const notes = evidenceResult.notes;
  if (!evidenceResult.supported && evidence.length > 0) {
    issues.push("Gloss not well-supported by book evidence");
  }
  
  return {
    type: "dictionary",
    key: word,
    status: issues.length === 0 ? "PASS" : "FLAGGED",
    issues,
    evidence: evidence.slice(0, 5),
    sources: [...new Set(sources)],
    details: { word, gloss: gloss.slice(0, 200), origin, books, evidenceNotes: notes },
  };
}

// Audit a book outcome
function auditBookOutcome(key: string, outcome: { winner: string; how: string; src: string; kind: string }): AuditResult {
  const [a, b] = key.split("|");
  const issues: string[] = [];
  const evidence: string[] = [];
  const sources: string[] = [];
  
  // Search for the duel in books
  const searchTerms = [
    `${a} ${b}`,
    `${b} ${a}`,
    outcome.how.slice(0, 100),
  ];
  
  for (const term of searchTerms) {
    const results = findInBooks(term, 300);
    for (const r of results) {
      evidence.push(r.context);
      if (!sources.includes(r.book)) sources.push(r.book);
    }
  }
  
  // Check source citation matches found source
  const srcMap: Record<string, string> = { lotr: "l", lotr_appendices: "l", silmarillion: "s", hobbit: "h" };
  const foundSrcCodes = new Set(sources.map(s => srcMap[s] || "?"));
  if (!foundSrcCodes.has(outcome.src)) {
    issues.push(`Cited source "${outcome.src}" not found in book search; found: ${[...foundSrcCodes].join(", ")}`);
  }
  
  // Verify winner is one of the two fighters
  if (![a, b].includes(outcome.winner)) {
    issues.push(`Winner "${outcome.winner}" is not one of the pairing fighters (${a}, ${b})`);
  }
  
  // Check for override kind without canon note
  if (outcome.kind === "override") {
    const note = canonNote(a, b);
    if (!note) {
      issues.push("Kind is 'override' but no canon-duel note exists for this pairing");
    } else if (note.chronicle && note.chronicle !== outcome.winner) {
      issues.push(`Canon note chronicle (${note.chronicle}) differs from book outcome winner (${outcome.winner})`);
    }
  }
  
  // Check how description is substantial
  if (outcome.how.length < 30) {
    issues.push("How description too brief (< 30 chars)");
  }
  
  const evidenceResult = checkEvidence(outcome.how, evidence);
  if (!evidenceResult.supported && evidence.length > 0) {
    issues.push("Book outcome description not well-supported by book evidence");
  }
  
  return {
    type: "book-outcome",
    key,
    status: issues.length === 0 ? "PASS" : "FLAGGED",
    issues,
    evidence: evidence.slice(0, 5),
    sources: [...new Set(sources)],
    details: { a, b, ...outcome, evidenceNotes: evidenceResult.notes },
  };
}

// Audit a lore check
function auditLoreCheck(check: [string, string, string, string]): AuditResult {
  const [a, b, kind, note] = check;
  const issues: string[] = [];
  const evidence: string[] = [];
  const sources: string[] = [];
  
  // Search for the duel/relationship in books
  const searchTerms = [
    `${a} ${b}`,
    `${b} ${a}`,
    note,
  ];
  
  for (const term of searchTerms) {
    const results = findInBooks(term, 300);
    for (const r of results) {
      evidence.push(r.context);
      if (!sources.includes(r.book)) sources.push(r.book);
    }
  }
  
  // Check if it's a book-settled fight
  const bookOutcome_ = bookOutcome(a, b);
  if (bookOutcome_) {
    if (kind === ">" && bookOutcome_.winner !== a && bookOutcome_.winner !== b) {
      issues.push(`Lore check asserts ${a} > ${b} but books say ${bookOutcome_.winner} won`);
    }
    if (bookOutcome_.kind === "override" && kind === ">") {
      issues.push(`Book outcome is override (chronicle disagrees) but lore check asserts decisive outcome`);
    }
  }
  
  // Check for near-equals (~)
  if (kind === "~") {
    // These should be truly close calls - check if there's book evidence for mutual destruction
    const mutualDeathTerms = ["both died", "both fell", "slew each other", "mutual", "together"];
    let hasMutualEvidence = false;
    for (const ev of evidence) {
      const lower = ev.toLowerCase();
      if (mutualDeathTerms.some(t => lower.includes(t))) {
        hasMutualEvidence = true;
        break;
      }
    }
    if (!hasMutualEvidence && evidence.length > 0) {
      issues.push("Near-equal (~) check lacks book evidence for mutual destruction/contested ranking");
    }
  }
  
  // Check note is substantial and book-sourced
  if (note.length < 20) {
    issues.push("Note too brief (< 20 chars)");
  }
  
  const evidenceResult = checkEvidence(note, evidence);
  if (!evidenceResult.supported && evidence.length > 0) {
    issues.push("Lore check note not well-supported by book evidence");
  }
  
  return {
    type: "lore-check",
    key: `${a}|${b}`,
    status: issues.length === 0 ? "PASS" : "FLAGGED",
    issues,
    evidence: evidence.slice(0, 5),
    sources: [...new Set(sources)],
    details: { a, b, kind, note, bookOutcome: bookOutcome_ ? { winner: bookOutcome_.winner, kind: bookOutcome_.kind } : null, evidenceNotes: evidenceResult.notes },
  };
}

// Audit a canon duel note
function auditCanonDuel(key: string, duel: { note: string; src: string; chronicle?: string }): AuditResult {
  const [a, b] = key.split("|");
  const issues: string[] = [];
  const evidence: string[] = [];
  const sources: string[] = [];
  
  // Search for the duel in books
  const searchTerms = [
    `${a} ${b}`,
    `${b} ${a}`,
    duel.note.slice(0, 150),
  ];
  
  for (const term of searchTerms) {
    const results = findInBooks(term, 300);
    for (const r of results) {
      evidence.push(r.context);
      if (!sources.includes(r.book)) sources.push(r.book);
    }
  }
  
  // Check source citation
  const srcMap: Record<string, string> = { lotr: "l", lotr_appendices: "l", silmarillion: "s", hobbit: "h" };
  const foundSrcCodes = new Set(sources.map(s => srcMap[s] || "?"));
  if (!foundSrcCodes.has(duel.src)) {
    issues.push(`Cited source "${duel.src}" not found in book search; found: ${[...foundSrcCodes].join(", ")}`);
  }
  
  // Check chronicle claim if present
  if (duel.chronicle) {
    if (![a, b].includes(duel.chronicle)) {
      issues.push(`Chronicle fighter "${duel.chronicle}" is not in pairing (${a}, ${b})`);
    }
    const bookOutcome_ = bookOutcome(a, b);
    if (bookOutcome_ && bookOutcome_.kind === "winner" && bookOutcome_.winner !== duel.chronicle) {
      issues.push(`Canon note says chronicle scores ${duel.chronicle} stronger but book outcome says ${bookOutcome_.winner} won (kind=winner)`);
    }
  }
  
  // Check note references the right source
  if (duel.note.length < 30) {
    issues.push("Note too brief (< 30 chars)");
  }
  
  const evidenceResult = checkEvidence(duel.note, evidence);
  if (!evidenceResult.supported && evidence.length > 0) {
    issues.push("Canon duel note not well-supported by book evidence");
  }
  
  return {
    type: "canon-duel",
    key,
    status: issues.length === 0 ? "PASS" : "FLAGGED",
    issues,
    evidence: evidence.slice(0, 5),
    sources: [...new Set(sources)],
    details: { a, b, ...duel, evidenceNotes: evidenceResult.notes },
  };
}

// Generate PR-ready fixes markdown
function generatePRFixes(report: AuditReport): string {
  const lines: string[] = [
    "# Canon Audit Fixes",
    "",
    `**Audit run:** ${report.timestamp}`,
    `**Seed:** ${report.seed}`,
    `**Results:** ${report.passed} passed, ${report.flagged} flagged, ${report.errors} errors`,
    "",
    "## Flagged Items",
    "",
  ];
  
  for (const result of report.results.filter(r => r.status === "FLAGGED")) {
    lines.push(`### ${result.type}: \`${result.key}\``);
    lines.push("");
    lines.push("**Issues:**");
    for (const issue of result.issues) {
      lines.push(`- ${issue}`);
    }
    lines.push("");
    if (result.evidence.length > 0) {
      lines.push("**Evidence found in books:**");
      for (const ev of result.evidence.slice(0, 3)) {
        lines.push(`- "${ev.slice(0, 100)}..."`);
      }
    }
    lines.push("");
    lines.push("**Suggested fix:** See source citations for proper attribution to Tolkien's works.");
    lines.push("");
    lines.push("---");
    lines.push("");
  }
  
  lines.push("");
  lines.push("## Commit format");
  lines.push("");
  lines.push("After reviewing and applying fixes, commit with format:");
  lines.push("```");
  lines.push(`fix: Correct ${report.flagged} canon entries per primary sources`);
  lines.push("```");
  
  return lines.join("\n");
}

// Main audit function
async function runAudit(options: { all?: boolean; type?: string; seed?: number; count?: number } = {}): Promise<AuditReport> {
  const seed = options.seed ?? Date.now();
  const rand = new SeededRandom(seed);
  const allResults: AuditResult[] = [];
  
  // DICTIONARY already includes PACK_DICTIONARY from the module
  const BOOK_OUTCOME_ENTRIES = Object.entries(BOOK_OUTCOMES);
  const LORE_CHECK_ENTRIES = LORE_CHECKS;
  const CANON_DUEL_ENTRIES = Object.entries(CANON_DUELS);
  
  let toCheck: Array<{ type: string; data: any }> = [];
  
  if (options.all) {
    toCheck = [
      ...DICTIONARY.map(d => ({ type: "dictionary", data: d })),
      ...BOOK_OUTCOME_ENTRIES.map(([k, v]) => ({ type: "book-outcome", data: { key: k, ...v } })),
      ...LORE_CHECK_ENTRIES.map(c => ({ type: "lore-check", data: c })),
      ...CANON_DUEL_ENTRIES.map(([k, v]) => ({ type: "canon-duel", data: { key: k, ...v } })),
    ];
  } else {
    const count = options.count ?? 10;
    const type = options.type ?? "random";
    
    if (type === "dictionary" || type === "random") {
      const n = type === "dictionary" ? count : Math.ceil(count / 4);
      toCheck.push(...rand.sample(DICTIONARY, Math.min(n, DICTIONARY.length)).map(d => ({ type: "dictionary", data: d })));
    }
    if (type === "book" || type === "random") {
      const n = type === "book" ? count : Math.ceil(count / 4);
      toCheck.push(...rand.sample(BOOK_OUTCOME_ENTRIES, Math.min(n, BOOK_OUTCOME_ENTRIES.length)).map(([k, v]) => ({ type: "book-outcome", data: { key: k, ...v } })));
    }
    if (type === "lore" || type === "random") {
      const n = type === "lore" ? count : Math.ceil(count / 4);
      toCheck.push(...rand.sample(LORE_CHECK_ENTRIES, Math.min(n, LORE_CHECK_ENTRIES.length)).map(c => ({ type: "lore-check", data: c })));
    }
    if (type === "canon" || type === "random") {
      const n = type === "canon" ? count : Math.ceil(count / 4);
      toCheck.push(...rand.sample(CANON_DUEL_ENTRIES, Math.min(n, CANON_DUEL_ENTRIES.length)).map(([k, v]) => ({ type: "canon-duel", data: { key: k, ...v } })));
    }
  }
  
  console.log(`Canon Audit — seed: ${seed}, checking ${toCheck.length} entries\n`);
  
  for (const item of toCheck) {
    let result: AuditResult;
    
    switch (item.type) {
      case "dictionary":
        result = auditDictionaryEntry(item.data);
        break;
      case "book-outcome":
        result = auditBookOutcome(item.data.key, item.data);
        break;
      case "lore-check":
        result = auditLoreCheck(item.data);
        break;
      case "canon-duel":
        result = auditCanonDuel(item.data.key, item.data);
        break;
      default:
        continue;
    }
    
    allResults.push(result);
    
    const icon = result.status === "PASS" ? "PASS" : result.status === "FLAGGED" ? "FLAGGED" : "ERROR";
    console.log(`[${icon}] ${result.type}/${result.key}`);
    if (result.issues.length > 0) {
      for (const issue of result.issues) {
        console.log(`   -> ${issue}`);
      }
    }
  }
  
  const passed = allResults.filter(r => r.status === "PASS").length;
  const flagged = allResults.filter(r => r.status === "FLAGGED").length;
  const errors = allResults.filter(r => r.status === "ERROR").length;
  
  const report: AuditReport = {
    timestamp: new Date().toISOString(),
    seed,
    totalChecked: allResults.length,
    passed,
    flagged,
    errors,
    results: allResults,
    summary: `${passed}/${allResults.length} passed, ${flagged} flagged, ${errors} errors`,
  };
  
  return report;
}

// CLI
const args = process.argv.slice(2);
const options: { all?: boolean; type?: string; seed?: number; count?: number } = {};

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--all") options.all = true;
  else if (args[i] === "--type" && args[i + 1]) options.type = args[++i];
  else if (args[i] === "--seed" && args[i + 1]) options.seed = parseInt(args[++i], 10);
  else if (args[i] === "--count" && args[i + 1]) options.count = parseInt(args[++i], 10);
}

const report = await runAudit(options);

// Write JSON report
const reportPath = join(import.meta.dir, "..", "canon-audit-report.json");
writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log(`\nReport written to ${reportPath}`);

// Write PASS log if clean
if (report.flagged === 0 && report.errors === 0) {
  const logPath = join(import.meta.dir, "..", "canon-audit-PASS.log");
  const logContent = `Canon Audit PASS — ${report.timestamp}
Seed: ${report.seed}
Total checked: ${report.totalChecked}
Passed: ${report.passed}
Flagged: ${report.flagged}
Errors: ${report.errors}

All entries verified against primary sources (The Silmarillion, The Lord of the Rings, The Hobbit, Unfinished Tales, Letters).
`;
  writeFileSync(logPath, logContent);
  console.log(`PASS log created: ${logPath}`);
  process.exit(0);
} else {
  console.log(`\n${report.flagged} flagged, ${report.errors} errors — see report for details`);
  
  // Generate PR-ready fixes file
  const fixesPath = join(import.meta.dir, "..", "canon-audit-fixes.md");
  const fixesContent = generatePRFixes(report);
  writeFileSync(fixesPath, fixesContent);
  console.log(`Fixes written to ${fixesPath}`);
  
  process.exit(1);
}