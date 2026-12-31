const { readFileSync } = require("fs");
const rosterRaw = readFileSync("src/content/roster.ts", "utf8");
const lines = rosterRaw.split("\n");
const cleanLines = lines.filter(l => !l.trimStart().startsWith("//"));
const rows = cleanLines.map(l => l.trim()).filter(l => l.startsWith("["));
console.log("Total rows:", rows.length);
console.log("Row 0:", rows[0].substring(0, 150));
console.log("Row 1:", rows[1].substring(0, 150));

let parseFails = [], badStruct = [];
for (let idx = 0; idx < rows.length; idx++) {
  let rowStr = rows[idx];
  const cmtIdx = rowStr.indexOf(" //");
  if (cmtIdx > 0) rowStr = rowStr.substring(0, cmtIdx).trim();
  rowStr = rowStr.replace(/,\s*$/, "");
  let parsed = null;
  try {
    parsed = JSON.parse(rowStr);
  } catch (e) {
    const fixed = rowStr.replace(/'/g, '"').replace(/,(\s*\]|\s*\})/g, "$1");
    try { parsed = JSON.parse(fixed); }
    catch (e2) { parseFails.push({ idx, row: rowStr.substring(0, 80) }); continue; }
  }
  if (parsed.length < 11 || typeof parsed[5] !== "number") {
    badStruct.push({ idx, len: parsed.length, r5: typeof parsed[5], row: rowStr.substring(0, 100) });
  }
}
console.log("Parse fails:", parseFails.length);
parseFails.slice(0, 3).forEach(b => console.log("  PF " + b.idx + ":", b.row));
console.log("Bad structure:", badStruct.length);
badStruct.slice(0, 3).forEach(b => console.log("  BS " + b.idx + " len=" + b.len + " r5=" + b.r5 + ":", b.row));
