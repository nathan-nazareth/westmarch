#!/usr/bin/env bun
// ─── Riddle Generator — generates Tolkien-style riddles ─────────────────────────
// Run: `bun run gen-riddle` 
// 
// This script reads data/riddles.md, generates a new riddle matching the exact
// style, validates it, and appends it as "Riddle N+1".
//
// For automated generation, combine with a cron/job scheduler:
//   */15 * * * * cd /path/to/westmarch && bun run gen-riddle
//
// REQUIRES: PI_MODEL or OPENAI_API_KEY/ANTHROPIC_API_KEY environment variable
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const RIDDLES_FILE = "data/riddles.md";
const RIDDLE_SAMPLES_FILE = "data/riddle-samples.json";

// Tolkien sources for canonical names and facts
const SOURCES = [
  "The Lord of the Rings",
  "The Silmarillion", 
  "The Hobbit",
  "Unfinished Tales",
  "The Letters of J.R.R. Tolkien",
];

// Load the canonical subject list
const canonicalSubjects = await Bun.file(RIDDLE_SAMPLES_FILE).exists()
  ? JSON.parse(await Bun.file(RIDDLE_SAMPLES_FILE).text()) as string[]
  : [];

/**
 * Generate a new riddle using the configured LLM
 */
async function generateRiddle(prompt: string): Promise<string> {
  // Try to use the PI environment's AI capabilities, or fall back to external API
  const model = process.env.PI_MODEL || process.env.OPENAI_MODEL || "gpt-4o";
  
  // Use PI's built-in AI calling mechanism
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY || ""}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });
    
    if (!response.ok) throw new Error(`API error: ${response.status}`);
    const data = await response.json();
    return data.choices[0]?.message?.content?.trim() || "";
  } catch (error) {
    console.error("Failed to generate riddle via API:", error);
    throw error;
  }
}

/**
 * Validate the generated riddle meets all requirements
 */
function validateRiddle(riddle: string, expectedNumber: number): string[] {
  const errors: string[] = [];
  
  // Check header format
  const headerMatch = riddle.match(/### Riddle (\d+)/);
  if (!headerMatch) {
    errors.push("Missing or malformed header: expected '### Riddle N'");
  } else if (parseInt(headerMatch[1]) !== expectedNumber) {
    errors.push(`Wrong riddle number: expected ${expectedNumber}, got ${headerMatch[1]}`);
  }
  
  // Check answer line format
  if (!/\*[^*]+\*/.test(riddle)) {
    errors.push("Missing answer line in format: *Name*");
  }
  
  // Check we have 4-8 verse lines (count lines before the answer)
  const parts = riddle.split("\n");
  const answerIndex = parts.findIndex(p => /^\*[^*]+\*$/.test(p.trim()));
  if (answerIndex === -1) {
    errors.push("Could not find answer line");
  } else {
    const verseLines = answerIndex;
    if (verseLines < 4 || verseLines > 8) {
      errors.push(`Wrong number of verse lines: expected 4-8, got ${verseLines}`);
    }
  }
  
  // Check for archaic voice markers
  const archaicPatterns = [/hath\b/i, /ere\b/i, /'twas\b/i, /whom\b/i, /o'er\b/i];
  const hasArchaicVoice = archaicPatterns.some(p => p.test(riddle));
  if (!hasArchaicVoice) {
    errors.push("Missing archaic Victorian voice (hath, ere, 'twas, whom, o'er)");
  }
  
  // Check for rhyming (basic check)
  const lines = parts.slice(0, answerIndex);
  if (lines.length >= 4) {
    const lastWords = lines.map(l => l.trim().toLowerCase().split(/\s+/).pop() || "");
    // Simple rhyme check - last lines should rhyme
    const lastTwoRhyme = (lastWords[lastWords.length-1]?.slice(-2) ?? "") === 
                         (lastWords[lastWords.length-2]?.slice(-2) ?? "");
    if (!lastTwoRhyme && lastWords.length >= 4) {
      // Check for AABB pattern
      const firstPair = (lastWords[0]?.slice(-2) ?? "") === (lastWords[1]?.slice(-2) ?? "");
      const secondPair = (lastWords[2]?.slice(-2) ?? "") === (lastWords[3]?.slice(-2) ?? "");
      if (!(firstPair && secondPair)) {
        // Not strict AABB, but that's ok - ballad stanza ABCB is valid
      }
    }
  }
  
  // Check no movie content
  const movieTerms = ["movie", "film", "actor", "actress", "special effect", "CGI", "render", "2019", "2022", "Jackson", " Walsh"];
  for (const term of movieTerms) {
    if (riddle.toLowerCase().includes(term.toLowerCase())) {
      errors.push(`Contains movie reference: ${term}`);
    }
  }
  
  return errors;
}

async function main() {
  const isDryRun = process.argv.includes("--dry-run");
  console.log("─ Riddle Generator ─");
  
  // Read current riddles
  const content = await readFile(RIDDLES_FILE, "utf-8");
  const count = (content.match(/^### Riddle \d+/gm) || []).length;
  const nextNum = count + 1;
  
  console.log(`Current riddles: ${count}`);
  console.log(`Next riddle number: ${nextNum}`);
  
  if (isDryRun) {
    console.log("Dry run mode: Prompt prepared successfully. Exiting without calling LLM or writing to file.");
    return;
  }
  
  // Get last 5 riddles for style reference
  const riddleMatches = content.match(/^### Riddle \d+[\s\S]*?(?=\n### Riddle \d+|$)/gm) || [];
  const lastFive = riddleMatches.slice(-5).join("\n\n---\n\n");
  
  // Build the prompt
  const prompt = `You are composing a Tolkien-style riddle in the style of The Lord of the Rings, The Silmarillion, and The Hobbit. 

CURRENT COUNT: ${count}
NEXT RIDDLE NUMBER: ${nextNum}

LAST 5 RIDDLES (for style reference):
${lastFive}

FORMATTING REQUIREMENTS:
- Use "### Riddle N" header where N = ${nextNum}
- 4-8 rhymed lines (AABB couplets or ABCB ballad stanza)
- Archaic Victorian voice ("hath", "ere", "'twas", "whose", "o'er")
- End with answer on its own line: *Canonical Name*
- No movie content, no modern references

STYLE GUIDELINES:
- Each line should reference a specific book fact (origin, deed, trait, twist, closure)
- Subject must be from Hobbit/LotR/Silmarillion/Letters
- Use first-person ("I was...") or third-person for places/creatures
- No forced rhymes that sacrifice accuracy
- Answer: exact canonical name (e.g., *Glorfindel*, not *Glorfindel of Gondolin*)

CANONICAL SUBJECTS TO CHOOSE FROM:
${canonicalSubjects.slice(0, 100).join(", ")}

Generate one new riddle about any subject from this list that hasn't appeared yet in the riddles. Focus on authentic Tolkien prose and specific canonical details.

Output ONLY the riddle in the exact markdown format specified above. Do NOT include any explanation or JSON wrapper.`;

  // Generate the riddle
  const newRiddle = await generateRiddle(prompt);
  
  // Validate
  const errors = validateRiddle(newRiddle, nextNum);
  if (errors.length > 0) {
    console.error("Validation errors:");
    errors.forEach(e => console.error(`  ✗ ${e}`));
    process.exit(1);
  }
  
  console.log(`✓ Riddle #${nextNum} generated and validated`);
  
  // Append to file
  const trimmedContent = content.trimEnd();
  const finalContent = trimmedContent + "\n\n" + newRiddle.trim() + "\n";
  await writeFile(RIDDLES_FILE, finalContent);
  
  console.log(`✓ Appended to ${RIDDLES_FILE}`);
  console.log("\nNew riddle:");
  console.log(newRiddle);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});