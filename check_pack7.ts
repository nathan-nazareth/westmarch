import { PACKS } from "./src/content/packs/index.js";
const m01 = PACKS.find(p => p.id === "maint-01");
console.log("maint-01:", m01);
console.log("characters:", m01?.characters);
