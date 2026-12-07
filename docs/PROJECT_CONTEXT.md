# BO2 Loadouts — project context

Live site: https://www.bo2loadouts.com  
Canonical host: `https://www.bo2loadouts.com` (apex 308s to www). Do not emit `http://` or non-www absolute URLs.

Fan-made **Call of Duty: Black Ops II** Pick 10 Create-a-Class tool. Not affiliated with Activision or Treyarch. No ads.

Baseline documented here is `origin/main` at `e2ef75d` (“Reinforce SEO around class builder, modes, and loadout hubs.”).

## Product

Players build, save (five local slots), share (`?c=`), and optionally publish Pick 10 classes. SEO pages cover weapons, attachments, perks, equipment, wildcards, mode/playstyle loadouts, a Pick 10 guide, community posts, a static emblem editor, and Zombies high-round boards (ZWR mirror — not Zombies loadouts).

- `/` is the marketing hub targeting **Black Ops 2 class builder**. Do not rewrite its title or primary targeting.
- `/builder` is the interactive Create-a-Class simulator.
- `/random-class-generator` rolls a legal Pick 10 class (this checkout, Milestone B). H1/schema stay “random class generator”, not “class builder”.

## Stack

- Next.js **16.3.0** App Router, React **19**, TypeScript, Tailwind **4**
- `src/proxy.ts` (not `middleware.ts`) for host canonicalization + optional Supabase session
- Vercel (`vercel.json` apex → www)
- Optional Supabase for community. Env **names only**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (read in `src/lib/supabase/env.ts`). No `.env*` in the repo. Community no-ops when unset.
- Scripts: `dev`, `build`, `start`, `lint`, `seo:audit`, `seo:audit-urls`, `seo:audit-weapons`, `seo:validate-builds`, `validate:random-class`. No Jest. Typecheck via `next build` (generated `LayoutProps`) or `npx tsc --noEmit` after a build.
- Read `node_modules/next/dist/docs/` before writing Next code (typed routes, `params: Promise<…>`, `proxy.ts`).
- Vercel Web Analytics (Hobby / free): `@vercel/analytics`, mounted once from the root App Router layout via `src/components/VercelAnalytics.tsx` (`Analytics` from `@vercel/analytics/next`). URL sanitizer: `src/lib/analytics.ts`. No Speed Insights. No extra paid Vercel products.

## Vercel Web Analytics

Free Web Analytics only. Do not enable Speed Insights, Web Analytics Plus, or other paid add-ons.

**Code:** `VercelAnalytics` in root `src/app/layout.tsx` tracks initial pageviews and App Router client-side navigations. `beforeSend` lives in a client component because a Server Component layout cannot pass a function into `Analytics`.

**URL sanitization** (`src/lib/analytics.ts`) before events leave the browser:

- Drops encoded class configs (`?c=`), community loadout ids (`?community=`), login `next`/`claim`, OAuth/auth (`code`, `state`, `token*`, `error*`), and PII-ish keys (`email`, `username`, `q`, …).
- Strips URL hashes.
- Rewrites `/community/user/:name` → `/community/user/[username]`.
- Leaves public path slugs and harmless flags (`publish`, `remix`, `sort`, `page`).

**CSP / production:** `next.config.ts`, `vercel.json`, and `src/proxy.ts` do not set a Content-Security-Policy. Compatible as-is. Production loads `/_vercel/insights/script.js` (same origin). Dev loads `https://va.vercel-scripts.com/v1/script.debug.js`. If a CSP is added later, allow those script sources and the insights `connect-src` endpoints. No new env vars.

**Dashboard (required for data):** In the Vercel project → **Analytics** → enable **Web Analytics** on the Hobby plan. Deploy this change after enabling (or enable, then redeploy). The package no-ops until Web Analytics is enabled. No dashboard env vars or DSN.

## Layout (source of truth)

```
src/app/page.tsx                 Homepage (leave targeting)
src/app/builder/page.tsx         Interactive Create-a-Class
src/app/layout.tsx               Root metadata, fonts, loading/sound/EE, Vercel Analytics
src/app/(seo)/                   SeoShell: loadouts, weapons, perks, …
src/app/sitemap.ts / robots.ts
src/components/ClassBuilder*.tsx Builder UI
src/components/seo/              SeoShell, ClassBuildCard, WeaponRecommendedClasses, …
src/data/                        weapons, attachments, perks, equipment, wildcards,
                                 featuredLoadouts, loadoutHubs, modePageContent
src/lib/pick10.ts                Point budget, wildcards, sanitizeBuild
src/lib/randomClass.ts           Legal random generator (category / secondary-only / full-10)
src/lib/classLegality.ts         Independent Pick 10 legality checks
src/lib/share.ts                 encodeBuild / decodeBuild (`?c=`)
src/lib/seo/builderHref.ts       getBuilderHrefForBuild
src/hooks/useClassBuild.ts       Client state, localStorage, URL import
public/emblem-editor/            Static self-hosted emblem editor
public/images/                   Item art
```

Path alias: `@/*` → `src/*`.

## Routes

| Path | Role |
| --- | --- |
| `/` | Marketing homepage. Class-builder targeting — **do not retarget**. |
| `/builder` | Interactive Pick 10. Imports `?c=`, `?community=`, `?remix=`, `?publish=`. |
| `/loadouts`, `/loadouts/[slug]` | Featured classes or hubs (`best-classes`, `nuketown`, `sniper`, `rushing`, `stealth`) |
| `/weapons`, `/weapons/[id]` | Arsenal + recommended classes |
| `/attachments`, `/perks`, `/equipment`, `/wildcards` + `[id]` | Reference |
| `/guide/pick-10` | Pick 10 explainer |
| `/random-class-generator` | Random legal Pick 10 class; `?c=` into `/builder` |
| `/community` (+ loadout/emblem/user) | Optional Supabase social |
| `/emblem-editor` | Static HTML under `public/emblem-editor` (no Next page) |
| `/zombies`, `/zombies/[map]` | High-round records, `revalidate = 3600` |
| `/about`, `/login`, `/easter-eggs` | About; auth; robots-disallowed EE |

Redirects (`next.config.ts`): `/home` → `/`; `/?c=` → `/builder`; `/editor` → `/emblem-editor`.

## Pick 10 and share encoding

- Budget **10**. Each weapon, attachment, perk, lethal, tactical, and wildcard costs 1.
- Wildcards: Primary/Secondary Gunfighter, Overkill, Perk 1/2/3 Greed, Danger Close, Tactician (Tactician ⊥ Danger Close).
- `defineBuild()` in `src/data/featuredLoadouts.ts` sanitizes and throws if over 10.
- Share format: `?c=` base64url JSON (`src/lib/share.ts`). Hydration priority in `useClassBuild`: community id > `?c=` > localStorage.
- Do not invent TTK, damage, or win rates. Weapon copy is playstyle language (`src/lib/seo/weaponCopy.ts`).

## SEO / builder-import / randomization — exact paths

**SEO metadata (Phase 2 milestone A targets on main):**

- Best classes hub: `src/data/loadoutHubs.ts` (`slug: "best-classes"`) rendered by `src/app/(seo)/loadouts/[slug]/page.tsx`
- Zombies hub: `src/app/(seo)/zombies/page.tsx`
- Pick 10 guide: `src/app/(seo)/guide/pick-10/page.tsx`
- SCAR-H / AN-94 (generic title helper): `src/lib/seo/weaponCopy.ts` → `src/app/(seo)/weapons/[id]/page.tsx`
- Perks index: `src/app/(seo)/perks/page.tsx`; perk detail: `src/app/(seo)/perks/[id]/page.tsx`
- Class builder: `src/app/builder/page.tsx`
- Emblem editor `<head>`: `public/emblem-editor/index.html` (not App Router)
- Homepage (do not retarget): `src/app/page.tsx`, root `src/app/layout.tsx`
- Canonical/sitemap: `src/lib/site.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `scripts/seo-audit.ts`

**Builder import (this checkout — perk featured + weapon wildcard costs):**

- Encode helper: `src/lib/seo/builderHref.ts` (`getBuilderHrefForBuild`, `getPerkBuilderHref`, `getPerkSeedBuild`)
- Featured helper: `src/data/featuredLoadouts.ts` (`getBuilderHref`, `getAbsoluteBuilderHref`)
- Hub/mode cards: `src/components/seo/ClassBuildCard.tsx` (“Open in Class Builder” + Pick 10 total)
- Weapon cards: `src/components/seo/WeaponRecommendedClasses.tsx` + `src/lib/seo/weaponBuilds.ts` (wildcard chips, human variant labels, Pick 10 total including wildcard costs)
- Perk detail: `src/app/(seo)/perks/[id]/page.tsx` — hero `?c=` seed + featured ClassBuildCards
- Loadout index builder links: `src/app/(seo)/loadouts/page.tsx`
- Featured non-hub hero: `src/app/(seo)/loadouts/[slug]/page.tsx`
- Community: `src/app/(seo)/community/loadout/[slug]/page.tsx` (`/builder?community=`) — **not edited this checkout**
- Import consumer: `src/hooks/useClassBuild.ts` (`readBuildFromSearchParams`)
- Harness: `npm run seo:validate-builds` roundtrips displayed `countUsedPoints` vs `?c=` encode/decode for featured, hubs, modes, weapon cards, and perk featured/seed classes

**Randomization (milestone B — this checkout):**

- Library: `src/lib/randomClass.ts` (`generateRandomClass`) + `src/lib/classLegality.ts`
- Landing: `src/app/(seo)/random-class-generator/page.tsx` + `src/components/seo/RandomClassGenerator.tsx`
- Options: weapon category, secondary-only, exact 10/10
- Generated wildcards must be **functionally utilized** (`collectUnutilizedWildcardIssues`). Exact 10/10 may add a utilized wildcard before leftover 1-point slots strand the remainder.
- Share: existing `encodeBuild` / `/builder?c=`
- Community: manual only (open builder, then Post to Community)
- Harness: `npm run validate:random-class` (≥10k mixed samples, unused-wildcard fixtures)
- Builder chrome has a **link** to the generator, not a Random Class board button

## Visual identity

Dark BO2-inspired UI: orange `--accent`, Saira Extra Condensed + Saira Condensed, uppercase chrome. Preserve it. Traffic is ~70% mobile.

## Business / SEO (GSC Sep 5–Dec 5 2026, export Dec 6)

Site: 367 clicks, 14,288 impressions, 2.57% CTR, ~70% mobile.

| Page | Clicks | Impr | CTR | Pos |
| --- | ---: | ---: | ---: | ---: |
| `/` | 212 | 1264 | 16.77% | 5.37 |
| `/loadouts/search-and-destroy` | 35 | 1005 | 3.48% | 6.42 |
| `/loadouts/best-classes` | 19 | 1386 | 1.37% | 10.74 |
| `/builder` | 15 | 256 | 5.86% | 8.95 |
| `/emblem-editor` | 12 | 188 | 6.38% | 15.57 |
| `/guide/pick-10` | 8 | 668 | 1.20% | 7.62 |
| `/zombies` | 7 | 1385 | 0.51% | 8.30 |
| `/loadouts/team-deathmatch` | 5 | 192 | 2.60% | 6.31 |
| `/weapons/mtar` | 5 | 160 | 3.12% | 7.56 |
| `/weapons/scar_h` | 3 | 525 | 0.57% | 8.97 |

Queries with no dedicated landing: **random class generator bo2**, bo2 class generator, bo2 random class generator (high impressions, decent CTR). Do not cannibalize `/` or `/builder` if that landing is added — H1/schema should stay “random class generator”, not “class builder”.

## Decisions

1. Preserve ranking URLs. New features get new paths.
2. Data-driven classes. UI reads `src/data/*`; Pick 10 is shared.
3. Safe SEO: unique titles, no stuffing, no fake stats, no ads.
4. Emblem editor stays static under `public/` (Vercel trailing-slash history). Do not add `src/app/emblem-editor/page.tsx` without a redirect plan. Local `next start` 404s `/emblem-editor` but serves `/emblem-editor/index.html`; Vercel serves `/emblem-editor`.
5. `/zombies` is leaderboards, not a Zombies class/EE guide.
6. Share format is `?c=` — reuse it for “Open in Class Builder”.
7. No production deploy/merge without explicit approval. No paid infra, extra auth products, or new DBs without approval. Existing community/Supabase stays.
8. **Accounts / auth / community / data safeguard.** The operator confirmed (2026-12-06) an independent community account and at least one published loadout on production. Public examples visible at that audit: `/community/loadout/perfect-sniper-w74dvc`, `/community/loadout/snd-hg9zwi`, `/community/loadout/trick-shotting-dsr-1rbcl6`. Do not change account creation, auth providers, session/RLS, community publish/like/save/follow, or stored loadout/emblem data unless a later brief explicitly authorizes it. SEO work must not edit `src/lib/community/`, `src/lib/supabase/`, or `src/app/login`.
9. **Local emblem routing (document only).** `public/emblem-editor/index.html` is the file. Vercel serves `/emblem-editor` as that HTML. Local `next start` 404s `/emblem-editor` and `/emblem-editor/` (308 → `/emblem-editor`) but 200s `/emblem-editor/index.html`. Do not add `src/app/emblem-editor/page.tsx` without a redirect plan (historical trailing-slash loop). Production `/emblem-editor/` 308s to `/emblem-editor`. `/editor` is a 307 to `/emblem-editor`.

## Baseline checks (this checkout)

- `npm run seo:validate-builds` — OK, 266 loadouts; displayed Pick 10 totals match `?c=` imports (featured, hubs, modes, weapon cards, perk featured + seeds).
- `npm run validate:random-class` — OK, 10,010 samples (22×455); unused-wildcard fixtures + utilized positives.
- `npx tsx --tsconfig tsconfig.json scripts/validate-christmas.ts` — OK (Dec 1–Jan 2 inclusive, annual, preference override).
- `npm run seo:audit` — 0 errors, 0 warnings. Sitemap 150 www URLs. Canonical host `https://www.bo2loadouts.com`.
- `next build` — succeeds (158 app routes, including `/random-class-generator`). Overlay is client-only; SSG HTML has no holiday DOM.
- `npm run lint` — 251 problems (18 errors, 233 warnings); same baseline as Milestone A/B. Not a clean gate.
- `npx tsc --noEmit` — needs `.next` types (`LayoutProps`); passes as part of `next build`.
- Holiday overlay browser checks (local): toggle persist, brand click-through, no horizontal overflow, SSR has no overlay (no hydration mismatch).

## Milestone A (SEO, this checkout)

Unique titles/descriptions/H1/OG on `/loadouts/best-classes`, `/zombies`, `/guide/pick-10`, `/weapons/scar_h`, `/weapons/an_94`, `/perks`. Homepage targeting unchanged. `/builder` title/canonical retained; FAQ copy only. Emblem editor `<head>` improved; URL unchanged. See `docs/MILESTONE_A_REPORT.md`.

## Milestone B (random class generator, this checkout)

Dedicated `/random-class-generator` with unique metadata, www canonical, sitemap entry, and crawlable explanations. Shared legal generator uses `src/data/*` + `src/lib/pick10.ts`. Homepage/builder targeting unchanged; links added. See `docs/MILESTONE_B_REPORT.md`.

## Tasks 1–3 on this checkout (release candidate, not deployed)

Local commits only (no push/merge/deploy). `stash@{0}` untouched. See `docs/RELEASE_CANDIDATE_REPORT.md`.

1. **Utilized wildcards** — generated wildcards must fill the extra slot they unlock.
2. **Perk Open in Class Builder + weapon wildcard costs** — perk featured/`?c=` seed; weapon cards show wildcard chips and Pick 10 totals that match imports.
3. **Christmas overlay only** — CSS/SVG, pointer-inert, reduced-motion, Dec 1–Jan 2 local default, persisted toggle. No underlying layout/content/asset restyle.

**Holiday overlay paths:** `src/lib/christmas.ts`, `src/components/ChristmasOverlay.tsx`, `src/app/christmas.css`, mounted from `src/app/layout.tsx`. Comparison stills: `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/christmas/`. Photographic rework lives on `cursor/christmas-decor-rework-5a66` / PR #2 (`bf952a9`) — not production until approved.

## Phase 2.1 (site-wide polish, this checkout)

Local commits on `cursor/phase-2-1-polish-5a66` (branched from the Christmas photographic overlay so décor is preserved). **No push/merge/deploy** until review. `stash@{0}` untouched. No auth/Supabase/schema/user-data changes.

- Public copy: visible `?c=` / “deep link” / search-intent notes removed from rendered UX. Encoder and Open in Class Builder hrefs still use `?c=`.
- Builder intro: first sentence kept; “shareable link” is an inline orange control that copies `buildShareUrl` for the live class (`src/components/BuilderExperience.tsx` + `copyTextToClipboard` in `src/lib/share.ts`).
- Gameplay: Skorpion / rush “sliding” language removed. Ballista Slide **name** kept.
- Recommended classes: under-spent hub/mode/featured/templates filled only where the extra point matched the identity; leftover 9/10 called out on the card. Community loadouts not edited.
- Zombies: live vs cached + last-checked timestamp (`src/components/seo/ZombiesFreshness.tsx`).
- Discoverability: Random class CTA on `/`, About, loadouts hub row. Homepage H1/targeting unchanged.
- Report: `docs/PHASE_2_1_QA_REPORT.md`. Stills: `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/phase-2-1-qa/`.

## Roadmap (audit only — do not implement from this list)

- Re-check CTR after any title work on best-classes, zombies, pick-10, SCAR-H, AN-94, perks, builder, emblem editor.
- Dedicated `/random-class-generator` shipped in this checkout; keep `/` and `/builder` targeting if the landing is iterated.
- Builder-import gaps (perk featured classes, weapon wildcard chips) closed in this checkout.
- `/zombies` intent mismatch vs “bo2 zombies” — a Zombies loadout/EE guide would be a **new** URL, not a retitle of the leaderboard.
- Unique titles only for weapons with real GSC volume; no invented damage charts.
- OG images; Core Web Vitals on mobile; emblem editor Next wrap only with a redirect plan.
- Out of scope without approval: ads, affiliates, paid unlocks, new auth/DB, homepage retarget, architecture rewrite of Pick 10/share/emblem editor.
