// one-shot: restore the shire-messenger-service article body in world.ts
const fs = require("fs");
const { execSync } = require("child_process");

const f = "src/content/guide/world.ts";
const lines = fs.readFileSync(f, "utf8").split("\n");

// The good body line from commit 5211868 (line 429).
const bodyLine = execSync(
  "git show 5211868:src/content/guide/world.ts | sed -n '429p'",
  { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 },
).replace(/\r?\n$/, "");

// Line 473 (idx 472) holds the mangled duplicate of the start-here body.
console.log("old line 473 head:", JSON.stringify(lines[472].slice(0, 60)));
console.log("old line 473 len:", lines[472].length);

// Replace it with the correct body line, keeping the file's CRLF style.
const hadCR = /\r$/.test(lines[472]);
lines[472] = bodyLine.replace(/\r$/, "") + (hadCR ? "\r" : "");
fs.writeFileSync(f, lines.join("\n"));
console.log("new line 473 head:", JSON.stringify(lines[472].slice(0, 60)));
console.log("new line 473 len:", lines[472].length);
