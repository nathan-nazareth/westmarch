// ─── Type declarations for src/portrait.js ────────────────────────────────
// The module itself is plain JavaScript so that Node build scripts and the
// TypeScript servers can all import it without a build step.

export interface PortraitChar {
  slug: string;
  name: string;
  /** Comma-separated normalized aliases, as stored in the database. */
  aliasesNorm?: string;
  /** The database column name for the same thing. */
  aliases_norm?: string;
}

/** Every normalized key a portrait file may be named after for `char`. */
export function portraitKeys(char: PortraitChar): Set<string>;

/** The first of `files` (image filenames) that matches one of `keys`, or null. */
export function matchPortraitFile(files: string[], keys: Set<string>): string | null;

/** The memoized lower-cased extension of `file` (leading dot, "" when it has
 *  none) - the same parsed shape matchPortraitFile reads, so a portrait
 *  request pays one Map read instead of re-splitting the filename. */
export function portraitFileExt(file: string): string;

export const IMG_MIME: Record<string, string>;
