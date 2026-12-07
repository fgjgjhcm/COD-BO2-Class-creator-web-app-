# Release candidate report — Tasks 1–3

**Checkout:** `/workspace` on `cursor/phase-2-growth-5a66`.  
**Base:** `bf89f1a` (Milestone B). Milestone A is `056c94b`. Origin `main` remains `e2ef75d`.  
**Stash:** `stash@{0}` was not applied, popped, or dropped.  
**Date:** Sunday, December 6, 2026 (America/Chicago).  
**Not done:** push, merge, deploy, PR. Stopped for release approval.

Live production is unchanged.

## Commit identifiers (local only)

| Task | SHA | Subject |
| --- | --- | --- |
| 1 | `3886de5a9526a84a839f9a47fb64004c934483a3` | Require generated wildcards to fill the slots they unlock. |
| 2 | `6ee14b15e0ec919cdaf790b7dbcbe202402ee282` | Add perk builder imports and weapon wildcard costs. |
| 3 | local overlay + RC-docs commit (branch tip) | Christmas overlay + RC docs. Also includes a TypeScript narrowing fix in `applyUtilizedWildcard` so `next build` typecheck passes. |

## Guardrails held

- No auth / Supabase / community library or page edits (`src/lib/community/`, `src/lib/supabase/`, `src/app/login`, `src/app/auth`, `src/components/community/`).
- Homepage targeting unchanged: title still **Black Ops 2 Class Builder**, canonical `https://www.bo2loadouts.com`.
- `/builder` targeting unchanged. `/random-class-generator` H1 stays generator, not builder.
- Share encoding still `?c=`. No new public URLs except those already shipped in B.
- No ads, no invented TTK/stats.
- `stash@{0}` untouched.

---

## Task 1 — utilized wildcards

**Goal:** Every generated wildcard is functionally utilized across all generator options. Independent tests. Full suite including exact 10/10 and `?c=` import.

**What “utilized” means**

| Wildcard | Extra slot that must be filled |
| --- | --- |
| Primary Gunfighter | 3rd primary attachment |
| Secondary Gunfighter | 2nd secondary attachment |
| Overkill | Primary in the secondary slot |
| Perk 1/2/3 Greed | 2nd perk in that tier |
| Danger Close | 2nd lethal |
| Tactician | 2nd tactical |

Legal Pick 10 classes may still waste a wildcard; **generated** classes may not.

**Implementation**

- Independent checker `collectUnutilizedWildcardIssues` in `src/lib/classLegality.ts` (does not call the generator).
- Generator only adds a wildcard when that extra slot can be filled (`applyUtilizedWildcard`). Leftover unused-wildcard dumps removed.
- Exact 10/10 may take a utilized wildcard **before** 1-point content is exhausted, otherwise odd remainders (especially secondary-only pistols) cannot hit 10.
- Overkill placement filters the secondary pool to primaries.

**Tests**

- Unused-wildcard fixtures: gunfighter with 2 atts, secondary gunfighter with 1, Overkill + pistol, Perk 1 Greed with 1 perk, Danger Close with 1 lethal, Tactician with 1 tactical.
- Utilized positives: 3-att gunfighter, Overkill + second primary, no wildcards.
- `npm run validate:random-class`: **10,010** samples (22 option combinations × 455). **0** legality / option / unused-wildcard / encode-decode / builder-href failures. Exact 10/10 included. Point mix on the RC run: 6/10 986, 7/10 802, 8/10 931, 9/10 1477, 10/10 5814.

**Limits**

- Generation is random, not a ranked meta list.
- Secondary-only rolls still cannot publish through community `validateClassBuild` (requires a primary) — preexisting.
- TypeScript narrowing in `applyUtilizedWildcard` was tightened in the Task 3 commit so `next build` typecheck succeeds.

---

## Task 2 — perk Open in Class Builder + weapon wildcard costs

**Goal:** Perk featured classes Open in Class Builder with real `?c=`. Weapon recommended-class cards show wildcard chips and costs. Displayed totals match actual `?c=` imports on every affected loadout. Contextual links. Existing flows preserved.

**Perk `/perks/[id]`**

- Hero **Build with {perk}** loads a 1/10 seed class with that perk (`getPerkBuilderHref` / `getPerkSeedBuild`), not empty `/builder`.
- Featured classes (up to 4) use `ClassBuildCard`: Open in Class Builder, `{n} / 10 Pick 10`, item chips including wildcards, **View loadout page**.
- Contextual links: matching Perk Greed wildcard, Pick 10 guide, class builder, perks index.

**Weapon cards**

- Wildcard chips link to `/wildcards/{id}`.
- Equipment chips link to `/equipment/{id}` (were static).
- Pick 10 total includes each wildcard’s 1-point cost (`countUsedPoints`).
- Human variant labels (`Long-range`, not `long_range`).
- Existing Open in Class Builder + featured loadout links kept.

**Validation**

`npm run seo:validate-builds` now roundtrips **266** loadouts: mode extras, hubs, every featured class, every weapon recommended class, every perk seed, and every perk featured card. Displayed `countUsedPoints` = decode(`encodeBuild`) = builder href `?c=` import. Wildcard lists survive encode/decode.

Ghost featured HTML (dev): 9/10, 10/10, 8/10, 10/10 matching search-and-destroy / free-for-all / hardcore / tryhard. AN-94 cards show Perk 1 Greed, Perk 2 Greed, Primary Gunfighter chips and 10/10 totals. Best-classes Open in Class Builder still present.

**Limits**

- Perk seed is the perk alone (1/10), not a full recommended class.
- Featured perk list is still capped at 4, same as before.
- Community Open in Class Builder still uses `?community=` (untouched).

---

## Task 3 — Christmas overlay only

**Goal:** 2012-feel overlay: softly glowing multicolor header lights, angled independent Santa hat, subtle falling/settled snow, optional garland. No underlying styling/layout/content/asset changes.

**Implementation**

| Constraint | How |
| --- | --- |
| Overlay only | New CSS file + client component. Existing page CSS/markup/assets not restyled. |
| CSS/SVG, no deps | Inline SVG lights/garland/hat/snow bank; 16 CSS flakes. |
| Pointer-inert décor | Overlay `pointer-events: none`. Toggle is the only exception. |
| Reduced motion | Lights/flakes freeze; flakes sit as static dots. |
| Inexpensive | ~18 bulbs, 16 flakes, no canvas, no network images, `translate3d` fall. |
| Static-safe | `useSyncExternalStore` server snapshot is **off**. SSG/SSR HTML has **no** overlay DOM (verified on `/`). |
| Dec 1–Jan 2 inclusive, annual, local | `isChristmasSeason` uses the visitor’s local calendar. Nov 30 / Jan 3 out; Dec 1 and Jan 2 in. |
| Persisted toggle | `localStorage` key `bo2.loadouts.christmasOverlay` (`on`/`off`). Empty storage uses the season default. Same-tab custom event + `storage` for other tabs. |
| Discreet accessible toggle | Bottom-right “Holiday on/off”, `aria-pressed`, visible focus, does not cover the homepage primary CTA. |

**Verification**

- Date/preference unit tests: `scripts/validate-christmas.ts` OK.
- Puppeteer: overlay on all five views; overlay off via stored `off`; toggle click persists across reload; `.seo-brand` click-through still hits `/`; `scrollWidth === clientWidth` (no horizontal overflow) at 1280 and 390.
- Disabled stills match pre-D layout except the toggle. Chrome `--screenshot` of builder/mobile-before captured loading screens; those BEFORE panes use the verified overlay-off stills and are labeled as such.

**Comparison images** (one per view, BEFORE and AFTER labeled):

- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/christmas/home-desktop.png`
- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/christmas/home-mobile.png`
- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/christmas/builder.png`
- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/christmas/generator.png`
- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/christmas/community.png`

**Limits**

- Overlay is Next.js-only. Static `/emblem-editor` is unchanged (no overlay).
- Default follows the **visitor** timezone, not Chicago and not the build clock.
- First client paint can add décor after hydrate (intentional static-safety).
- Lights sit over the header; clicks pass through because décor is pointer-inert.

---

## Final gates

| Check | Result |
| --- | --- |
| `next build` | OK. **158** app routes (same as B). |
| `npm run seo:audit` | **0** errors, **0** warnings. Canonical `https://www.bo2loadouts.com`. |
| Sitemap | **150** www URLs in `/sitemap.xml`. Generator, home, builder present. No non-www locs. |
| Homepage canonical | `https://www.bo2loadouts.com`. Title still class-builder targeting. |
| `npm run validate:random-class` | 10,010 OK. |
| `npm run seo:validate-builds` | 266 OK. |
| Christmas date tests | OK. |
| `npm run lint` | **251** problems (18 errors, 233 warnings) — Milestone A/B baseline. Not a clean gate. |
| Auth/Supabase/community | No files changed. |
| Desktop + mobile | Overlay verified at 1280×800 and 390×844. |

## Stop

Awaiting **final release approval**. No push, merge, or deploy from this checkout.
