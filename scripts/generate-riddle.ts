#!/usr/bin/env bun
/**
 * Riddle Generator - Appends a new riddle to data/riddles.md
 * 
 * Run with: bun run scripts/generate-riddle.ts
 * 
 * Requires PI_PROVIDER and PI_MODEL env vars to be set for LLM generation.
 * The FreeLLM API proxy should be running on http://localhost:3001/v1
 */

import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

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
  const content = readFileSync(RIDDLES_FILE, "utf-8");
  const count = (content.match(/^### Riddle \d+/gm) || []).length;
  const nextNum = count + 1;
  
  console.log(`Current riddle count: ${count}`);
  console.log(`Next riddle number: ${nextNum}`);
  
  // Get last 5 riddles for style reference
  const sections = content.split(/^### Riddle \d+/m);
  const lastFive = sections.slice(-5).map((r: string) => "### Riddle" + r.trim()).join("\n\n");
  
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
  writeFileSync(RIDDLES_FILE, newContent);
  
  console.log(`Successfully appended Riddle ${nextNum}`);
}

runOnce().catch(e => {
  console.error(e);
  process.exit(1);
});