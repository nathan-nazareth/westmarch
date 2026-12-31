// One-shot patch: add a "vs-joiner" strip to the arena search query normaliser.
const fs = require("fs");
const p = "public/js/arena/search.js";
let s = fs.readFileSync(p