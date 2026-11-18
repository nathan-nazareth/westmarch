import { slugify } from "../../src/domain/species.js";
for (const n of ["Grishnákh","Uglúk","Saruman","Gondor"]) console.log(n, "->", slugify(n));
