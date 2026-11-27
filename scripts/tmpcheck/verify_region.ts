import { PLACE_REGIONS } from "../../src/content/guide/world.js";
console.log("cirith-ungol region:", PLACE_REGIONS["Mordor"]?.includes("cirith-ungol") ? "Mordor" : "NOT Mordor");
console.log("cirith-ungol in Rohan:", PLACE_REGIONS["Rohan & Gondor"]?.includes("cirith-ungol") ? "Rohan & Gondor" : "NOT Rohan");
