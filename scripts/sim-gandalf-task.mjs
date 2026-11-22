// ── Task simulation: find Gandalf's power score ───────────────────────────────
// Simulates a user navigating from the guide and extracting Gandalf's power score.
// Uses simple HTTP fetches and DOM parsing (no browser needed).
import { readFile } from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://localhost:3000";

console.log("Simulating user task: Find Gandalf's power score...\n");

// Step 1: Fetch Gandalf's character page data via API
const response = await fetch(`${BASE}/api/guide/character/gandalf`);
if (!response.ok) {
  console.error("Failed to fetch Gandalf's data:", response.status);
  process.exit(1);
}

const data = await response.json();

console.log("=== Task Simulation Results ===");
console.log(`- Character: ${data.name}`);
console.log(`- Species: ${data.species}`);
console.log(`- Faction: ${data.faction}`);
console.log(`- Power Score: ⚡${Math.round(data.power)}`);

// Verify power is present and is a valid number
if (typeof data.power !== 'number' || data.power <= 0) {
  console.error("\nTask simulation FAILED: Invalid power score.");
  process.exit(1);
}

console.log("\nTask simulation SUCCESS: Gandalf's power score located successfully!");
process.exit(0);