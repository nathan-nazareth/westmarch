// scripts/generate-riddle.ts
// Runs a single iteration of the riddle‑generation loop.
// Intended to be scheduled (e.g. via cron) every 15 minutes.

import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// ---------- Configuration ----------
const RIDDLE_FILE = resolve("data/riddles.md");
// OpenAI endpoint – requires OPENAI_API_KEY in the environment.
const OPENAI_ENDPOINT = "https://api.openai.com/v1/chat/completions";
const MODEL = "gpt-4o"; // change as needed

// ---------- Helper utilities ----------
function countRiddles(content: string): number {
  const matches = content.match(/^### Riddle \d+/gm);
  return matches ? matches.length : 0;
}

function extractLastFive(content: string, count: number): string {
  // Split on the header, keep the delimiter attached.
  const parts = content.split(/(?=^### Riddle \d+)/m);
  // The first element may be empty if the file starts with a header.
  const riddles = parts.filter(p => p.trim().length > 0);
  const last = riddles.slice(-5).join("\n\n");
  return last.trim();
}

function buildPrompt(nextNum: number, lastFive: string): string {
  return `You are to write a Tolkien‑style riddle.

Current count: ${nextNum - 1}\nNext number: ${nextNum}\n\nLast 5 riddles (for style reference):\n\n${lastFive}\n\nWrite ONLY the new riddle in the exact markdown format:
### Riddle ${nextNum}\n\n<4‑8 rhymed lines, archaic voice>\n\n*<Canonical name>*\n\nDo not include any extra text, JSON or explanations.`;
}

async function callLLM(prompt: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable not set");
  }
  const response = await fetch(OPENAI_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 500,
    }),
  });
  if (!response.ok) {
    const txt = await response.text();
    throw new Error(`OpenAI request failed: ${response.status} ${txt}`);
  }
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("No content returned from LLM");
  }
  return content.trim();
}

function validateRiddle(riddle: string, expectedNum: number): void {
  const headerRegex = new RegExp(`^### Riddle ${expectedNum}$`, "m");
  if (!headerRegex.test(riddle)) {
    throw new Error(`Header missing or incorrect. Expected '### Riddle ${expectedNum}'`);
  }
  const answerRegex = /\*[^*]+\*/;
  if (!answerRegex.test(riddle)) {
    throw new Error("Answer line missing or not wrapped in asterisks");
  }
  const lines = riddle.split(/\n/).filter(l => l.trim().length > 0);
  // Count verse lines (exclude header and answer line)
  const verseLines = lines.filter(l => !l.startsWith("### Riddle") && !l.startsWith("*") );
  if (verseLines.length < 4 || verseLines.length > 8) {
    throw new Error(`Riddle must have 4–8 verse lines; found ${verseLines.length}`);
  }
}

async function runOnce(): Promise<void> {
  const raw = await readFile(RIDDLE_FILE, "utf-8");
  const count = countRiddles(raw);
  const nextNum = count + 1;
  const lastFive = extractLastFive(raw, count);
  const prompt = buildPrompt(nextNum, lastFive);
  const newRiddle = await callLLM(prompt);
  validateRiddle(newRiddle, nextNum);
  // Append with a blank line before the new riddle if the file does not end with a newline.
  const separator = raw.endsWith("\n") ? "\n" : "\n\n";
  const updated = raw.trimEnd() + separator + "\n" + newRiddle + "\n";
  await writeFile(RIDDLE_FILE, updated, "utf-8");
  console.log(`Appended Riddle ${nextNum}`);
}

// Execute when run directly.
if (import.meta.main) {
  runOnce().catch(err => {
    console.error("Error generating riddle:", err);
    process.exit(1);
  });
}
||||||| f1929f6
#!/usr/bin/env bun
/**
 * Riddle Generator - Appends a new riddle to data/riddles.md
 * 
 * Run with: bun run scripts/generate-riddle.ts
 * 
 * Requires PI_PROVIDER and PI_MODEL env vars to be set for LLM generation.
 * The FreeLLM API proxy should be running on http://localhost:3001/v1
 */

import { readFile, writeFile } from "bun";
import { execSync } from "bun";

const RIDDLES_FILE = "data/riddles.md";
const RIDDLE_SAMPLES_FILE = "data/riddle-samples.json";

// Riddles with subjects that have been used
const USED_SUBJECTS = [
  "amon hen", "amras", "amroth", "anárion", "ancalagon", "andróg", "angband", "angbor",
  "aredhel", "ar-pharazôn", "arwen", "azaghâl", "balin", "barahir", "barliman butterbur",
  "beleg", "beorn", "bëor the old", "beregond", "beren", "bert", "berúthiel", "bifur",
  "bill the pony", "boromir", "brand", "brandir", "castamir", "cave-troll of moria",
  "celebrimbor", "cirith ungol", "curufin", "dale", "déagol", "déorwine", "dol guldur",
  "doriath", "dorthonion", "dunharrow", "durin's bane", "durin the deathless", "dwalin",
  "eärnur", "ecthelion", "elendil", "elros", "eöl", "éomer", "estë", "faramir",
  "fatty bolger", "fëanor", "finarfin", "fingolfin", "finrod felagund", "formenos",
  "galadriel", "gamling", "gandalf", "gerontius took", "gildor inglorion", "gil-galad",
  "gimli", "girion", "glaurung", "glorfindel", "goldberry", "golfimbul", "gothmog",
  "great goblin", "great huorn", "gwaihir", "gwindor", "halbarad", "haldir", "haleth",
  "harry goatleaf", "helcaraxë", "helm hammerhand", "hobbiton", "huan", "húrin", "idril",
  "ilmarë", "isengard", "isildur", "kíli", "leaflock", "legolas", "lothlórien", "lúthien",
  "mablung", "mablung of ithilien", "mandos", "marach", "melian", "mîm", "mirkwood",
  "morgoth", "morwen", "mount doom (orodruin)", "náin", "nargothrond", "nazgûl", "nessa",
  "nori", "óin", "old man willow", "olwë", "orodreth", "oromë", "oropher", "ossë",
  "pallando", "quickbeam", "rivendell (imladris)", "rohan", "rosie cotton", "saeros",
  "salmar", "samwise gamgee", "saruman", "sauron", "shadowfax", "skinbark", "smaug",
  "telchar", "thangorodrim", "the argonath", "the black gate (morannon)",
  "the blue mountains", "the grey mountains", "théoden", "théodred",
  "the old forest", "the west-gate of moria", "thingol", "thorin oakenshield", "thrór",
  "tilion", "tol-in-gaurhoth", "tom bombadil", "tulkas", "tuor", "uglúk", "uldor the accursed",
  "ulmo", "vairë", "valinor", "voronwë", "weathertop", "witch-king of angmar", "wulf", "yavanna"
];

// Available subjects from roster (excluding those already used)
const ALL_SUBJECTS = [
  // More subjects to add - this would be populated from the roster
];

interface Riddle {
  subject: string;
  lines: string[];
  answer: string;
}

async function getRiddleFromLLM(prompt: string): Promise<string> {
  // This function would call the LLM via pi or directly
  // For now, we'll generate a placeholder
  console.error("LLM generation not configured. Set PI_PROVIDER and PI_MODEL env vars.");
  return "";
}

async function runOnce() {
  // Read current riddles
  const content = await readFile(RIDDLES_FILE, "utf-8");
  const count = (content.match(/^### Riddle \d+/gm) || []).length;
  const nextNum = count + 1;
  
  console.log(`Current riddle count: ${count}`);
  console.log(`Next riddle number: ${nextNum}`);
  
  // Get last 5 riddles for style reference
  const sections = content.split(/^### Riddle \d+/m);
  const lastFive = sections.slice(-5).map(r => "### Riddle" + r.trim()).join("\n\n");
  
  // Build prompt
  const prompt = `You are a Tolkien scholar generating a single riddle in the style of J.R.R. Tolkien's works.

CURRENT COUNT: ${count}
NEXT: ${nextNum}

LAST 5 RIDDLES (for style reference):
${lastFive}

Generate ONE new riddle about a character/place/thing from The Hobbit, The Lord of the Rings, or The Silmarillion.

Rules:
- 4-8 rhymed lines (AABB couplets or ABCB ballad)
- Archaic voice ("hath", "ere", "'twas")
- First-person ("I was...") or third-person for places
- Each line = specific book fact (origin, deed, trait, twist, closure)
- No movie inventions, meta refs, anachronisms, forced rhyme
- Answer: exact canonical name (e.g., *Glorfindel*, not *Glorfindel of Gondolin*)
- Use archaic diction and poetic style

Output ONLY the markdown, no JSON:
---
### Riddle ${nextNum}

[4-8 lines of verse]

*[Answer]*
---`;

  const newRiddle = await getRiddleFromLLM(prompt);
  
  if (!newRiddle) {
    console.error("Failed to generate riddle");
    process.exit(1);
  }
  
  // Validate
  if (!newRiddle.includes(`### Riddle ${nextNum}`)) {
    console.error("Generated riddle missing correct header");
    process.exit(1);
  }
  
  if (!/\*[^*]+\*/.test(newRiddle)) {
    console.error("Generated riddle missing answer line");
    process.exit(1);
  }
  
  // Append
  const newContent = content.trimEnd() + "\n\n" + newRiddle.trim() + "\n";
  await writeFile(RIDDLES_FILE, newContent);
  
  console.log(`Successfully appended Riddle ${nextNum}`);
}

runOnce().catch(e => {
  console.error(e);
  process.exit(1);
});
