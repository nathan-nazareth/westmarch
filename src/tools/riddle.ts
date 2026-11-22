// ─── Riddle generator ────────────────────────────────────────────────────────
// Reads data/riddles.md, generates a new riddle matching exact Tolkien style,
// appends it. Run manually or via scheduled task.
//
// Prerequisites:
//   1. Set OPENAI_API_KEY environment variable (or other provider, see notes below)
//   2. Optionally set RIDDLE_MODEL (defaults to gpt-4o-mini, or o3 for o3-mini-high)
//
// Run: bun run riddle
import { readFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

const RIDDLES_PATH = join(import.meta.dir, "..", "..", "data", "riddles.md");
// MiniMax proxy returns thinking blocks instead of text; fall back to chat completions
const ANTHROPIC_BASE_URL = process.env.ANTHROPIC_BASE_URL;
const USE_OPENAI_FALLBACK = ANTHROPIC_BASE_URL && !ANTHROPIC_BASE_URL.includes("api.anthropic.com");
||||||| 883dc17
const USE_OPENAI_FALLBACK = process.env.ANTHROPIC_BASE_URL && !process.env.ANTHROPIC_BASE_URL.includes("api.anthropic.com");
const ANTHROPIC_BASE_URL = process.env.ANTHROPIC_BASE_URL || "";
const USE_OPENAI_FALLBACK = ANTHROPIC_BASE_URL !== "" && !ANTHROPIC_BASE_URL.includes("api.anthropic.com");
||||||| 1ff175f
const USE_OPENAI_FALLBACK = process.env.ANTHROPIC_BASE_URL && !process.env.ANTHROPIC_BASE_URL.includes("api.anthropic.com");
const ANTHROPIC_BASE_URL = process.env.ANTHROPIC_BASE_URL;
const USE_OPENAI_FALLBACK = ANTHROPIC_BASE_URL && !ANTHROPIC_BASE_URL.includes("api.anthropic.com");
const API_KEY = process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
const PROVIDER: "openai" | "anthropic" | "google" | null = API_KEY
  ? (USE_OPENAI_FALLBACK ? "openai" : process.env.ANTHROPIC_API_KEY ? "anthropic" : process.env.GEMINI_API_KEY ? "google" : "openai")
  : null;
const MODEL = process.env.RIDDLE_MODEL || (PROVIDER === "anthropic" ? "claude-sonnet-4-20250514" : (PROVIDER === "openai" ? "MiniMax-M3.1-Flash" : "gpt-4o-mini"));
const OPENAI_BASE = process.env.OPENAI_BASE_URL || (USE_OPENAI_FALLBACK ? (ANTHROPIC_BASE_URL?.replace(/\/anthropic$/, "") ?? "https://api.openai.com") : "https://api.openai.com");
const ANTHROPIC_BASE = ANTHROPIC_BASE_URL || "https://api.anthropic.com";
||||||| 883dc17
const OPENAI_BASE = process.env.OPENAI_BASE_URL || (USE_OPENAI_FALLBACK ? process.env.ANTHROPIC_BASE_URL.replace(/\/anthropic$/, "") : "https://api.openai.com");
const ANTHROPIC_BASE = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
const OPENAI_BASE = process.env.OPENAI_BASE_URL || (USE_OPENAI_FALLBACK ? ANTHROPIC_BASE_URL.replace(/\/anthropic$/, "") : "https://api.openai.com");
const ANTHROPIC_BASE = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
||||||| 1ff175f
const OPENAI_BASE = process.env.OPENAI_BASE_URL || (USE_OPENAI_FALLBACK ? process.env.ANTHROPIC_BASE_URL.replace(/\/anthropic$/, "") : "https://api.openai.com");
const ANTHROPIC_BASE = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
const OPENAI_BASE = process.env.OPENAI_BASE_URL || (USE_OPENAI_FALLBACK ? (ANTHROPIC_BASE_URL?.replace(/\/anthropic$/, "") ?? "https://api.openai.com") : "https://api.openai.com");
const ANTHROPIC_BASE = ANTHROPIC_BASE_URL || "https://api.anthropic.com";

// ─── Core logic ────────────────────────────────────────────────────────────
interface Riddle {
  lines: string[];
  answer: string;
}

function readRiddles(): string {
  return readFileSync(RIDDLES_PATH, "utf-8");
}

function countRiddles(content: string): number {
  const matches = content.match(/^### Riddle \d+/gm);
  return matches ? matches.length : 0;
}

function getLastRiddles(content: string, count: number): string[] {
  const riddles: string[] = [];
  let currentRiddle = "";
  let inRiddle = false;

  for (const line of content.split("\n")) {
    if (line.match(/^### Riddle \d+/)) {
      if (inRiddle && currentRiddle.trim()) riddles.push(currentRiddle.trim());
      currentRiddle = line + "\n";
      inRiddle = true;
    } else if (inRiddle) {
      currentRiddle += line + "\n";
    }
  }
  if (inRiddle && currentRiddle.trim()) riddles.push(currentRiddle.trim());

  return riddles.slice(-count);
}

async function generateRiddle(prompt: string): Promise<Riddle> {
  if (!API_KEY) {
    throw new Error(
      "No API key found. Set OPENAI_API_KEY, ANTHROPIC_API_KEY, or GEMINI_API_KEY.\n" +
      "For OpenAI: export OPENAI_API_KEY=sk-...\n" +
      "For Anthropic: export ANTHROPIC_API_KEY=sk-ant-...\n" +
      "For Google: export GEMINI_API_KEY=AIza-...\n"
    );
  }

  const systemPrompt = `You are a Tolkien scholar crafting riddles in the style of The Red Book.

Write a riddle for a person, place, creature, or thing from Tolkien's works (The Hobbit, The Lord of the Rings, The Silmarillion, and Tolkien's letters - not movies).

Format exactly:
### Riddle N
[4-8 lines of verse, AABB couplets or ABCB ballad meter]
(blank line)
*[Exact Canonical Name]*

Rules:
- First-person ("I was") or third-person for places
- Archaic voice ("hath", "ere", "'twas", "whose", "o'er")
- Each line = specific book fact (origin, deed, trait, twist, closure)
- No movie inventions, no meta references, no anachronisms, no forced rhymes
- Answer: exact canonical name (e.g., *Glorfindel*, not *Glorfindel of Gondolin*)
- Use italics markdown for the answer name
- No extra text after the answer

Style examples from existing riddles:
- "Pale feet that never felt the sun, / Soft steps in halls where dwarves once spun."
- "I walked out of the dream-gardens with my nightingales in song..."
- "Not born was I, but heaped — of slag and of broken stone, / Three towers over an iron gate, where a maimed prince hung alone."

Subject must be from books only.

OUTPUT ONLY THE MARKDOWN RIDDLE. NO PREAMBLE, NO COMMENTARY, NO EXPLANATIONS, NO THINKING TAGS.`;

  let response: string;

  if (PROVIDER === "anthropic") {
    response = await callAnthropic(prompt, systemPrompt);
  } else if (PROVIDER === "google") {
    response = await callGoogle(prompt, systemPrompt);
  } else {
    response = await callOpenAI(prompt, systemPrompt);
  }

  const match = prompt.match(/NEXT RIDDLE: (\d+)/);
  const expectedNum = match ? parseInt(match[1], 10) : 0;
  return parseRiddle(response, expectedNum);
}

async function callOpenAI(prompt: string, systemPrompt: string): Promise<string> {
  const res = await fetch(`${OPENAI_BASE}/v1/chat/completions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
      reasoning_effort: "minimal",
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

async function callAnthropic(prompt: string, systemPrompt: string): Promise<string> {
  const res = await fetch(`${ANTHROPIC_BASE}/v1/messages`, {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL.replace("gpt", "claude"),
      max_tokens: 500,
      temperature: 0.7,
      system: systemPrompt,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Anthropic API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  return (data.content ?? []).map((b:any) => b.text ?? "").join("");
}

async function callGoogle(prompt: string, systemPrompt: string): Promise<string> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Google API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

function parseRiddle(response: string, expectedNum: number): Riddle {
  // Strip thinking blocks and their tags
  let cleaned = response.replace(/<thinking>["]?/g, "").replace(/<\/thinking>["]?/g, "");
  cleaned = cleaned.replace(/<thinking[\s\S]*?<\/thinking>/g, "");
  cleaned = cleaned.replace(/<antThinking[\s\S]*?<\/antThinking>/g, "");
  // Drop everything before the first ### Riddle header if present
  const headerIdx = cleaned.search(/^### Riddle \d+/m);
  if (headerIdx > 0) cleaned = cleaned.slice(headerIdx);
  // Extract the riddle content
  const lines = cleaned.trim().split("\n");

  // Find the answer line (must be the last line with *name*)
  let answerLine = -1;
  let verseLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("*") && line.endsWith("*") && line.length > 2) {
      answerLine = i;
      // Get all lines before the answer (skip blank lines and header)
      verseLines = lines.slice(0, i).filter(l => l.trim() && !l.startsWith("###"));
      break;
    }
  }

  if (answerLine === -1) {
    throw new Error("Could not find answer line (must be *Name* format)");
  }

  const answer = lines[answerLine].slice(1, -1).trim();

  if (verseLines.length < 4 || verseLines.length > 8) {
    throw new Error(`Riddle must have 4-8 verse lines, got ${verseLines.length}`);
  }

  return { lines: verseLines, answer };
}

async function runOnce() {
  const content = readRiddles();
  const count = countRiddles(content);
  const nextNum = count + 1;
  const lastFive = getLastRiddles(content, 5);

  const prompt = `CURRENT COUNT: ${count}
NEXT RIDDLE: ${nextNum}

LAST 5 RIDDLES FOR STYLE REFERENCE:
${lastFive.join("\n\n---\n\n")}

---

Generate the next riddle following the exact style and format shown above.
The riddle should be about a character, place, creature, or thing from Tolkien's works.
Be specific, use archaic language, and ensure the answer is the exact canonical name.`;

  // Build the output
  function buildOutput(r: Riddle): string {
    return [
      `### Riddle ${nextNum}`,
      ...r.lines.map(l => l.trim()),
      "",
      `*${r.answer}*`,
    ].join("\n");
  }

  // Validate
  function validateRiddle(r: Riddle): string | null {
    if (!r.answer) return "Generated riddle has no answer";
    if (r.lines.length < 4 || r.lines.length > 8) return `Riddle must have 4-8 verse lines, got ${r.lines.length}`;
    return null;
  }

  // Retry loop: LLM output is nondeterministic; keep trying until valid
  const MAX_ATTEMPTS = 5;
  let lastErr = "";
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    console.log(`Generating riddle #${nextNum} (attempt ${attempt}/${MAX_ATTEMPTS})...`);
    try {
      const newRiddle = await generateRiddle(prompt);
      const err = validateRiddle(newRiddle);
      if (err) {
        lastErr = err;
        console.error(`  attempt ${attempt} invalid: ${err}`);
        continue;
      }
      const output = buildOutput(newRiddle);

      // Append to file
      appendFileSync(RIDDLES_PATH, "\n\n" + output + "\n");

      console.log(`✓ Added Riddle ${nextNum}: *${newRiddle.answer}*`);

      // Verify count increased
      const newContent = readRiddles();
      const newCount = countRiddles(newContent);
      if (newCount !== nextNum) {
        throw new Error(`Count check failed: expected ${nextNum}, got ${newCount}`);
      }
      return;
    } catch (e: any) {
      lastErr = e.message || String(e);
      console.error(`  attempt ${attempt} failed: ${lastErr}`);
    }
  }

  throw new Error(`Failed to generate a valid riddle after ${MAX_ATTEMPTS} attempts. Last error: ${lastErr}`);
}

runOnce().catch(e => {
  console.error("Error:", e.message);
  process.exit(1);
});
||||||| f1929f6
// ─── Riddle generator ────────────────────────────────────────────────────────
// Reads data/riddles.md, generates a new riddle matching exact Tolkien style,
// appends it. Run manually or via scheduled task.
//
// Prerequisites:
//   1. Set OPENAI_API_KEY environment variable (or other provider, see notes below)
//   2. Optionally set RIDDLE_MODEL (defaults to gpt-4o-mini, or o3 for o3-mini-high)
//
// Run: bun run riddle
import { readFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

const RIDDLES_PATH = join(import.meta.dir, "..", "..", "data", "riddles.md");
// MiniMax proxy returns thinking blocks instead of text; fall back to chat completions
const USE_OPENAI_FALLBACK = process.env.ANTHROPIC_BASE_URL && !process.env.ANTHROPIC_BASE_URL.includes("api.anthropic.com");
const API_KEY = process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
const PROVIDER: "openai" | "anthropic" | "google" | null = API_KEY
  ? (USE_OPENAI_FALLBACK ? "openai" : process.env.ANTHROPIC_API_KEY ? "anthropic" : process.env.GEMINI_API_KEY ? "google" : "openai")
  : null;
const MODEL = process.env.RIDDLE_MODEL || (PROVIDER === "anthropic" ? "claude-sonnet-4-20250514" : (PROVIDER === "openai" ? "MiniMax-M3.1-Flash" : "gpt-4o-mini"));
const OPENAI_BASE = process.env.OPENAI_BASE_URL || (USE_OPENAI_FALLBACK ? process.env.ANTHROPIC_BASE_URL.replace(/\/anthropic$/, "") : "https://api.openai.com");
const ANTHROPIC_BASE = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";

// ─── Core logic ────────────────────────────────────────────────────────────
interface Riddle {
  lines: string[];
  answer: string;
}

function readRiddles(): string {
  return readFileSync(RIDDLES_PATH, "utf-8");
}

function countRiddles(content: string): number {
  const matches = content.match(/^### Riddle \d+/gm);
  return matches ? matches.length : 0;
}

function getLastRiddles(content: string, count: number): string[] {
  const riddles: string[] = [];
  let currentRiddle = "";
  let inRiddle = false;

  for (const line of content.split("\n")) {
    if (line.match(/^### Riddle \d+/)) {
      if (inRiddle && currentRiddle.trim()) riddles.push(currentRiddle.trim());
      currentRiddle = line + "\n";
      inRiddle = true;
    } else if (inRiddle) {
      currentRiddle += line + "\n";
    }
  }
  if (inRiddle && currentRiddle.trim()) riddles.push(currentRiddle.trim());

  return riddles.slice(-count);
}

async function generateRiddle(prompt: string): Promise<Riddle> {
  if (!API_KEY) {
    throw new Error(
      "No API key found. Set OPENAI_API_KEY, ANTHROPIC_API_KEY, or GEMINI_API_KEY.\n" +
      "For OpenAI: export OPENAI_API_KEY=sk-...\n" +
      "For Anthropic: export ANTHROPIC_API_KEY=sk-ant-...\n" +
      "For Google: export GEMINI_API_KEY=AIza-...\n"
    );
  }

  const systemPrompt = `You are a Tolkien scholar crafting riddles in the style of The Red Book.

Write a riddle for a person, place, creature, or thing from Tolkien's works (The Hobbit, The Lord of the Rings, The Silmarillion, and Tolkien's letters - not movies).

Format exactly:
### Riddle N
[4-8 lines of verse, AABB couplets or ABCB ballad meter]
(blank line)
*[Exact Canonical Name]*

Rules:
- First-person ("I was") or third-person for places
- Archaic voice ("hath", "ere", "'twas", "whose", "o'er")
- Each line = specific book fact (origin, deed, trait, twist, closure)
- No movie inventions, no meta references, no anachronisms, no forced rhymes
- Answer: exact canonical name (e.g., *Glorfindel*, not *Glorfindel of Gondolin*)
- Use italics markdown for the answer name
- No extra text after the answer

Style examples from existing riddles:
- "Pale feet that never felt the sun, / Soft steps in halls where dwarves once spun."
- "I walked out of the dream-gardens with my nightingales in song..."
- "Not born was I, but heaped — of slag and of broken stone, / Three towers over an iron gate, where a maimed prince hung alone."

Subject must be from books only.

OUTPUT ONLY THE MARKDOWN RIDDLE. NO PREAMBLE, NO COMMENTARY, NO EXPLANATIONS, NO THINKING TAGS.`;

  let response: string;

  if (PROVIDER === "anthropic") {
    response = await callAnthropic(prompt, systemPrompt);
  } else if (PROVIDER === "google") {
    response = await callGoogle(prompt, systemPrompt);
  } else {
    response = await callOpenAI(prompt, systemPrompt);
  }

  const match = prompt.match(/NEXT RIDDLE: (\d+)/);
  const expectedNum = match ? parseInt(match[1], 10) : 0;
  return parseRiddle(response, expectedNum);
}

async function callOpenAI(prompt: string, systemPrompt: string): Promise<string> {
  const res = await fetch(`${OPENAI_BASE}/v1/chat/completions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
      reasoning_effort: "minimal",
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("[riddle] openai error status", res.status, err.slice(0, 400));
    throw new Error(`OpenAI API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  console.error("[riddle] openai choices", JSON.stringify(data.choices).slice(0, 600));
  const text = data.choices?.[0]?.message?.content ?? "";
  console.error("[riddle] openai text len", text.length, text.slice(0, 400));
  return text;
}

async function callAnthropic(prompt: string, systemPrompt: string): Promise<string> {
  const res = await fetch(`${ANTHROPIC_BASE}/v1/messages`, {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL.replace("gpt", "claude"),
      max_tokens: 500,
      temperature: 0.7,
      system: systemPrompt,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Anthropic API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  return (data.content ?? []).map((b:any) => b.text ?? "").join("");
}

async function callGoogle(prompt: string, systemPrompt: string): Promise<string> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Google API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

function parseRiddle(response: string, expectedNum: number): Riddle {
  // Strip thinking blocks and their tags
  let cleaned = response.replace(/<thinking>["]?/g, "").replace(/<\/thinking>["]?/g, "");
  cleaned = cleaned.replace(/<thinking[\s\S]*?<\/thinking>/g, "");
  cleaned = cleaned.replace(/<antThinking[\s\S]*?<\/antThinking>/g, "");
  // Drop everything before the first ### Riddle header if present
  const headerIdx = cleaned.search(/^### Riddle \d+/m);
  if (headerIdx > 0) cleaned = cleaned.slice(headerIdx);
  // Extract the riddle content
  const lines = cleaned.trim().split("\n");

  // Find the answer line (must be the last line with *name*)
  let answerLine = -1;
  let verseLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("*") && line.endsWith("*") && line.length > 2) {
      answerLine = i;
      // Get all lines before the answer (skip blank lines and header)
      verseLines = lines.slice(0, i).filter(l => l.trim() && !l.startsWith("###"));
      break;
    }
  }

  if (answerLine === -1) {
    throw new Error("Could not find answer line (must be *Name* format)");
  }

  const answer = lines[answerLine].slice(1, -1).trim();

  if (verseLines.length < 4 || verseLines.length > 8) {
    throw new Error(`Riddle must have 4-8 verse lines, got ${verseLines.length}`);
  }

  return { lines: verseLines, answer };
}

async function runOnce() {
  const content = readRiddles();
  const count = countRiddles(content);
  const nextNum = count + 1;
  const lastFive = getLastRiddles(content, 5);

  const prompt = `CURRENT COUNT: ${count}
NEXT RIDDLE: ${nextNum}

LAST 5 RIDDLES FOR STYLE REFERENCE:
${lastFive.join("\n\n---\n\n")}

---

Generate the next riddle following the exact style and format shown above.
The riddle should be about a character, place, creature, or thing from Tolkien's works.
Be specific, use archaic language, and ensure the answer is the exact canonical name.`;

  console.log(`Generating riddle #${nextNum}...`);

  const newRiddle = await generateRiddle(prompt);

  // Validate
  if (!newRiddle.answer) {
    throw new Error("Generated riddle has no answer");
  }

  // Build the output
  const output = [
    `### Riddle ${nextNum}`,
    ...newRiddle.lines.map(l => l.trim()),
    "",
    `*${newRiddle.answer}*`,
  ].join("\n");

  // Append to file
  appendFileSync(RIDDLES_PATH, "\n\n" + output + "\n");

  console.log(`✓ Added Riddle ${nextNum}: *${newRiddle.answer}*`);

  // Verify count increased
  const newContent = readRiddles();
  const newCount = countRiddles(newContent);
  if (newCount !== nextNum) {
    throw new Error(`Count check failed: expected ${nextNum}, got ${newCount}`);
  }
}

runOnce().catch(e => {
  console.error("Error:", e.message);
  process.exit(1);
});
