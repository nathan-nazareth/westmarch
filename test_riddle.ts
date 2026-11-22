// ─── Test riddle generation ────────────────────────────────────────────────────
import { readFileSync } from "node:fs";
import { join } from "node:path";

const RIDDLES_PATH = join(process.cwd(), "data", "riddles.md");
const content = readFileSync(RIDDLES_PATH, "utf-8");
const count = (content.match(/^### Riddle \d+/gm) || []).length;
const nextNum = count + 1;

const riddles = [];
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

const lastFive = riddles.slice(-5);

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

const prompt = `CURRENT COUNT: ${count}
NEXT RIDDLE: ${nextNum}

LAST 5 RIDDLES FOR STYLE REFERENCE:
${lastFive.join("\n\n---\n\n")}

---

Generate the next riddle following the exact style and format shown above.
The riddle should be about a character, place, creature, or thing from Tolkien's works.
Be specific, use archaic language, and ensure the answer is the exact canonical name.`;

async function callOpenAI(prompt: string, systemPrompt: string): Promise<string> {
  const OPENAI_BASE = process.env.OPENAI_BASE_URL || "http://localhost:3001";
  const API_KEY = process.env.OPENAI_API_KEY || "";
  const MODEL = process.env.RIDDLE_MODEL || "auto";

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
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

async function main() {
  try {
    const response = await callOpenAI(prompt, systemPrompt);
    console.log("=== RESPONSE ===");
    console.log(response);
  } catch (e: any) {
    console.error("Error:", e.message);
    process.exit(1);
  }
}

main();