// ─── SEO meta-tag audit ────────────────────────────────────────────────────
// Scans the public HTML files and reports which Open Graph / description
// tags are missing. Reads the <title> and existing meta tags from each file
// and prints a plain report; never writes. The fixer (seo:apply) edits.
import { readdirSync, readFileSync } from "node:fs";

const PUBLIC = "public";
const files = readdirSync(PUBLIC).filter((f) => f.endsWith(".html"));

function metaTags(html) {
  const out = {};
  const re = /<meta\s+([^>]+)>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const nameM = attrs.match(/\bname\s*=\s*"([^"]+)"/);
    const propM = attrs.match(/\bproperty\s*=\s*"([^"]+)"/);
    const contentM = attrs.match(/\bcontent\s*=\s*"([^"]*)"/);
    const key = nameM ? nameM[1] : propM ? propM[1] : null;
    if (key && contentM) out[key] = contentM[1];
  }
  const titleM = html.match(/<title>([^<]*)<\/title>/);
  if (titleM) out["title"] = titleM[1];
  return out;
}

let failures = 0;
for (const f of files) {
  const html = readFileSync(`${PUBLIC}/${f}`, "utf8");
  const tags = metaTags(html);
  const hasDescription = "description" in tags;
  const hasOgDescription = "og:description" in tags;
  const hasOgImage = "og:image" in tags;
  const hasOgType = "og:type" in tags;
  const hasOgTitle = "og:title" in tags;
  const hasTwitter = "twitter:card" in tags;
  const missing = [];
  if (!hasDescription) missing.push("description");
  if (!hasOgTitle) missing.push("og:title");
  if (!hasOgDescription) missing.push("og:description");
  if (!hasOgType) missing.push("og:type");
  if (!hasOgImage) missing.push("og:image");
  if (!hasTwitter) missing.push("twitter:card");
  const ok = missing.length === 0;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${f}  title="${tags.title ?? "(none)"}"`);
  console.log(`       description=${hasDescription ? "yes" : "NO"}  og:title=${hasOgTitle ? "yes" : "NO"}  og:description=${hasOgDescription ? "yes" : "NO"}  og:type=${hasOgType ? "yes" : "NO"}  og:image=${hasOgImage ? "yes" : "NO"}  twitter:card=${hasTwitter ? "yes" : "NO"}`);
  if (missing.length) console.log(`       missing: ${missing.join(", ")}`);
}
console.log(`\n${failures === 0 ? "All HTML files carry full meta tags." : `${failures} file(s) missing tags.`}`);
process.exit(failures === 0 ? 0 : 1);