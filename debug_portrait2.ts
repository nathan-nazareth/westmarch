import { readdirSync } from "node:fs";
import { join } from "node:path";
import { matchPortraitFile, portraitKeys } from "./src/portrait.js";

const IMAGES_DIR = join(import.meta.dirname, "images");
const imageFiles = readdirSync(IMAGES_DIR).sort();

console.log("Image files:", imageFiles.filter(f => f.includes("Finduilas")));

const elf = { slug: "finduilas", name: "Finduilas", aliases_norm: "fael-ivrin,finduilas of nargothrond,faelivrin,elf maiden of nargothrond,daughter of orodreth" };
const human = { slug: "finduilas-of-dol-amroth", name: "Finduilas of Dol Amroth", aliases_norm: "denethor's wife,finduilas of dol amroth,mother of boromir and faramir" };

console.log("Elf keys:", Array.from(portraitKeys(elf)));
console.log("Human keys:", Array.from(portraitKeys(human)));

console.log("Elf match:", matchPortraitFile(imageFiles, portraitKeys(elf)));
console.log("Human match:", matchPortraitFile(imageFiles, portraitKeys(human)));