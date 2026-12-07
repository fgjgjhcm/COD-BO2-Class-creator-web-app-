/**
 * Validate featured / hub / weapon / perk recommended classes:
 * displayed Pick 10 totals (countUsedPoints) must match ?c= encode/decode imports.
 * Run: npm run seo:validate-builds
 */
import { MODE_PAGE_CONTENT } from "../src/data/modePageContent";
import { LOADOUT_HUBS } from "../src/data/loadoutHubs";
import { FEATURED_LOADOUTS, getBuilderHref } from "../src/data/featuredLoadouts";
import { perks } from "../src/data/perks";
import { weapons } from "../src/data/weapons";
import { countUsedPoints, sanitizeBuild } from "../src/lib/pick10";
import { decodeBuild, encodeBuild, SHARE_PARAM } from "../src/lib/share";
import {
  getBuilderHrefForBuild,
  getPerkBuilderHref,
  getPerkSeedBuild,
} from "../src/lib/seo/builderHref";
import { getWeaponRecommendedClasses } from "../src/lib/seo/weaponBuilds";
import type { ClassBuild } from "../src/types/class";

let failed = false;
let checked = 0;

function fail(message: string) {
  console.error(`FAIL ${message}`);
  failed = true;
}

function payloadWildcards(build: ClassBuild): string[] {
  return build.wildcardIds.filter((id): id is string => Boolean(id));
}

function assertImportMatchesDisplayed(
  label: string,
  build: ClassBuild,
  displayedPoints: number,
  href: string,
) {
  checked += 1;
  const points = countUsedPoints(build);
  if (displayedPoints !== points) {
    fail(`${label}: displayed ${displayedPoints}/10 != allocator ${points}/10`);
  }
  if (points > 10) {
    fail(`${label}: over budget ${points}/10`);
  }

  const encoded = encodeBuild(build);
  const decoded = decodeBuild(encoded);
  if (!decoded) {
    fail(`${label}: decodeBuild failed`);
    return;
  }
  const imported = sanitizeBuild(decoded);
  const importedPoints = countUsedPoints(imported);
  if (importedPoints !== points) {
    fail(
      `${label}: ?c= import ${importedPoints}/10 != displayed ${points}/10`,
    );
  }

  const wildcards = payloadWildcards(build);
  const importedWildcards = payloadWildcards(imported);
  if (JSON.stringify(wildcards) !== JSON.stringify(importedWildcards)) {
    fail(`${label}: wildcard list changed on ?c= import`);
  }

  let url: URL;
  try {
    url = new URL(href, "https://www.bo2loadouts.com");
  } catch {
    fail(`${label}: invalid builder href ${href}`);
    return;
  }
  if (url.pathname !== "/builder") {
    fail(`${label}: builder href path ${url.pathname}`);
  }
  const c = url.searchParams.get(SHARE_PARAM);
  if (!c) {
    fail(`${label}: builder href missing ?c=`);
    return;
  }
  if (c !== encoded) {
    fail(`${label}: builder href ?c= != encodeBuild`);
  }
  const hrefDecoded = decodeBuild(c);
  if (!hrefDecoded) {
    fail(`${label}: builder href ?c= did not decode`);
    return;
  }
  if (countUsedPoints(sanitizeBuild(hrefDecoded)) !== points) {
    fail(`${label}: builder href import points != displayed ${points}/10`);
  }

  console.log(`${label} :: ${points}/10 :: wildcards ${wildcards.length}`);
}

for (const [slug, content] of Object.entries(MODE_PAGE_CONTENT)) {
  if (!content) continue;
  for (const extra of content.extraClasses) {
    assertImportMatchesDisplayed(
      `mode ${slug} :: ${extra.label}`,
      extra.build,
      countUsedPoints(extra.build),
      getBuilderHrefForBuild(extra.build),
    );
  }
}

for (const hub of LOADOUT_HUBS) {
  for (const cls of hub.classes) {
    assertImportMatchesDisplayed(
      `hub ${hub.slug} :: ${cls.name}`,
      cls.build,
      countUsedPoints(cls.build),
      getBuilderHrefForBuild(cls.build),
    );
  }
}

for (const loadout of FEATURED_LOADOUTS) {
  assertImportMatchesDisplayed(
    `featured ${loadout.slug}`,
    loadout.build,
    countUsedPoints(loadout.build),
    getBuilderHref(loadout),
  );
}

for (const weapon of weapons) {
  for (const entry of getWeaponRecommendedClasses(weapon)) {
    const displayed = countUsedPoints(entry.build);
    assertImportMatchesDisplayed(
      `weapon ${weapon.id} :: ${entry.id}`,
      entry.build,
      displayed,
      entry.builderHref,
    );
  }
}

for (const perk of perks) {
  const seed = getPerkSeedBuild(perk);
  const seedIds = [...seed.perk1Ids, ...seed.perk2Ids, ...seed.perk3Ids];
  if (!seedIds.includes(perk.id)) {
    fail(`perk ${perk.id}: seed class missing the perk`);
  }
  assertImportMatchesDisplayed(
    `perk seed ${perk.id}`,
    seed,
    countUsedPoints(seed),
    getPerkBuilderHref(perk),
  );

  const featured = FEATURED_LOADOUTS.filter((loadout) => {
    const ids = [
      ...loadout.build.perk1Ids,
      ...loadout.build.perk2Ids,
      ...loadout.build.perk3Ids,
    ];
    return ids.includes(perk.id);
  }).slice(0, 4);

  for (const loadout of featured) {
    assertImportMatchesDisplayed(
      `perk ${perk.id} featured ${loadout.slug}`,
      loadout.build,
      countUsedPoints(loadout.build),
      getBuilderHref(loadout),
    );
  }
}

if (failed) {
  console.error("FAIL: displayed totals did not match ?c= imports");
  process.exit(1);
}
console.log(`OK ${checked} loadouts — displayed totals match ?c= imports`);
