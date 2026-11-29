// Find the Chrome binary on this machine. The environment override comes
// first, then the usual install paths for Windows, macOS and Linux — the
// audit tools used to know only the Linux ones and gave up on a Windows box.
import { accessSync } from "node:fs";

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/snap/bin/chromium",
].filter(Boolean);

export const CHROME = CANDIDATES.find((p) => {
  try { accessSync(p); return true; } catch { return false; }
});

/** The Chrome binary, or a clear message and a non-zero exit. */
export function requireChrome() {
  if (!CHROME) {
    console.error("Chrome not found — set CHROME_PATH to the browser binary.");
    process.exit(1);
  }
  return CHROME;
}
