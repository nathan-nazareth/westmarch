import { DEEP_PLACES } from "./src/content/guide/places-deep.ts";

// Show a few entries to understand format
for (const [slug, text] of Object.entries(DEEP_PLACES)) {
  if (slug === 'rivendell' || slug === 'moria-gate' || slug === 'ered-lomin' || slug === 'barad-dur') {
    console.log(`${slug}:`);
    console.log(text);
    console.log('---');
  }
}
