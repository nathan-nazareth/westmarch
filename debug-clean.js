const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

console.log("Testing clean function:");
console.log("clean('nazgul'):", clean('nazgul'));
console.log("clean('nazgûl'):", clean('nazgûl'));
console.log("normalize('Nazgûl'):", normalize('Nazgûl'));
console.log("clean(normalize('Nazgûl')):", clean(normalize('Nazgûl')));

// The issue is that "Nazgûl" has a circumflex accent (û)
// After normalization, it becomes "nazgul" (the circumflex is removed)
// Then clean removes any remaining non-alphanumeric characters

// Let me check the actual characters
const name = "Nazgûl";
console.log("\nCharacter analysis of 'Nazgûl':");
for (let i = 0; i < name.length; i++) {
  console.log("  [" + i + "]:", name.charCodeAt(i), name[i]);
}

console.log("\nAfter NFD normalization:");
const normalized = name.normalize("NFD");
console.log("normalized:", normalized);
for (let i = 0; i < normalized.length; i++) {
  console.log("  [" + i + "]:", normalized.charCodeAt(i), normalized[i]);
}

console.log("\nAfter lowercase:");
const lower = normalized.toLowerCase();
console.log("lower:", lower);

console.log("\nAfter removing accents:");
const noAccents = lower.replace(/[\u0300-\u036f]/g, "");
console.log("noAccents:", noAccents);

console.log("\nAfter clean:");
const result = clean(noAccents);
console.log("result:", result);
