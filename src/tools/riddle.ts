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
const API_KEY = process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
const PROVIDER: "openai" | "anthropic" | "google" | null = API_KEY
  ? (USE_OPENAI_FALLBACK ? "openai" : process.env.ANTHROPIC_API_KEY ? "anthropic" : process.env.GEMINI_API_KEY ? "google" : "openai")
  : null;
const MODEL = process.env.RIDDLE_MODEL || (PROVIDER === "anthropic" ? "claude-sonnet-4-20250514" : (PROVIDER === "openai" ? "MiniMax-M3.1-Flash" : "gpt-4o-mini"));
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

function parseRiddles(text: string): Riddle[] {
  return text
    .split("\n\n")
    .filter((block) => block.trim())
    .map((block) => {
      const lines = block.trim().split("\n");
      return { lines: lines.slice(0, -1), answer: lines[lines.length - 1].replace(/^Answer:\s*/i, "").trim() };
    });
}

async function callLLM(prompt: string): Promise<string> {
  if (!API_KEY) throw new Error("No API key set (ANTHROPIC_API_KEY, OPENAI_API_KEY, or GEMINI_API_KEY)");
  if (PROVIDER === "openai") {
    const res = await fetch(`${OPENAI_BASE}/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${API_KEY}` },
      body: JSON.stringify({ model: MODEL, messages: [{ role: "user", content: prompt }], temperature: 0.8 }),
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || "";
  }
  if (PROVIDER === "anthropic") {
    const res = await fetch(`${ANTHROPIC_BASE}/v1/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 1024, messages: [{ role: "user", content: prompt }] }),
    });
    const data = await res.json();
    return data.content?.[0]?.text?.trim() || "";
  }
  throw new Error("Unsupported provider: " + PROVIDER);
}

function buildPrompt(riddles: Riddle[]): string {
  const examples = riddles.slice(-10).map((r) => r.lines.join("\n") + "\nAnswer: " + r.answer).join("\n\n");
  return `Generate a new Tolkien-style riddle in the exact format below. Each riddle is 3-5 lines of verse, then "Answer: <name>".

Examples (do not copy these):
${examples}

Your new riddle (3-5 lines, then "Answer: <name>"):`;
}

async function main() {
  const text = readRiddles();
  const riddles = parseRiddles(text);
  const prompt = buildPrompt(riddles);
  const out = await callLLM(prompt);
  appendFileSync(RIDDLES_PATH, "\n\n" + out);
  console.log(out);
}

main().catch((e) => { console.error(e); process.exit(1); });