// one-shot: fix elves.ts line 28 premature array close
const fs = require("fs");
const f = "src/content/guide/elves.ts";
const lines = fs.readFileSync(f, "utf8").split("\n");
const i = 27;
console.log("before:", JSON.stringify(lines[i].slice(-12)));
lines[i] = lines[i].replace(/"\],(\r?)$/, '",$1');
console.log("after: ", JSON.stringify(lines[i].slice(-12)));
fs.writeFileSync(f, lines.join("\n"));
