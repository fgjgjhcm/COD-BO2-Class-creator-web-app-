# Milestone A report — BO2 Loadouts SEO

**Checkout:** `/workspace` on branch `cursor/phase-2-growth-5a66` at `e2ef75d` (`Reinforce SEO around class builder, modes, and loadout hubs.`).  
**Live site (before):** https://www.bo2loadouts.com (this SHA).  
**After:** local `next start` at `http://127.0.0.1:3000` of this working tree (not deployed).  
**Date:** Sunday, December 6, 2026 (America/Chicago).  
**Scope:** Milestone A only. No URL changes, no deploy, no push, no Supabase/auth/RLS/community/data edits.

This pass unique-ifies titles, descriptions, and on-page copy for the pages that already rank or have clear query demand, without retargeting the homepage or inventing gun stats.

---

## What changed (short)

| URL | Title / description | H1 | Canonical | What else |
| --- | --- | --- | --- | --- |
| `/loadouts/best-classes` | Rewritten (AN-94, MSMC, Type 25) | Unchanged | Unchanged www | Extra FAQ about Open in Class Builder |
| `/zombies` | Map names in title/description | Unchanged | Unchanged www | Links to best-classes + builder; WebPage JSON-LD |
| `/guide/pick-10` | Rewritten (point costs / examples) | Unchanged | Unchanged www | FAQ + FAQPage JSON-LD; best-classes link |
| `/weapons/scar_h` | Unique title/description | Unique H1 | Unchanged www | JSON-LD `name` follows new H1 |
| `/weapons/an_94` | Unique title/description | Unique H1 | Unchanged www | JSON-LD `name` follows new H1 |
| `/perks` | Unique title/description + page OG | Unchanged | Unchanged www | Richer copy, perk blurbs, Greed wildcard links |
| `/builder` | **Unchanged** (Create-a-Class targeting kept) | Unchanged | Unchanged www | Visible FAQ only; WebApplication JSON-LD kept |
| `/emblem-editor` | New title/description/OG/Twitter/JSON-LD | n/a | Unchanged www | Viewport meta; no Next route added |
| `/` | **Unchanged** | Unchanged | Unchanged www | Not edited |

Other weapon pages (control: `/weapons/mtar`) still use the generic title helper. Perk **detail** URLs (`/perks/[id]`) were not edited.

---

## Stash `stash@{0}` (read-only; never applied, popped, or dropped)

`stash@{0}: On cursor/phase-2-growth-5a66: wip: preserve attributable phase-2 feature work pending approval`

**Tracked diff vs first parent (21 files, 318 insertions / 160 deletions):**

- **A-relevant (re-implemented here without stash):** `public/emblem-editor/index.html`, `src/app/(seo)/guide/pick-10/page.tsx`, `src/app/(seo)/perks/page.tsx`, `src/app/(seo)/zombies/page.tsx`, `src/app/builder/page.tsx`, `src/data/loadoutHubs.ts`, `src/lib/seo/weaponCopy.ts`
- **B (random class generator — not in this pass):** `src/app/sitemap.ts` (+`/random-class-generator`), `src/components/ClassBuilder.tsx`, `src/app/page.tsx` (homepage +2 lines), `src/app/globals.css`, `scripts/seo-audit.ts`
- **C (open recommended classes / perk builder import — not in this pass):** `src/app/(seo)/perks/[id]/page.tsx`, `src/components/seo/WeaponRecommendedClasses.tsx`, `src/lib/seo/builderHref.ts`, `src/hooks/useClassBuild.ts`, `src/lib/seo/weaponBuilds.ts`, `src/app/(seo)/loadouts/page.tsx`, `src/components/seo/SeoShell.tsx`, `scripts/validate-seo-builds.ts`
- **Noise:** `package-lock.json` (114-line deletion)

**Untracked in the stash (3rd parent):**

- `src/app/(seo)/random-class-generator/page.tsx`
- `src/components/seo/RandomClassGenerator.tsx`
- `src/lib/randomClass.ts`

**Relevance:** the stash is a mixed A+B+C snapshot. A was re-done from HEAD so those files would not pull in `/random-class-generator` links, homepage edits, or perk-detail builder CTAs. Stash remains intact for a later B/C review. Do not `stash apply`/`pop`/`drop`.

---

## Accounts, community, data (enduring safeguard)

The operator confirmed (December 6, 2026) a first **independent** community account and at least one **published loadout** on production.

Public loadouts visible at that read-only audit (do not claim which username is the operator’s):

- `/community/loadout/perfect-sniper-w74dvc`
- `/community/loadout/snd-hg9zwi`
- `/community/loadout/trick-shotting-dsr-1rbcl6`

**Safeguard (also in `docs/PROJECT_CONTEXT.md`):** do not change account creation, auth providers, session/RLS, community publish/like/save/follow, or stored loadout/emblem data unless a later brief explicitly authorizes it. This pass did not edit `src/lib/community/`, `src/lib/supabase/`, or `src/app/login`.

---

## Exact before / after metadata (every affected URL)

“Before” is live https://www.bo2loadouts.com (matches `e2ef75d`). “After” is this working tree, rendered by `next start`. Ampersands are decoded as a browser would show them. Canonical host is always `https://www.bo2loadouts.com` (no `http://`, no apex).

Twitter tags: unless listed, pages still inherit the root layout card  
`twitter:title` = `BO2 Class Builder – Black Ops 2 Pick 10 Loadout Creator`  
(preexisting; only the emblem editor gained its own Twitter tags).

### `/loadouts/best-classes`

| Field | Before (live / HEAD) | After (this tree) |
| --- | --- | --- |
| `<title>` | Best BO2 Classes – Black Ops 2 Pick 10 Loadouts \| BO2 Loadouts | Best BO2 Classes – AN-94, MSMC & Type 25 Pick 10 Loadouts \| BO2 Loadouts |
| `meta description` | Strong starting Black Ops 2 classes for pubs, objective modes, and Search & Destroy. Open each Pick 10 loadout in the class builder. | Starting Black Ops 2 classes for pubs, Search & Destroy, and objectives. AN-94, MSMC, Type 25, and MP7 Pick 10 templates — open any class in the builder. |
| H1 | Best BO2 Classes | Best BO2 Classes (unchanged) |
| Canonical | https://www.bo2loadouts.com/loadouts/best-classes | same |
| `og:title` | Best BO2 Classes – Black Ops 2 Pick 10 Loadouts | Best BO2 Classes – AN-94, MSMC & Type 25 Pick 10 Loadouts |
| `og:description` | (same as old description) | (same as new description) |
| `og:url` | https://www.bo2loadouts.com/loadouts/best-classes | same |
| Schema | BreadcrumbList; WebPage name “Best BO2 Classes”; FAQPage with 2 questions | Same types; FAQPage now has 3 questions (added “Can I open these classes in a builder?”) |

**Visible content / links:** four hub classes (All-Map Type, Close Lease, Tryhard AN, One Life Quiet) each still have **Open in Class Builder** → `/builder?c=…`. Related links still Class builder, Pick 10 guide, Weapons, Perks, All loadouts. No `/random-class-generator`. Clicking the first Open in Class Builder loaded Type 25 at 10/10.

### `/zombies`

| Field | Before | After |
| --- | --- | --- |
| `<title>` | BO2 Zombies High Round Records by Map | BO2 Zombies High Round Records – Origins, Mob, Tranzit |
| `meta description` | Black Ops 2 Zombies high-round leaderboards for Tranzit, Origins, Mob of the Dead, and more — Solo through 4-player records mirrored from Zombies World Records. | Black Ops 2 Zombies high-round records by map: Origins, Mob of the Dead, Tranzit, Buried, Die Rise, Nuketown. Solo–4 player boards from Zombies World Records — not a loadout guide. |
| H1 | BO2 Zombies High Round Records | BO2 Zombies High Round Records (unchanged) |
| Canonical | https://www.bo2loadouts.com/zombies | same |
| `og:title` | BO2 Zombies High Round Records by Map | BO2 Zombies High Round Records – Origins, Mob, Tranzit |
| `og:description` | Browse BO2 Zombies high-round records by map. Not a loadout guide — world-record style leaderboards. | Map-by-map BO2 Zombies high-round leaderboards. World-record style scores, not Zombies classes. |
| `og:url` | https://www.bo2loadouts.com/zombies | same (`SITE_URL` constant, still www) |
| Schema | none on this page | WebPage `{ name: "BO2 Zombies High Round Records", url: "https://www.bo2loadouts.com/zombies" }` |

**Visible content / links:** still ZWR map cards (Tranzit, Bus Depot, Town, Farm, Nuketown, Die Rise, Mob of the Dead, Buried, Origins). Intro now names those maps and links **Best BO2 classes** → `/loadouts/best-classes` and **Class builder** → `/builder`. Still not a Zombies loadout or Easter-egg guide.

### `/guide/pick-10`

| Field | Before | After |
| --- | --- | --- |
| `<title>` | BO2 Pick 10 System Explained + Interactive Class Builder | How BO2 Pick 10 Works – Point Costs, Wildcards & Examples |
| `meta description` | How Black Ops 2 Pick 10 works: point costs for weapons, attachments, perks, equipment, and wildcards, plus example classes and a free interactive Create-a-Class builder. | How Black Ops 2 Pick 10 works: every weapon, attachment, perk, lethal, tactical, and wildcard costs one point from a shared pool of ten. Examples and a free class builder. |
| H1 | BO2 Pick 10 Explained | BO2 Pick 10 Explained (unchanged) |
| Canonical | https://www.bo2loadouts.com/guide/pick-10 | same |
| `og:title` | BO2 Pick 10 System Explained + Interactive Class Builder | How BO2 Pick 10 Works – Point Costs, Wildcards & Examples |
| `og:description` | Learn Black Ops II Pick 10 Create-a-Class, then build and share a loadout in the free class builder. | same (unchanged) |
| `og:url` | https://www.bo2loadouts.com/guide/pick-10 | same |
| Schema | BreadcrumbList only | BreadcrumbList + FAQPage (two questions: every item costs a point; leaving points unspent) |

**Visible content / links:** existing builder CTA, weapons/attachments/perks/equipment/wildcards, SnD/Dom/TDM examples. Added **best classes** → `/loadouts/best-classes` next to featured loadouts. Visible FAQ matching the JSON-LD. No random-generator URL.

### `/weapons/scar_h`

| Field | Before | After |
| --- | --- | --- |
| `<title>` | Best SCAR-H Class BO2 – Attachments & Loadouts \| BO2 Loadouts | SCAR-H BO2 Class – Best Attachments & Objective Loadouts \| BO2 Loadouts |
| `meta description` | Best SCAR-H class for Black Ops 2: assault rifles attachments, Pick 10 loadout ideas, perk pairings, and a class builder link with SCAR-H ready to equip. | SCAR-H class for Black Ops 2: hard-hitting AR attachments, objective perk pairings, and Pick 10 loadouts you can open in the class builder. No invented damage numbers. |
| H1 | SCAR-H BO2 – Best Class & Attachments | SCAR-H BO2 – Best Class, Attachments & Perks |
| Canonical | https://www.bo2loadouts.com/weapons/scar_h | same |
| `og:title` | Best SCAR-H Class BO2 – Attachments & Loadouts | SCAR-H BO2 Class – Best Attachments & Objective Loadouts |
| `og:description` | (same as old description) | (same as new description) |
| `og:url` | https://www.bo2loadouts.com/weapons/scar_h | same |
| WebPage JSON-LD `name` | SCAR-H BO2 – Best Class & Attachments | SCAR-H BO2 – Best Class, Attachments & Perks |
| WebPage JSON-LD `url` | https://www.bo2loadouts.com/weapons/scar_h | same |

**Visible content / links:** “Build a SCAR-H class” / “Open SCAR-H in class builder” still `?c=` into `/builder`. Six recommended classes still **Open in Class Builder**. Related hubs: Team Deathmatch, Domination, Best BO2 classes. Targeting unchanged (weapon class + builder import). No fake TTK.

### `/weapons/an_94`

| Field | Before | After |
| --- | --- | --- |
| `<title>` | Best AN-94 Class BO2 – Attachments & Loadouts \| BO2 Loadouts | AN-94 BO2 Class – Best Attachments, Perks & Tryhard Loadouts \| BO2 Loadouts |
| `meta description` | Best AN-94 class for Black Ops 2: assault rifles attachments, Pick 10 loadout ideas, perk pairings, and a class builder link with AN-94 ready to equip. | AN-94 class for Black Ops 2: tryhard AR attachments, perk pairings, and Pick 10 templates you can open in the class builder. Grounded in Create-a-Class options, not fake TTK. |
| H1 | AN-94 BO2 – Best Class & Attachments | AN-94 BO2 – Best Class, Attachments & Perks |
| Canonical | https://www.bo2loadouts.com/weapons/an_94 | same |
| `og:title` | Best AN-94 Class BO2 – Attachments & Loadouts | AN-94 BO2 Class – Best Attachments, Perks & Tryhard Loadouts |
| `og:description` | (same as old description) | (same as new description) |
| `og:url` | https://www.bo2loadouts.com/weapons/an_94 | same |
| WebPage JSON-LD `name` | AN-94 BO2 – Best Class & Attachments | AN-94 BO2 – Best Class, Attachments & Perks |
| WebPage JSON-LD `url` | https://www.bo2loadouts.com/weapons/an_94 | same |

**Visible content / links:** same builder CTAs and six recommended classes with Open in Class Builder. Related links include Best BO2 classes. Weapon cards still omit wildcard chips (preexisting; Milestone C, not this pass).

### `/perks`

| Field | Before | After |
| --- | --- | --- |
| `<title>` | BO2 Perks \| BO2 Loadouts | BO2 Perks List – Perk 1, 2 & 3 for Pick 10 Create-a-Class |
| `meta description` | Black Ops II Perk 1, Perk 2, and Perk 3 list for the Pick 10 Create-a-Class builder. | Black Ops 2 perks by tier: Lightweight, Ghost, Toughness, Scavenger, Dexterity, Dead Silence, and the rest of Perk 1–3. Each perk costs one Pick 10 point. |
| H1 | BO2 Perks | BO2 Perks (unchanged) |
| Canonical | https://www.bo2loadouts.com/perks | same |
| `og:title` | **Fell back to homepage:** BO2 Class Builder – Black Ops 2 Pick 10 Loadout Creator | BO2 Perks List – Perk 1, 2 & 3 |
| `og:description` | **Fell back to homepage** default description | Every Black Ops II Create-a-Class perk, grouped by tier, with class builder links. |
| `og:url` | **Fell back to** https://www.bo2loadouts.com | https://www.bo2loadouts.com/perks |
| Schema | none | none (copy-only; no new JSON-LD) |

Note: before used the layout `title.template`, so the document title ended with `| BO2 Loadouts`. After uses `title.absolute`, so that suffix is gone on purpose.

**Visible content / links:** section titles now “Perk 1 — movement, streaks, UAV”, “Perk 2 — flinch, ammo, swaps”, “Perk 3 — sprint-out, silence, equipment”. Each perk tile shows its in-game description (e.g. Lightweight: “Move faster.”). Lead links to `/builder` and `/loadouts/best-classes`. New block links `/wildcards/perk1_greed`, `/wildcards/perk2_greed`, `/wildcards/perk3_greed`, and `/guide/pick-10`. Perk **detail** pages (`/perks/lightweight`, etc.) were not changed.

### `/builder` (metadata retained; FAQ copy only)

| Field | Before | After |
| --- | --- | --- |
| `<title>` | BO2 Create-a-Class Simulator – Interactive Pick 10 Class Builder Tool | **same** |
| `meta description` | Open the interactive BO2 Create-a-Class tool. Spend Pick 10 points on weapons, attachments, perks, equipment, and wildcards, then share a ?c= loadout link. | **same** |
| H1 | Black Ops 2 Class Builder | **same** |
| Canonical | https://www.bo2loadouts.com/builder | **same** |
| `og:title` | BO2 Create-a-Class Simulator – Interactive Pick 10 Tool | **same** |
| `og:description` | Live Black Ops II Pick 10 Create-a-Class tool with shareable class deep links. | **same** |
| `og:url` | https://www.bo2loadouts.com/builder | **same** |
| Schema | WebApplication name “Black Ops 2 Class Builder”, url `https://www.bo2loadouts.com/builder`, free Offer | **same** |

**Visible content:** added FAQ “Is this a BO2 Create-a-Class simulator?” and “How do I load a recommended class?” (points at Open in Class Builder / `?c=`). Existing links to Pick 10 guide, weapons, perks, attachments, equipment, Search & Destroy, Team Deathmatch, Headquarters. No Random control and no `/random-class-generator` (those live only in the stash).

### `/emblem-editor`

This is static `public/emblem-editor/index.html`. Canonical path is still `https://www.bo2loadouts.com/emblem-editor` (no trailing slash).

| Field | Before (live 200) | After (file; local via `/emblem-editor/index.html`) |
| --- | --- | --- |
| `<title>` | BO2 Emblem Editor \| Black Ops 2 Create-an-Emblem | BO2 Emblem Editor – Free Black Ops 2 Create-an-Emblem Tool |
| `meta description` | Free Black Ops 2 emblem editor — build playercard emblems, SAVE codes, and share them on bo2loadouts.com. | Free BO2 emblem editor. Build Black Ops 2 playercard emblems in the browser, export SAVE codes, and share them on bo2loadouts.com. |
| Viewport | missing | `width=device-width, initial-scale=1` |
| Canonical | https://www.bo2loadouts.com/emblem-editor | **same** |
| `og:type` | missing | website |
| `og:title` | BO2 Emblem Editor | BO2 Emblem Editor – Free Create-an-Emblem Tool |
| `og:description` | Create Black Ops II playercard emblems and export SAVE codes. | **same** |
| `og:url` | https://www.bo2loadouts.com/emblem-editor | **same** |
| `twitter:card` / title / description | missing | `summary` / `BO2 Emblem Editor` / `Free Black Ops 2 emblem editor with SAVE codes.` |
| Schema | none | WebApplication name “BO2 Emblem Editor”, url `https://www.bo2loadouts.com/emblem-editor`, free Offer |

**Local vs production routing (documented only, not “fixed”):**

| Request | Local `next start` | Live Vercel |
| --- | --- | --- |
| `/emblem-editor` | **404** (App 404 page; header/footer “Emblems” hits this locally) | **200** static HTML |
| `/emblem-editor/` | **308** → `/emblem-editor` | **308** → `/emblem-editor` |
| `/emblem-editor/index.html` | **200** (new `<head>` verified) | 200 (file exists) |

Do not add `src/app/emblem-editor/page.tsx` without a redirect plan (historical trailing-slash loop). Editor UI on desktop is the familiar canvas/SAVE/LOAD chrome. At 390×844 the canvas is small (~116px) — preexisting static layout, not changed in A.

### `/` homepage (reviewed, not edited)

| Field | Before | After |
| --- | --- | --- |
| `<title>` | Black Ops 2 Class Builder – BO2 Pick 10 Loadout Creator \| bo2loadouts.com | **same** |
| `meta description` | Free Black Ops 2 class builder and Create-a-Class simulator. Build Pick 10 loadouts, then open Search & Destroy, TDM, Headquarters, and more BO2 classes. | **same** |
| H1 (visible) | bo2loadouts.com | **same** |
| Canonical | https://www.bo2loadouts.com | **same** |
| `og:title` | Black Ops 2 Class Builder – BO2 Pick 10 Loadout Creator | **same** |
| `og:description` | Build and share Black Ops II Create-a-Class loadouts with a live Pick 10 allocator. | **same** |
| `og:url` | https://www.bo2loadouts.com | **same** |

Hero still: class builder for Pick 10 Create-a-Class. CTAs: Open Class Builder → `/builder`, How Pick 10 works → `/guide/pick-10`. `src/app/page.tsx` and `src/app/layout.tsx` have **empty** diffs.

### Control URL `/weapons/mtar` (not in Milestone A; confirms override scope)

Still `Best MTAR Class BO2 – Attachments & Loadouts | BO2 Loadouts`, generic AR description, H1 `MTAR BO2 – Best Class & Attachments`. Only `scar_h` and `an_94` use `WEAPON_SEO_OVERRIDES`.

---

## Canonical, sitemap, robots

- `SITE_URL` remains `https://www.bo2loadouts.com` (`src/lib/site.ts`). `metadataBase` uses that host.
- Local `/sitemap.xml`: **149** `<loc>` values, **all** `https://www.bo2loadouts.com…`, no `http://`, no apex, no `/random-class-generator`. Includes `/`, `/builder`, `/loadouts/best-classes`, `/zombies`, `/guide/pick-10`, `/weapons/scar_h`, `/weapons/an_94`, `/perks`, `/emblem-editor`.
- Live sitemap: same count (149), same www-only host.
- `/robots.txt` local and live: allow `/`, disallow `/login` and `/easter-eggs`, sitemap `https://www.bo2loadouts.com/sitemap.xml`.
- No sitemap or robots file edits in this pass.

---

## Live permanent redirects (read-only; unchanged)

Probed December 6, 2026 against production:

| Request | Status | Location |
| --- | --- | --- |
| `https://bo2loadouts.com/` | **308** | `https://www.bo2loadouts.com/` |
| `http://www.bo2loadouts.com/` | **308** | `https://www.bo2loadouts.com/` |
| `http://bo2loadouts.com/` | **308** | `https://bo2loadouts.com/` (then www on the next hop) |
| `https://www.bo2loadouts.com/home` | **308** | `/` |
| `https://www.bo2loadouts.com/emblem-editor/` | **308** | `/emblem-editor` |
| `https://www.bo2loadouts.com/editor` | **307** | `/emblem-editor` |
| `https://www.bo2loadouts.com/?c=test` | **307** | `/builder?c=test` |

Local `next start` matches `/home` 308 `/`, `/editor` 307 `/emblem-editor`, `/?c=abc` 307 `/builder?c=abc`. Apex host rewrite is Vercel-only (`vercel.json`). None of these rules were edited.

---

## Files touched

**Code (working tree vs `e2ef75d`):**

- `public/emblem-editor/index.html`
- `src/app/(seo)/guide/pick-10/page.tsx`
- `src/app/(seo)/perks/page.tsx`
- `src/app/(seo)/zombies/page.tsx`
- `src/app/builder/page.tsx`
- `src/data/loadoutHubs.ts`
- `src/lib/seo/weaponCopy.ts`

**Docs:**

- `docs/PROJECT_CONTEXT.md` — preserved onboarding context; added account/community safeguard, local emblem routing, Milestone A pointer
- `docs/MILESTONE_A_REPORT.md` — this report

Not touched: homepage, sitemap, robots, `next.config.ts`, `vercel.json`, community/supabase/login, perk detail pages, ClassBuilder Random, `src/lib/pick10.ts` / share encoding.

---

## Tests and verification

| Check | Result |
| --- | --- |
| `npm run build` | OK. 157 app routes. No `/random-class-generator`. |
| `npm run seo:validate-builds` | OK (featured + hub classes ≤ 10/10). |
| `npm run seo:audit` | 0 errors, 0 warnings. Canonical host `https://www.bo2loadouts.com`. |
| `npm run lint` vs `/tmp/lint-baseline.txt` | **Identical:** 251 problems (18 errors, 233 warnings); same file set. No new or “fixed” lint. Exit code 1 is preexisting (emblem-editor JS + App Router rules). |
| Rendered HTML (curl on `next start`) | Titles, descriptions, canonicals, OG, JSON-LD, H1s as tabulated above. |
| Browser, desktop 1280×800 and mobile 390×844 | Homepage still class-builder; best-classes Open in Class Builder works; zombies / pick-10 / SCAR-H / AN-94 / perks / builder FAQ visible; no `/random-class-generator` links; no horizontal overflow. Local `/emblem-editor` 404 as documented; `/emblem-editor/index.html` loads. |

---

## Risks

- Title rewrites on `/loadouts/best-classes`, `/zombies`, `/guide/pick-10`, `/weapons/scar_h`, `/perks` can move CTR/position in either direction for a few crawls. `/` and `/builder` titles were left alone for that reason.
- `/perks` no longer uses `| BO2 Loadouts` in the document title (absolute title). Snippets will look different.
- `/perks` Open Graph used to leak the **homepage** title/url; that is now page-specific (an improvement, but a snippet change).
- Most SEO pages still inherit the homepage Twitter title (preexisting). Only the emblem editor sets Twitter tags. Not expanded in A.
- Weapon recommended-class cards still hide wildcard chips and can show raw variant labels (`LONG_RANGE`) — preexisting, Milestone C.
- Local `/emblem-editor` 404 remains; production is fine. Header “Emblems” is a local-dev-only miss.
- Stash `stash@{0}` still holds B/C. Applying it would re-mix homepage/sitemap/perk-detail changes on top of this A work.

---

## Milestone B recommendation (do not implement in this pass)

Add a **new** URL `/random-class-generator` (H1/schema: random class generator, not class builder) that reuses `src/lib/pick10.ts` + weapon/attachment catalogs, then `encodeBuild` into `/builder?c=`. Do **not** retarget `/` or `/builder`. Do **not** `stash pop`: the stash mixes A (already done), a homepage edit, sitemap, ClassBuilder Random, and C. Rebuild B cleanly from this tree, using the stash only as a read-only reference.

Stop after A: no B, no C, no PR, no deploy, no push.
