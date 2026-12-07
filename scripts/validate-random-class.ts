/**
 * Independent random-class legality + serialize/builder roundtrip harness.
 * Run: npm run validate:random-class
 */
import { decodeBuild, encodeBuild, SHARE_PARAM } from "../src/lib/share";
import { countUsedPoints, createEmptyBuild, sanitizeBuild } from "../src/lib/pick10";
import {
  collectLegalIssues,
  collectUnutilizedWildcardIssues,
} from "../src/lib/classLegality";
import {
  PRIMARY_GENERATOR_CATEGORIES,
  SECONDARY_GENERATOR_CATEGORIES,
  generateRandomClass,
  optionMismatch,
  type RandomClassOptions,
} from "../src/lib/randomClass";
import { getBuilderHrefForBuild } from "../src/lib/seo/builderHref";
import type { ClassBuild } from "../src/types/class";

const SAMPLE_COUNT = 10_000;

function expectIllegal(label: string, build: ClassBuild) {
  const raw = collectLegalIssues(build);
  if (raw.length === 0) {
    console.error(`FAIL expected illegal (${label}) was accepted`, JSON.stringify(build));
    process.exit(1);
  }
}

function fixture(partial: Partial<ClassBuild>): ClassBuild {
  return {
    ...createEmptyBuild("Illegal"),
    ...partial,
  };
}

function combos(): RandomClassOptions[] {
  const list: RandomClassOptions[] = [
    { fillAllTen: true, secondaryOnly: false, category: null },
    { fillAllTen: false, secondaryOnly: false, category: null },
    { fillAllTen: true, secondaryOnly: true, category: null },
    { fillAllTen: false, secondaryOnly: true, category: null },
  ];
  for (const category of PRIMARY_GENERATOR_CATEGORIES) {
    list.push({ fillAllTen: true, secondaryOnly: false, category });
    list.push({ fillAllTen: false, secondaryOnly: false, category });
  }
  for (const category of SECONDARY_GENERATOR_CATEGORIES) {
    list.push({ fillAllTen: true, secondaryOnly: true, category });
    list.push({ fillAllTen: false, secondaryOnly: true, category });
  }
  return list;
}

function payloadEqual(a: ClassBuild, b: ClassBuild): boolean {
  const keys: (keyof ClassBuild)[] = [
    "primaryWeaponId",
    "secondaryWeaponId",
    "primaryAttachmentIds",
    "secondaryAttachmentIds",
    "perk1Ids",
    "perk2Ids",
    "perk3Ids",
    "lethalIds",
    "tacticalIds",
    "wildcardIds",
  ];
  for (const key of keys) {
    if (JSON.stringify(a[key]) !== JSON.stringify(b[key])) return false;
  }
  return true;
}

function builderRoundtrip(build: ClassBuild): string | null {
  const href = getBuilderHrefForBuild(build);
  const url = new URL(href, "https://www.bo2loadouts.com");
  if (url.pathname !== "/builder") return `builder href path ${url.pathname}`;
  const encoded = url.searchParams.get(SHARE_PARAM);
  if (!encoded) return "builder href missing ?c=";
  if (encoded !== encodeBuild(build)) return "builder href ?c= != encodeBuild";
  const decoded = decodeBuild(encoded);
  if (!decoded) return "decodeBuild failed on builder href";
  const sanitized = sanitizeBuild(decoded);
  if (!payloadEqual(sanitizeBuild(build), sanitized)) {
    return "builder ?c= roundtrip changed the class";
  }
  return null;
}

expectIllegal(
  "tactician+danger_close",
  fixture({
    primaryWeaponId: "mtar",
    wildcardIds: ["tactician", "danger_close", null, null],
  }),
);
expectIllegal(
  "two optics",
  fixture({
    primaryWeaponId: "mtar",
    primaryAttachmentIds: ["reflex", "acog", null],
  }),
);
expectIllegal(
  "fast_mag+extended_mag",
  fixture({
    primaryWeaponId: "mtar",
    primaryAttachmentIds: ["fast_mag", "extended_mag", null],
  }),
);
expectIllegal(
  "overkill missing",
  fixture({
    primaryWeaponId: "mtar",
    secondaryWeaponId: "an_94",
  }),
);
expectIllegal(
  "unknown identifier",
  fixture({
    primaryWeaponId: "not_a_bo2_gun",
  }),
);
expectIllegal(
  "perk wrong tier",
  fixture({
    primaryWeaponId: "mtar",
    perk1Ids: ["toughness", null],
  }),
);
expectIllegal(
  "third attachment without gunfighter",
  fixture({
    primaryWeaponId: "mtar",
    primaryAttachmentIds: ["grip", "fast_mag", "stock"],
  }),
);
expectIllegal(
  "same gun both slots",
  fixture({
    primaryWeaponId: "mtar",
    secondaryWeaponId: "mtar",
    wildcardIds: ["overkill", null, null, null],
  }),
);

function expectUnutilized(label: string, build: ClassBuild) {
  const unused = collectUnutilizedWildcardIssues(build);
  if (unused.length === 0) {
    console.error(`FAIL expected unutilized wildcard (${label})`, JSON.stringify(build));
    process.exit(1);
  }
}

expectUnutilized(
  "gunfighter with two attachments",
  fixture({
    primaryWeaponId: "mtar",
    primaryAttachmentIds: ["grip", "fast_mag", null],
    wildcardIds: ["primary_gunfighter", null, null, null],
  }),
);
expectUnutilized(
  "secondary gunfighter with one attachment",
  fixture({
    primaryWeaponId: "mtar",
    secondaryWeaponId: "five_seven",
    secondaryAttachmentIds: ["laser", null],
    wildcardIds: ["secondary_gunfighter", null, null, null],
  }),
);
expectUnutilized(
  "overkill with a pistol",
  fixture({
    primaryWeaponId: "mtar",
    secondaryWeaponId: "five_seven",
    wildcardIds: ["overkill", null, null, null],
  }),
);
expectUnutilized(
  "perk1 greed with one perk",
  fixture({
    primaryWeaponId: "mtar",
    perk1Ids: ["ghost", null],
    wildcardIds: ["perk1_greed", null, null, null],
  }),
);
expectUnutilized(
  "danger close with one lethal",
  fixture({
    primaryWeaponId: "mtar",
    lethalIds: ["semtex", null],
    wildcardIds: ["danger_close", null, null, null],
  }),
);
expectUnutilized(
  "tactician with one tactical",
  fixture({
    primaryWeaponId: "mtar",
    tacticalIds: ["concussion", null],
    wildcardIds: ["tactician", null, null, null],
  }),
);

function expectUtilized(label: string, build: ClassBuild) {
  const unused = collectUnutilizedWildcardIssues(build);
  if (unused.length > 0) {
    console.error(`FAIL expected utilized wildcards (${label}):`, unused);
    process.exit(1);
  }
}

expectUtilized(
  "gunfighter with three attachments",
  fixture({
    primaryWeaponId: "mtar",
    primaryAttachmentIds: ["grip", "fast_mag", "stock"],
    wildcardIds: ["primary_gunfighter", null, null, null],
  }),
);
expectUtilized(
  "overkill with a second primary",
  fixture({
    primaryWeaponId: "mtar",
    secondaryWeaponId: "an_94",
    wildcardIds: ["overkill", null, null, null],
  }),
);
expectUtilized(
  "no wildcards",
  fixture({
    primaryWeaponId: "mtar",
  }),
);

const optionsList = combos();
const perCombo = Math.ceil(SAMPLE_COUNT / optionsList.length);
let generated = 0;
const counts = new Map<string, number>();
const pointHistogram = new Map<number, number>();

function label(options: RandomClassOptions): string {
  const cat = options.category ?? "any";
  const sec = options.secondaryOnly ? "secondary" : "standard";
  const ten = options.fillAllTen ? "full10" : "partial";
  return `${sec}|${cat}|${ten}`;
}

for (const options of optionsList) {
  const key = label(options);
  counts.set(key, 0);
  for (let i = 0; i < perCombo; i++) {
    let build: ClassBuild;
    try {
      build = generateRandomClass(options);
    } catch (error) {
      console.error(`FAIL generate ${key} #${i}:`, error);
      process.exit(1);
    }
    const legal = collectLegalIssues(build);
    if (legal.length) {
      console.error(`FAIL legality ${key} #${i}:`, legal, JSON.stringify(build));
      process.exit(1);
    }
    const mismatch = optionMismatch(build, options);
    if (mismatch.length) {
      console.error(`FAIL options ${key} #${i}:`, mismatch, JSON.stringify(build));
      process.exit(1);
    }
    const decoded = decodeBuild(encodeBuild(build));
    if (!decoded) {
      console.error(`FAIL encode/decode ${key} #${i}`);
      process.exit(1);
    }
    if (!payloadEqual(sanitizeBuild(build), sanitizeBuild(decoded))) {
      console.error(`FAIL serialize ${key} #${i}`);
      process.exit(1);
    }
    const hrefIssue = builderRoundtrip(build);
    if (hrefIssue) {
      console.error(`FAIL builder roundtrip ${key} #${i}: ${hrefIssue}`);
      process.exit(1);
    }
    const unused = collectUnutilizedWildcardIssues(build);
    if (unused.length) {
      console.error(`FAIL unused wildcard ${key} #${i}:`, unused, JSON.stringify(build));
      process.exit(1);
    }
    const points = countUsedPoints(build);
    pointHistogram.set(points, (pointHistogram.get(points) ?? 0) + 1);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    generated += 1;
  }
}

console.log(`OK ${generated} samples across ${optionsList.length} option combinations`);
console.log("by_combo:");
for (const [key, n] of [...counts.entries()].sort()) {
  console.log(`  ${key}: ${n}`);
}
console.log("points:");
for (const pts of [...pointHistogram.keys()].sort((a, b) => a - b)) {
  console.log(`  ${pts}/10: ${pointHistogram.get(pts)}`);
}
