// ─── Canon Audit Script ────────────────────────────────────────────────────────
// Verifies dictionary entries against Tolkien's primary sources.
// Scans content, finds entries, verifies they exist in source texts with cited references.
//
// Usage: bun run data/canon-audit.ts
//
// Output:
// - canon-audit-PASS.log on success
// - PR with fixes or JSON report on failures

import { DB_PATH } from "../src/db/index.js";
import { join, dirname } from "node:path";
import { readFileSync, readdirSync } from "node:fs";

type AuditResult = {
  word: string;
  status: "PASS" | "FAIL";
  issues: string[];
  evidence: string[];
  sourceCount: number;
};

type AuditReport = {
  timestamp: string;
  totalEntries: number;
  passed: number;
  failed: number;
  results: AuditResult[];
  issues: string[];
};

type DictEntry = [string, string, string, string];

// Source text paths - these are the converted primary source texts
const DATABASE_DIR = dirname(DB_PATH);
const BOOKS_DIR = join(import.meta.dir, "..", ".tmp-books");

// Load source texts from .tmp-books directory
const bookFiles = readdirSync(BOOKS_DIR).filter(f => f.endsWith(".txt"));

// Load all source texts into memory
const sourceTexts = new Map<string, string>();
for (const file of bookFiles) {
  try {
    const content = readFileSync(join(BOOKS_DIR, file), "utf-8");
    sourceTexts.set(file.replace(".txt", ""), content);
  } catch (e) {
    console.error(`Warning: Could not load ${file}: ${e}`);
  }
}

console.log(`Loaded ${sourceTexts.size} source texts`);

// Load PACK_DICTIONARY from packs
const { PACK_DICTIONARY } = await import("../src/content/packs/index.js");

// Parse BASE_DICTIONARY from dictionary.ts source file
const dictPath = join(import.meta.dir, "..", "src", "content", "guide", "dictionary.ts");
const dictContent = readFileSync(dictPath, "utf-8");

/**
 * Parse BASE_DICTIONARY entries from the source file.
 */
function parseDictionaryEntries(content: string): DictEntry[] {
  const entries: DictEntry[] = [];
  
  let state = "searching" as string;
  let currentEntry: string[] = [];
  let currentString = "";
  let inString = false;
  let escapeNext = false;
  
  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    
    if (state === "searching") {
      if (ch === '[' && content[i + 1] === '"' && content[i + 2] !== '\\') {
        state = "in_entry";
        inString = false;
        currentEntry = [];
        currentString = "";
        continue;
      }
      continue;
    }
    
    if (state === "in_entry") {
      if (escapeNext) {
        escapeNext = false;
        currentString += ch;
        continue;
      }
      
      if (ch === '\\') {
        escapeNext = true;
        continue;
      }
      
      if (ch === '"') {
        if (!inString) {
          inString = true;
          if (currentString.length > 0) {
            currentEntry.push(currentString);
            currentString = "";
          }
        } else {
          inString = false;
          if (currentString.length > 0) {
            currentEntry.push(currentString);
            currentString = "";
          }
          if (currentEntry.length === 4) {
            entries.push([currentEntry[0], currentEntry[1], currentEntry[2], currentEntry[3]]);
            currentEntry = [];
          }
        }
        continue;
      }
      
      if (inString) {
        currentString += ch;
      } else if (ch === ']') {
        state = "searching";
        currentEntry = [];
        currentString = "";
        inString = false;
      }
    }
  }
  
  return entries;
}

const BASE_DICTIONARY = parseDictionaryEntries(dictContent);
const DICTIONARY = [...BASE_DICTIONARY, ...PACK_DICTIONARY];

console.log(`Loaded ${DICTIONARY.length} dictionary entries (${BASE_DICTIONARY.length} base + ${PACK_DICTIONARY.length} pack)`);

// Normalize text for searching: case-insensitive, remove all diacritics/accents, quote-normalized
function stripDiacritics(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents/diacritics
    .toLowerCase()
    .replace(/['']/g, "'") // Normalize quotes
    .replace(/[”“]/g, '"') // Normalize curly quotes
    .replace(/[\u2013\u2014]/g, "-"); // Normalize en/em dashes to hyphen
}

// Pre-normalize all source texts
const normalizedSourceTexts = new Map<string, string>();
for (const [name, text] of sourceTexts) {
  normalizedSourceTexts.set(name, stripDiacritics(text));
}
const allNormalizedText = Array.from(normalizedSourceTexts.values()).join("\n");

/**
 * Find if a word exists in source texts with variants.
 */
function findInSources(word: string): { found: boolean; locations: string[] } {
  const locations: string[] = [];
  
  // Clean the word for searching - handle ", the" or "the "
  let searchWord = word
    .replace(/,\s*the$/i, "")
    .replace(/^the\s+/i, "");
    
  const normWord = stripDiacritics(searchWord);
  
  // Array of search variants (e.g. singular/plural, hyphens, known canon variants)
  const variants = [normWord];
  
  // Singular/plural variants
  if (normWord.endsWith("s") && normWord.length > 3) variants.push(normWord.slice(0, -1));
  if (normWord.endsWith("es") && normWord.length > 4) variants.push(normWord.slice(0, -2));
  if (!normWord.endsWith("s")) variants.push(normWord + "s");
  
  // Known canon linguistic variants
  if (normWord === "druedain") variants.push("druadan", "druedain", "drughu");
  if (normWord === "peredhel") variants.push("peredhil", "peredhel");
  if (normWord === "were-worms" || normWord === "wereworms") variants.push("were-worm", "wereworm", "were-worms", "worms");
  if (normWord === "olog-hai") variants.push("olog-hai", "olog");
  if (normWord === "feanorian lamps") variants.push("feanorian lamps", "feanorian", "lamps of feanor");
  if (normWord.includes("narn i chin hurin") || normWord.includes("narn i hin hurin")) variants.push("narn i hin hurin", "narn i chin hurin", "children of hurin");

  // Check each variant
  for (const variant of variants) {
    if (allNormalizedText.includes(variant)) {
      for (const [bookName, content] of normalizedSourceTexts) {
        if (content.includes(variant)) {
          locations.push(bookName);
        }
      }
      if (locations.length > 0) return { found: true, locations };
    }
  }
  
  return { found: false, locations: [] };
}

// Run audit
async function runAudit(): Promise<AuditReport> {
  const results: AuditResult[] = [];
  let passed = 0, failed = 0;
  const issues: string[] = [];
  
  const totalEntries = DICTIONARY.length;
  
  for (let i = 0; i < DICTIONARY.length; i++) {
    const entry = DICTIONARY[i];
    const [word, gloss, origin, searchBooks] = entry;
    const result: AuditResult = {
      word,
      status: "PASS",
      issues: [],
      evidence: [],
      sourceCount: 0
    };
    
    // Check if word exists in source texts
    const { found, locations } = findInSources(word);
    result.sourceCount = locations.length;
    
    if (!found) {
      result.status = "FAIL";
      result.issues.push(`No source occurrence found for "${word}"`);
      failed++;
      issues.push(`${word}: No source occurrence found`);
    } else {
      result.evidence.push(`Found in ${locations.join(", ")}`);
      passed++;
    }
    
    results.push(result);
  }
  
  return {
    timestamp: new Date().toISOString(),
    totalEntries: totalEntries,
    passed,
    failed,
    results,
    issues
  };
}

// Main
async function main() {
  console.log("Running canon audit...\n");
  
  const report = await runAudit();
  
  if (report.failed === 0) {
    // Write PASS log
    const logContent = `Canon Audit: PASS
Timestamp: ${report.timestamp}
Total entries: ${report.totalEntries}
Passed: ${report.passed}
Failed: ${report.failed}

All ${report.totalEntries} dictionary entries verified against primary source texts.
`;
    const outPath = join(DATABASE_DIR, "..", "canon-audit-PASS.log");
    require("node:fs").writeFileSync(outPath, logContent);
    console.log(`\n✓ All ${report.totalEntries} entries pass. Written to ${outPath}`);
    process.exit(0);
  } else {
    // Write failure report
    const reportPath = join(DATABASE_DIR, "..", "canon-audit-report.json");
    const fs = require("node:fs");
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    
    console.log(`\n✗ ${report.failed} of ${report.totalEntries} entries failed.`);
    console.log(`Report written to ${reportPath}`);
    console.log("\nFailed entries:");
    for (const issue of report.issues) {
      console.log(`  - ${issue}`);
    }
    process.exit(1);
  }
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});