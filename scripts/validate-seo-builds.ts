import { MODE_PAGE_CONTENT } from "../src/data/modePageContent";
import { LOADOUT_HUBS } from "../src/data/loadoutHubs";
import { countUsedPoints } from "../src/lib/pick10";

let failed = false;

for (const [slug, content] of Object.entries(MODE_PAGE_CONTENT)) {
  if (!content) continue;
  for (const extra of content.extraClasses) {
    const p = countUsedPoints(extra.build);
    console.log(`mode ${slug} :: ${extra.label} :: ${p}/10`);
    if (p > 10) failed = true;
  }
}

for (const hub of LOADOUT_HUBS) {
  for (const cls of hub.classes) {
    const p = countUsedPoints(cls.build);
    console.log(`hub ${hub.slug} :: ${cls.name} :: ${p}/10`);
    if (p > 10) failed = true;
  }
}

if (failed) {
  console.error("FAIL: over budget");
  process.exit(1);
}
console.log("OK");
