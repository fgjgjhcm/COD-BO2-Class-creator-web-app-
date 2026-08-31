/**
 * Fail if source contains non-canonical absolute bo2loadouts.com URLs.
 * Run: npm run seo:audit-urls
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const CANONICAL = "https://www.bo2loadouts.com";
const BAD =
  /https?:\/\/bo2loadouts\.com\b|http:\/\/www\.bo2loadouts\.com\b/gi;

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", "public", "emblem-editor"]);
const SKIP_FILES = new Set([
  "scripts/seo-audit.ts",
  "scripts/seo-audit-urls.ts",
]);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs|cjs|md|json|txt|css)$/.test(name)) out.push(full);
  }
  return out;
}

const files = [...walk(join(ROOT, "src")), ...walk(join(ROOT, "scripts"))];
let failed = false;

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  if (SKIP_FILES.has(rel)) continue;
  const text = readFileSync(file, "utf8");
  let match: RegExpExecArray | null;
  BAD.lastIndex = 0;
  while ((match = BAD.exec(text))) {
    console.error(`ERROR: ${rel}: non-canonical URL "${match[0]}"`);
    failed = true;
  }
}

if (failed) {
  console.error(`\nUse ${CANONICAL} for absolute URLs.`);
  process.exit(1);
}

console.log(`OK — no non-canonical absolute bo2loadouts.com URLs (prefer ${CANONICAL}).`);
