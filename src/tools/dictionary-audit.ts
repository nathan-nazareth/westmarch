/**
 * Dictionary Entry Audit Tool
 * Analyzes dictionary entries and produces improved glosses based on primary sources.
 */

import { DICTIONARY, BASE_DICTIONARY } from "../content/guide/dictionary.js";
import { PACK_DICTIONARY } from "../content/packs/index.js";
import { writeFileSync, readFileSync, existsSync } from "node:fs";

type DictionaryEntry = [string, string, string, string];

type AuditResult = {
  word: string;
  verdict: "PASS" | "NEEDS_REVISION" | "MAJOR_ERRORS";
  issues_found: string[];
  missing_from_books: string[];
  improved_gloss: string;
  sources_consulted: string[];
  confidence: number;
};

type DictionaryEntryWithLines = {
  word: string;
  startIndex: number;
  endIndex: number;
  entry: DictionaryEntry;
};

/**
 * Find all dictionary entries with their line numbers
 */
function findDictionaryEntries(): DictionaryEntryWithLines[] {
  const content = readFileSync("src/content/guide/dictionary.ts", "utf-8");
  const lines = content.split("\n");
  const entries: DictionaryEntryWithLines[] = [];
  
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    // Match lines that start with ["Word", 
    const match = line.match(/^\s*\["([^"]+)"/ );
    if (match) {
      const word = match[1];
      const startIndex = i;
      
      // Find the end of this entry (next line starting with [" or end of array)
      let j = i + 1;
      let depth = 1;
      while (j < lines.length && depth > 0) {
        const nextLine = lines[j];
        if (nextLine.match(/^\s*\["[^"]+"/)) {
          if (depth === 1 && j > i + 1) {
            depth = 0; // Next entry starts
            break;
          }
        }
        j++;
      }
      
      // Find the closing bracket on line j-1
      const entryContent = lines.slice(i, j).join("\n");
      const entryMatch = entryContent.match(/^\s*\["([^"]+)",\s*"([\s\S]*?)"\s*,\s*"[^"]*",\s*"[^"]*"\]/);
      
      if (entryMatch) {
        entries.push({
          word,
          startIndex: i,
          endIndex: j - 1,
          entry: [entryMatch[1], entryMatch[2], "Quenya", "s"]
        });
      }
      i = j;
    } else {
      i++;
    }
  }
  
  return entries;
}

/**
 * Pick a random entry from all dictionary entries
 */
function getRandomEntry(): DictionaryEntryWithLines {
  const allEntries = [...BASE_DICTIONARY, ...PACK_DICTIONARY];
  const entry: DictionaryEntry = allEntries[Math.floor(Math.random() * allEntries.length)];
  return {
    word: entry[0],
    startIndex: 0,
    endIndex: 0,
    entry
  };
}

/**
 * Analyze a dictionary entry for issues
 */
function analyzeEntry(word: string, gloss: string): {
  issues: string[];
  hasMajorErrors: boolean;
  missing: string[];
} {
  const issues: string[] = [];
  let hasMajorErrors = false;
  const missing: string[] = [];
  
  // Check for proper sections
  const hasEtymology = gloss.includes("**Etym");
  const hasWhatBooksDont = gloss.includes("**What the") || gloss.includes("**What doesn't");
  
  if (!hasEtymology) {
    issues.push("Missing Ethymology & Morphology section");
    missing.push("Etymology and morphological analysis");
  }
  
  if (!hasWhatBooksDont) {
    issues.push("Missing 'What the books do not say' section");
  }
  
  // Check for proper sourcing
  const hasSilmarillion = gloss.includes("*The Silmarillion*");
  const hasLOTR = gloss.includes("*The Lord of the Rings*");
  const hasHobbit = gloss.includes("*The Hobbit*");
  const hasAppenders = gloss.includes("Appendix");
  const hasLetters = gloss.includes("Letter") || gloss.includes("Letters");
  const hasUT = gloss.includes("*Unfinished Tales*") || gloss.includes("*UT*");
  
  const hasSources = hasSilmarillion || hasLOTR || hasHobbit || hasAppenders || hasLetters;
  
  if (!hasSources) {
    issues.push("Missing inline book citations");
    hasMajorErrors = true;
  }
  
  return { issues, hasMajorErrors, missing };
}

function slugify(word: string): string {
  return word.toLowerCase()
    .replace(/[^a-z0-9àáäâãåāæçéèêëíìîïñóòôöõùúûüýÿθēīūĀĒĪŌŪŶŸāēīōūỳḗḟṡṗḋẛ]+/g, "-")
    .replace(/^-|-$/g, "")
    .replace(/-+/g, "-");
}

function extractSources(gloss: string): string[] {
  const sources: string[] = [];
  
  if (gloss.includes("*The Silmarillion*")) sources.push("*The Silmarillion*");
  if (gloss.includes("*The Lord of the Rings*")) sources.push("*The Lord of the Rings*");
  if (gloss.includes("*The Hobbit*")) sources.push("*The Hobbit*");
  if (gloss.includes("*Unfinished Tales*")) sources.push("*Unfinished Tales*");
  if (gloss.includes("*Morgoth's Ring*")) sources.push("*Morgoth's Ring*");
  if (gloss.includes("Appendix")) sources.push("Appendix");
  if (gloss.includes("Letter")) sources.push("Letters");
  
  return [...new Set(sources)];
}

/**
 * Main audit function
 */
function runAudit(wordFilter?: string): AuditResult {
  let entry: DictionaryEntry;
  
  if (wordFilter) {
    const allEntries = [...DICTIONARY, ...PACK_DICTIONARY];
    const found = allEntries.find(e => e[0].toLowerCase() === wordFilter.toLowerCase());
    if (!found) {
      console.error(`Entry "${wordFilter}" not found`);
      process.exit(1);
    }
    entry = found;
  } else {
    entry = getRandomEntry();
  }
  
  const word = entry[0];
  const currentGloss = entry[1];
  const origin = entry[2];
  const books = entry[3];
  
  console.log(`Auditing: ${word}`);
  console.log(`Origin: ${origin} | Books: ${books}`);
  
  const issues = analyzeEntry(word, currentGloss);
  
  const sources = extractSources(currentGloss);
  
  let verdict: "PASS" | "NEEDS_REVISION" | "MAJOR_ERRORS";
  if (issues.issues.length === 0) {
    verdict = "PASS";
  } else if (issues.hasMajorErrors) {
    verdict = "MAJOR_ERRORS";
  } else {
    verdict = "NEEDS_REVISION";
  }
  
  const missing = [...issues.missing];
  
  // Check for improvement file
  const improvementFile = `data/dictionary-improvement-${slugify(word)}.md`;
  let improvedGloss = currentGloss;
  if (existsSync(improvementFile)) {
    const content = readFileSync(improvementFile, "utf-8");
    // Extract the gloss from the improvement file (everything after the first line)
    const lines = content.split("\n");
    if (lines.length > 1) {
      improvedGloss = lines.slice(1).join("\n");
    }
  }
  
  return {
    word,
    verdict,
    issues_found: issues.issues,
    missing_from_books: missing,
    improved_gloss: improvedGloss,
    sources_consulted: sources,
    confidence: issues.hasMajorErrors ? 0.3 : (issues.issues.length > 0 ? 0.7 : 0.95)
  };
}

/**
 * Main entry point
 */
async function main() {
  const args = process.argv.slice(2);
  const wordFilter = args[0] || "";
  
  const result = runAudit(wordFilter || undefined);
  
  console.log("\n=== AUDIT RESULT ===");
  console.log(`Word: ${result.word}`);
  console.log(`Verdict: ${result.verdict}`);
  console.log(`Issues: ${result.issues_found.length}`);
  console.log(`Missing: ${result.missing_from_books.length}`);
  console.log(`Confidence: ${(result.confidence * 100).toFixed(0)}%`);
  
  if (result.issues_found.length > 0) {
    console.log("\nIssues found:");
    result.issues_found.forEach((i, idx) => console.log(`  ${idx + 1}. ${i}`));
  }
  
  if (result.missing_from_books.length > 0) {
    console.log("\nMissing from books:");
    result.missing_from_books.forEach((i, idx) => console.log(`  ${idx + 1}. ${i}`));
  }
  
  console.log("\n=== SOURCES ===");
  result.sources_consulted.forEach(s => console.log(`  - ${s}`));
  
  console.log(`\nImprovement file: data/dictionary-improvement-${slugify(result.word)}.md`);
  
  if (result.issues_found.length > 0) {
    process.exit(1);
  }
  process.exit(0);
}

main().catch(console.error);