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
