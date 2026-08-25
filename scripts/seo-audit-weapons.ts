/**
 * Development-time weapon SEO audit.
 * Run: npm run seo:audit-weapons
 */
import { weapons } from "@/data/weapons";
import { attachments, attachmentsById } from "@/data/attachments";
import { perksById } from "@/data/perks";
import {
  getWeaponBuilderHref,
  getWeaponH1,
  getWeaponLead,
  getWeaponPerkIds,
  getWeaponSeoDescription,
  getWeaponSeoTitle,
} from "@/lib/seo/weaponCopy";
import { getWeaponRecommendedClasses } from "@/lib/seo/weaponBuilds";

type Issue = { level: "error" | "warn"; message: string };

const issues: Issue[] = [];

function note(level: Issue["level"], message: string) {
  issues.push({ level, message });
}

const titles = new Map<string, string[]>();
const descriptions = new Map<string, string[]>();
const leads = new Map<string, string[]>();

for (const weapon of weapons) {
  const title = getWeaponSeoTitle(weapon);
  const description = getWeaponSeoDescription(weapon);
  const h1 = getWeaponH1(weapon);
  const lead = getWeaponLead(weapon);
  const builderHref = getWeaponBuilderHref(weapon);
  const perkIds = getWeaponPerkIds(weapon);
  const classes = getWeaponRecommendedClasses(weapon);

  (titles.get(title) ?? titles.set(title, []).get(title)!).push(weapon.id);
  (descriptions.get(description) ?? descriptions.set(description, []).get(description)!).push(
    weapon.id,
  );
  (leads.get(lead) ?? leads.set(lead, []).get(lead)!).push(weapon.id);

  if (!h1.includes(weapon.name)) {
    note("error", `${weapon.id}: H1 missing weapon name ("${h1}")`);
  }
  if (
    !description.toLowerCase().includes("bo2") &&
    !description.toLowerCase().includes("black ops")
  ) {
    note("warn", `${weapon.id}: description missing BO2 / Black Ops phrasing`);
  }
  if (!builderHref.startsWith("/builder?c=")) {
    note("error", `${weapon.id}: bad builder deep-link ${builderHref}`);
  }
  for (const perkId of perkIds) {
    if (!perksById[perkId]) {
      note("error", `${weapon.id}: unknown perk id ${perkId}`);
    }
  }
  if (classes.length === 0 && weapon.slot === "primary") {
    note("warn", `${weapon.id}: no recommended classes generated`);
  }

  try {
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: h1,
      description,
      url: `https://www.bo2loadouts.com/weapons/${weapon.id}`,
    });
  } catch {
    note("error", `${weapon.id}: JSON-LD serialization failed`);
  }
}

for (const [title, ids] of titles) {
  if (ids.length > 1) {
    note("error", `Duplicate title (${ids.length}x): "${title}" → ${ids.join(", ")}`);
  }
}
for (const [description, ids] of descriptions) {
  if (ids.length > 1) {
    note("warn", `Duplicate description (${ids.length}x): ${ids.join(", ")}`);
  }
}
for (const [lead, ids] of leads) {
  if (ids.length > 1) {
    note("warn", `Duplicate lead copy (${ids.length}x): ${ids.join(", ")}`);
  }
}

for (const attachment of attachments) {
  if (!attachmentsById[attachment.id]) {
    note("error", `Attachment missing from byId map: ${attachment.id}`);
  }
}

const errors = issues.filter((i) => i.level === "error");
const warnings = issues.filter((i) => i.level === "warn");

console.log(`Weapon SEO audit — ${weapons.length} weapons`);
console.log(`Errors: ${errors.length} · Warnings: ${warnings.length}`);
for (const issue of [...errors, ...warnings]) {
  console.log(`[${issue.level}] ${issue.message}`);
}

if (errors.length > 0) {
  process.exitCode = 1;
}
