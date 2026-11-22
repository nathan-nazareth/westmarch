// Script to pick a random dictionary entry from the combined BASE + PACK dictionaries
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function parseDictionary(filePath: string): [string, string, string, string][] {
  const content = readFileSync(filePath, "utf-8");
  
  // Find the BASE_DICTIONARY array
  const match = content.match(/const BASE_DICTIONARY: \[string, string, string, string\]\[\] = (\[[\s\S]*?\]);/);
  if (!match) {
    throw new Error("Could not find BASE_DICTIONARY in file");
  }
  
  // Parse the array - we need to handle the tuples
  const arrayStr = match[1];
  
  // Simple approach: evaluate in a controlled context
  // We'll extract each tuple entry
  const entries: [string, string, string, string][] = [];
  
  // Match tuples: ["word", "gloss", "origin", "books"]
  // This regex handles nested brackets and escapes
  let depth = 0;
  let start = -1;
  let inString = false;
  let stringChar = '';
  
  for (let i = 0; i < arrayStr.length; i++) {
    const char = arrayStr[i];
    
    if (!inString && (char === '"' || char === "'" || char === '`')) {
      inString = true;
      stringChar = char;
    } else if (inString && char === stringChar && arrayStr[i-1] !== '\\') {
      inString = false;
    } else if (!inString) {
      if (char === '[') {
        if (depth === 1) start = i;
        depth++;
      } else if (char === ']') {
        depth--;
        if (depth === 1 && start !== -1) {
          const tupleStr = arrayStr.slice(start, i + 1);
          try {
            const parsed = JSON.parse(tupleStr.replace(/'/g, '"').replace(/`/g, '"'));
            if (Array.isArray(parsed) && parsed.length === 4) {
              entries.push(parsed as [string, string, string, string]);
            }
          } catch {
            // Try alternative parsing
            const parts = tupleStr.slice(1, -1).split(',').map(s => s.trim());
            if (parts.length >= 4) {
              // Reconstruct gloss which may have commas
              const word = parts[0].replace(/^["'`]|["'`]$/g, '');
              const gloss = parts.slice(1, -2).join(',').replace(/^["'`]|["'`]$/g, '');
              const origin = parts[parts.length - 2].replace(/^["'`]|["'`]$/g, '');
              const books = parts[parts.length - 1].replace(/^["'`]|["'`]$/g, '');
              entries.push([word, gloss, origin, books]);
            }
          }
          start = -1;
        }
      }
    }
  }
  
  return entries;
}

async function main() {
  // Read BASE_DICTIONARY
  const basePath = resolve(__dirname, "../src/content/guide/dictionary.ts");
  const baseEntries = parseDictionary(basePath);
  console.log(`BASE_DICTIONARY: ${baseEntries.length} entries`);
  
  // Read PACK_DICTIONARY - need to import from the packs index
  // For now, let's just use base entries
  const allEntries = baseEntries;
  
  if (allEntries.length === 0) {
    console.error("No entries found!");
    process.exit(1);
  }
  
  // Pick random entry
  const randomIndex = Math.floor(Math.random() * allEntries.length);
  const entry = allEntries[randomIndex];
  
  console.log("\n=== RANDOM DICTIONARY ENTRY ===");
  console.log(`Word: ${entry[0]}`);
  console.log(`Origin: ${entry[2]}`);
  console.log(`Books: ${entry[3]}`);
  console.log(`\nGloss:\n${entry[1]}`);
  
  // Also output as JSON for the next step
  console.log("\n=== JSON OUTPUT ===");
  console.log(JSON.stringify({
    word: entry[0],
    gloss: entry[1],
    origin: entry[2],
    books: entry[3]
  }, null, 2));
}

main().catch(console.error);