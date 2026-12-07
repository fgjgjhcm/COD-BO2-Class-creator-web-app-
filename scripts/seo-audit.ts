/**
 * SEO audit suite for bo2loadouts.com
 * Run: npm run seo:audit
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { FEATURED_LOADOUTS } from "../src/data/featuredLoadouts";
import { LOADOUT_HUBS } from "../src/data/loadoutHubs";
import { MODE_PAGE_CONTENT } from "../src/data/modePageContent";
import { SITE_URL } from "../src/lib/site";
import sitemap from "../src/app/sitemap";

type Issue = { level: "error" | "warn"; message: string };

const issues: Issue[] = [];
const ROOT = process.cwd();

function note(level: Issue["level"], message: string) {
  issues.push({ level, message });
}

const CANONICAL = "https://www.bo2loadouts.com";
const APEX_HTTPS = "https://" + "bo2loadouts.com";
const APEX_HTTP = "http://" + "bo2loadouts.com";
const WWW_HTTP = "http://" + "www.bo2loadouts.com";
const BAD_HOST_RE = new RegExp(
  `${APEX_HTTPS}|${APEX_HTTP}|${WWW_HTTP}`.replace(/\./g, "\\."),
  "gi",
);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (
      name === "node_modules" ||
      name === ".next" ||
      name === ".git" ||
      name === "public"
    ) {
      continue;
    }
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs|cjs|md|json|txt)$/.test(name)) out.push(full);
  }
  return out;
}

// —— 1. Non-canonical absolute host variants in source ——
for (const file of walk(join(ROOT, "src")).concat(walk(join(ROOT, "scripts")))) {
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  if (rel === "scripts/seo-audit.ts" || rel === "scripts/seo-audit-urls.ts") continue;
  const text = readFileSync(file, "utf8");
  const matches = text.match(BAD_HOST_RE) ?? [];
  for (const match of matches) {
    note("error", `${rel}: non-canonical absolute URL "${match}"`);
  }
}

if (!SITE_URL.startsWith("https://www.")) {
  note("error", `SITE_URL is not www HTTPS: ${SITE_URL}`);
}

// —— 2. Featured loadouts + hubs metadata ——
const titles = new Map<string, string[]>();
for (const loadout of FEATURED_LOADOUTS) {
  if (!loadout.seoTitle?.trim()) note("error", `loadout ${loadout.slug}: missing seoTitle`);
  if (!loadout.seoDescription?.trim()) {
    note("error", `loadout ${loadout.slug}: missing seoDescription`);
  }
  if (!loadout.build) note("error", `loadout ${loadout.slug}: missing build`);
  (titles.get(loadout.seoTitle) ?? titles.set(loadout.seoTitle, []).get(loadout.seoTitle)!).push(
    loadout.slug,
  );
}

for (const hub of LOADOUT_HUBS) {
  if (!hub.seoTitle?.trim()) note("error", `hub ${hub.slug}: missing seoTitle`);
  if (!hub.seoDescription?.trim()) note("error", `hub ${hub.slug}: missing seoDescription`);
  if (!hub.h1?.trim()) note("error", `hub ${hub.slug}: missing h1`);
  if (hub.classes.length < 2) note("warn", `hub ${hub.slug}: fewer than 2 classes`);
  if (featuredSlugConflict(hub.slug)) {
    note("error", `hub slug conflicts with featured loadout: ${hub.slug}`);
  }
  (titles.get(hub.seoTitle) ?? titles.set(hub.seoTitle, []).get(hub.seoTitle)!).push(
    `hub:${hub.slug}`,
  );
}

function featuredSlugConflict(slug: string) {
  return FEATURED_LOADOUTS.some((l) => l.slug === slug);
}

for (const [title, ids] of titles) {
  if (ids.length > 1) note("warn", `duplicate seo title "${title}": ${ids.join(", ")}`);
}

// —— 3. Mode enrichment coverage ——
const priorityModes = [
  "search-and-destroy",
  "team-deathmatch",
  "hardpoint",
  "free-for-all",
  "capture-the-flag",
];
for (const slug of priorityModes) {
  if (!MODE_PAGE_CONTENT[slug]) {
    note("error", `priority mode missing enrichment: ${slug}`);
  } else if ((MODE_PAGE_CONTENT[slug]?.extraClasses.length ?? 0) < 2) {
    note("warn", `mode ${slug}: fewer than 2 extra classes`);
  }
}

// —— 4. Sitemap canonical URLs ——
const entries = sitemap();
const urls = new Set(entries.map((e) => e.url));
for (const url of urls) {
  if (!url.startsWith(CANONICAL)) {
    note("error", `sitemap URL not canonical www HTTPS: ${url}`);
  }
  if (url.startsWith("http://") || url.includes("://bo2loadouts.com")) {
    note("error", `sitemap bad host: ${url}`);
  }
}
for (const hub of LOADOUT_HUBS) {
  const expected = `${CANONICAL}/loadouts/${hub.slug}`;
  if (!urls.has(expected)) note("error", `sitemap missing hub ${hub.slug}`);
}
for (const loadout of FEATURED_LOADOUTS) {
  const expected = `${CANONICAL}/loadouts/${loadout.slug}`;
  if (!urls.has(expected)) note("error", `sitemap missing loadout ${loadout.slug}`);
}
if (!urls.has(`${CANONICAL}/builder`)) note("error", "sitemap missing /builder");
if (!urls.has(`${CANONICAL}/random-class-generator`)) {
  note("error", "sitemap missing /random-class-generator");
}

// —— 5. Weapon audit (existing) ——
try {
  execFileSync(
    "npx",
    ["--yes", "tsx", "--tsconfig", "tsconfig.json", "scripts/seo-audit-weapons.ts"],
    { stdio: "inherit", cwd: ROOT },
  );
} catch {
  note("error", "weapon SEO audit failed");
}

// —— Report ——
const errors = issues.filter((i) => i.level === "error");
const warns = issues.filter((i) => i.level === "warn");

console.log("\n=== SEO audit (site) ===");
for (const issue of issues) {
  console.log(`${issue.level.toUpperCase()}: ${issue.message}`);
}
console.log(
  `\n${errors.length} error(s), ${warns.length} warning(s). Canonical: ${CANONICAL}`,
);

if (errors.length > 0) process.exit(1);
