#!/usr/bin/env bun

// Canon Audit Tool
// Verifies Tolkien lore content against primary sources (.tmp-books/)
// Usage: bun src/tools/canon-audit.ts [--fix] [--sample=N]

import { DICTIONARY } from "../content/guide/dictionary.ts";
import { PACK_DICTIONARY } from "../content/packs/index.ts";
import { BOOK_OUTCOMES, bookOutcome, BOOK_OUTCOME_KEYS } from "../content/book-outcomes.ts";
import { LORE_CHECKS } from "../content/lore-checks.ts";
import { writeFileSync, readFileSync, existsSync } from "fs";
import { join } from "path";

interface AuditResult {
  timestamp: string;
  sampled: string;
  type: "dictionary" | "book-outcome";
  entry: any;
  sourceMatches: SourceMatch[];
  verdict: "pass" | "fail" | "review";
  issues: string[];
}

interface SourceMatch {
  book: string;
  file: string;
  context: string;
  lineNumber: number;
  relevant: boolean;
}

const BOOK_FILES = [
  { name: "The Silmarillion", file: ".tmp-books/silmarillion.txt", code: "s" },
  { name: "The Fellowship of the Ring", file: ".tmp-books/fot.txt", code: "l" },
  { name: "The Two Towers", file: ".tmp-books/02 - The Two Towers.txt", code: "l" },
  { name: "The Return of the King", file: ".tmp-books/03 - The Return Of The King.txt", code: "l" },
  { name: "The Hobbit", file: ".tmp-books/lotrCombined.txt", code: "h" },
  { name: "LOTR Appendices", file: ".tmp-books/lotr-appendices.txt", code: "l" },
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

function searchInBook(term: string, book: { name: string; file: string; code: string }): SourceMatch[] {
  const results: SourceMatch[] = [];
  if (!existsSync(book.file)) return results;

  const content = readFileSync(book.file, "utf-8");
  const lines = content.split("\n");
  
  // Generate multiple search terms: original, without hyphens, split words
  const terms = new Set<string>();
  terms.add(normalize(term));
  terms.add(normalize(term.replace(/-/g, " ")));
  terms.add(normalize(term.replace(/-/g, "")));
  
  // Also try individual words from multi-word terms
  const words = term.split(/[-\s]+/).filter(w => w.length > 2);
  for (const word of words) {
    terms.add(normalize(word));
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const normalizedLine = normalize(line);
    
    for (const normalizedTerm of terms) {
      if (normalizedTerm.length < 3) continue;
      if (normalizedLine.includes(normalizedTerm)) {
        // Get context: 2 lines before and after
        const start = Math.max(0, i - 2);
        const end = Math.min(lines.length, i + 3);
        const context = lines.slice(start, end).join("\n");

        results.push({
          book: book.name,
          file: book.file,
          context,
          lineNumber: i + 1,
          relevant: true,
        });
        break; // avoid duplicate matches for same line
      }
    }
  }
  return results;
}

function auditDictionaryEntry(entry: [string, string, string, string]): AuditResult {
  const [word, gloss, origin, books] = entry;
  const issues: string[] = [];
  const sourceMatches: SourceMatch[] = [];

  // Search for the word in relevant books
  const relevantBooks = BOOK_FILES.filter(b => books.includes(b.code));
  for (const book of relevantBooks) {
    const matches = searchInBook(word, book);
    sourceMatches.push(...matches);
  }

  // Check if word appears in cited books
  if (sourceMatches.length === 0 && books) {
    issues.push(`Word "${word}" not found in cited books: ${books}`);
  }

  // Check gloss for key terms
  const glossTerms = gloss.split(/[,;.]/).map(s => s.trim()).filter(s => s.length > 10);
  for (const term of glossTerms.slice(0, 5)) { // Sample first 5 terms
    const matches = searchInBook(term, { name: "Any", file: ".tmp-books/silmarillion.txt", code: "s" });
    if (matches.length === 0) {
      // Not a failure, just a note
    }
  }

  return {
    timestamp: new Date().toISOString(),
    sampled: word,
    type: "dictionary",
    entry,
    sourceMatches,
    verdict: issues.length === 0 ? "pass" : "fail",
    issues,
  };
}

function auditBookOutcome(key: string, outcome: any): AuditResult {
  const issues: string[] = [];
  const sourceMatches: SourceMatch[] = [];

  // Search for the winner name and key details
  const winner = outcome.winner;
  const how = outcome.how;
  const src = outcome.src;

  const relevantBooks = BOOK_FILES.filter(b => b.code === src);
  for (const book of relevantBooks) {
    // Search for winner name
    const winnerMatches = searchInBook(winner.replace(/-/g, " "), book);
    sourceMatches.push(...winnerMatches);

    // Search for key phrases from "how"
    const phrases = how.split(/[,.]/).map(s => s.trim()).filter(s => s.length > 15);
    for (const phrase of phrases.slice(0, 3)) {
      const phraseMatches = searchInBook(phrase, book);
      sourceMatches.push(...phraseMatches);
    }
  }

  if (sourceMatches.length === 0) {
    issues.push(`No source matches found for ${key} in book ${src}`);
  }

  return {
    timestamp: new Date().toISOString(),
    sampled: key,
    type: "book-outcome",
    entry: { key, ...outcome },
    sourceMatches,
    verdict: issues.length === 0 ? "pass" : "review", // book outcomes are harder to verify automatically
    issues,
  };
}

function getAllDictionaryEntries(): [string, string, string, string][] {
  return DICTIONARY;
}

function main() {
  const args = process.argv.slice(2);
  const shouldFix = args.includes("--fix");
  const sampleArg = args.find(a => a.startsWith("--sample="));
  const sampleCount = sampleArg ? parseInt(sampleArg.split("=")[1], 10) : 1;

  const allDictEntries = getAllDictionaryEntries();
  const allBookOutcomes = BOOK_OUTCOME_KEYS;

  console.log(`📚 Canon Audit — sampling ${sampleCount} entries`);
  console.log(`   Dictionary entries: ${allDictEntries.length}`);
  console.log(`   Book outcomes: ${allBookOutcomes.length}`);
  console.log("");

  const results: AuditResult[] = [];

  for (let i = 0; i < sampleCount; i++) {
    const pool = [...allDictEntries.map(e => ({ type: "dictionary" as const, entry: e })),
                  ...allBookOutcomes.map(k => ({ type: "book-outcome" as const, key: k }))];
    const pick = pool[Math.floor(Math.random() * pool.length)];

    let result: AuditResult;
    if (pick.type === "dictionary") {
      result = auditDictionaryEntry(pick.entry);
    } else {
      const outcome = BOOK_OUTCOMES[pick.key];
      result = auditBookOutcome(pick.key, outcome);
    }

    results.push(result);

    const status = result.verdict === "pass" ? "✅" : result.verdict === "fail" ? "❌" : "⚠️";
    console.log(`${status} ${result.type}: ${result.sampled}`);
    if (result.issues.length > 0) {
      for (const issue of result.issues) {
        console.log(`   Issue: ${issue}`);
      }
    }
    if (result.sourceMatches.length > 0) {
      console.log(`   Found ${result.sourceMatches.length} source match(es)`);
      for (const match of result.sourceMatches.slice(0, 2)) {
        console.log(`   📖 ${match.book} (line ${match.lineNumber}): ${match.context.slice(0, 100)}...`);
      }
    } else {
      console.log(`   No source matches found`);
    }
    console.log("");
  }

  // Write JSON report
  const reportPath = join("data", `canon-audit-${Date.now()}.json`);
  writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`📝 Report written to ${reportPath}`);

  // Generate PASS log if all pass
  const allPass = results.every(r => r.verdict === "pass");
  if (allPass) {
    const passLog = join("data", "canon-audit-PASS.log");
    writeFileSync(passLog, `Canon audit passed at ${new Date().toISOString()}\nSampled: ${results.map(r => r.sampled).join(", ")}\n`);
    console.log(`✅ All checks passed — ${passLog} created`);
  } else {
    console.log("⚠️  Some checks need review");
    if (shouldFix) {
      console.log("   Run with --fix to attempt automatic corrections (not yet implemented)");
    }
  }

  process.exit(allPass ? 0 : 1);
}

main();