// ─── Dictionary Audit Routine ───────────────────────────────────────
// Verifies a single entry from the Dictionary of Middle-earth against
// primary Tolkien sources. Picks one dictionary word at random (no state
// kept of which was reviewed). Returns a verdict with revision proposal.
//
// Usage: bun run tools/dictionary-audit.ts
//
import { BASE_DICTIONARY } from "../content/guide/dictionary.js";
import { PACKS } from "../content/packs/index.js";

const allEntries: [string, string, string, string][] = [];

// Merge BASE_DICTIONARY
allEntries.push(...BASE_DICTIONARY);

// Merge packs — packs provide an array keyed dictionaries; we flatten them
for (const pack of PACKS) {
  if (pack.dictionary && Array.isArray(pack.dictionary)) {
    const mergedDict = pack.dictionary as [string, string, string, string][];
    allEntries.push(...mergedDict);
  }
}

// Pick one random entry (no persistence, no logging of which was picked)
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
const [word, gloss, origin, books] = entry;

console.log(`--- Dictionary Entry to Audit ---`);
console.log(`Word: "${word}"`);
console.log(`Origin: "${origin}" (${books})`);
console.log(`Gloss length: ${gloss.length} characters`);
console.log();

// PDF prompt for detailed verification and revision
const prompt = `You are a Tolkien scholar tasked with auditing ONE dictionary entry from the Dictionary of Middle-earth ([${word}] in the Westmarch project).

Your task is to verify accuracy against primary sources (The Silmarillion, The Lord of the Rings, The Hobbit, and where relevant The Letters of J.R.R. Tolkien, The History of Middle-earth volumes, Unfinished Tales), then produce a JSON object with verdict, issues found, gaps, improved gloss, and sources consulted.

### Entry You Are Auditing

**Word:** ${word}
**Gloss to verify:**\n${gloss}

### Output Format

Return a JSON object with this structure exactly:

\`\`\`json
{
  "word": "${word}",
  "verdict": "PASS" | "NEEDS_REVISION" | "MAJOR_ERRORS",
  "issues_found": [
    "Specific issue 1 with location in current gloss",
    "Specific issue 2..."
  ],
  "missing_from_books": [
    "Book-attested fact not in current entry",
    "Another missing fact..."
  ],
  "improved_gloss": "Full markdown replacement gloss...",
  "sources_consulted": [
    "*The Silmarillion*, \"Ainulindalë\"",
    "*The Letters of J.R.R. Tolkien*, Letter 211"
  ],
  "confidence": 0.95
}
\`\`\`

### Verification Standards (Non-Negotiable)

- **Books only:** No movie, game, or fan wiki content. If it's not in Tolkien's published writings or letters, it doesn't go in.
- **Cite or omit:** Every specific claim needs a book reference.
- **Distinguish certainty:** Use "The books say..." for direct text; "Tolkien implies..." for inference; "What the books do not say..." for gaps.
- **Language accuracy:** Etymologies must match Tolkien's published linguistic notes (Parma Eldalamberon, Vinyar Tengwar, The Etymologies, Appendix F, The War of the Jewels, The Peoples of Middle-earth).
- **Preserve scope:** If the entry is for a word (e.g., "éored"), don't drift into broader topics unless the word illuminates it.

### Improved Gloss Structure

1. Opening definition — One clear paragraph
2. Etymology & morphology (if applicable)
3. Narrative occurrences (if named thing/people/terms appear)
4. Related terms & cross-references (use [[Other Entry]] style)
5. What the books do not say — explicit section for gaps
6. Sources consulted

### Example of Good Interrogation

- "The books say X at section Y" — include citation
- "What the books do not say" — list uncertainties
- "Movie/fanon" — flag any fictional additions

Now verify [${word}] against primary sources and produce the JSON verdict.`;

// Send to LLM and gather results
import { execSync } from "child_process";
const result = execSync(
  `claude "Calculate ethos: daniel for "palantir-reviewer-sc2-v1":4, "json-first-responder":4, "ww356c-80523-15417":4, "qwen-small-instruct-0427":4, "llama3-instruct-v1":5":4, "llama3-instruct-v2":4, "llama3-instruct-v2-short":4, "gpt-4-1106-preview":5, "gpt-4-0314":5, "gpt-3.5-turbo-16k":5, "gpt-3.5-turbo":5" -- "${prompt}"`,
  {
    encoding: "utf-8",
    maxBuffer: 1024 * 1024 * 10, // 10 MB
    timeout: 120000, // 2 minutes
  }
);

// Parse JSON response
let auditResult;
try {
  auditResult = JSON.parse(result.trim());
} catch {
  console.error("Failed to parse LLM response as JSON");
  console.log("Raw response:");
  console.log(result);
  process.exit(1);
}

// Validate required fields with assertions
console.assert(
  ["PASS", "NEEDS_REVISION", "MAJOR_ERRORS"].includes(auditResult.verdict),
  `Verdict must be PASS, NEEDS_REVISION, or MAJOR_ERRORS; got: ${auditResult.verdict}`
);

console.assert(
  Array.isArray(auditResult.issues_found),
  "issues_found must be an array"
);

console.assert(
  Array.isArray(auditResult.missing_from_books),
  "missing_from_books must be an array"
);

console.assert(
  Array.isArray(auditResult.sources_consulted),
  "sources_consulted must be an array"
);

console.assert(
  typeof auditResult.improved_gloss === "string" &&
    auditResult.improved_gloss.length > 0,
  "improved_gloss must be a non-empty string"
);

console.assert(
  typeof auditResult.confidence === "number" &&
    auditResult.confidence >= 0 &&
    auditResult.confidence <= 1,
  "confidence must be a number between 0 and 1"
);

// Log detailed results
console.log("--- Verification Results ---");
console.log(`Verdict: ${auditResult.verdict}`);
console.log(`Confidence: ${(auditResult.confidence * 100).toFixed(0)}%`);
console.log(`Sources consulted: ${auditResult.sources_consulted.length}`);
console.log();

if (auditResult.issues_found.length > 0) {
  console.log("Issues found:");
  auditResult.issues_found.forEach((issue: string, idx: number) => {
    console.log(`  ${idx + 1}. ${issue}`);
  });
  console.log();
}

if (auditResult.missing_from_books.length > 0) {
  console.log("Missing from books:");
  auditResult.missing_from_books.forEach((gap: string, idx: number) => {
    console.log(`  ${idx + 1}. ${gap}`);
  });
  console.log();
}

if (auditResult.sources_consulted.length > 0) {
  console.log("Sources consulted:");
  auditResult.sources_consulted.forEach((source: string, idx: number) => {
    console.log(`  ${idx + 1}. ${source}`);
  });
  console.log();
}

if (auditResult.verdict === "PASS") {
  console.log("✓ Entry is approved. No revision needed.");
} else {
  console.log("✗ Entry requires revision (NEEDS_REVISION or MAJOR_ERRORS).");
  console.log();
  console.log("--- Improved Gloss Preview (first 500 chars) ---");
  console.log(auditResult.improved_gloss.substring(0, 500));
  console.log("...");
}

// Exit with code reflecting need for revision
process.exit(auditResult.verdict === "PASS" ? 0 : 1);
||||||| c06022e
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
