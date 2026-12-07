# Milestone B report — BO2 random class generator

**Checkout:** `/workspace` on `cursor/phase-2-growth-5a66`.  
**Parent commit (Milestone A):** `056c94b`. This report is the separate Milestone B commit on top of A.  
**Stash:** `stash@{0}` was not applied, popped, or dropped.  
**Date:** Sunday, December 6, 2026 (America/Chicago).  
**Not done:** push, deploy, PR, Milestone C, Supabase/auth/publish/RLS/data changes, homepage or builder retargeting.

Live production is unchanged. Local `next start` at `http://127.0.0.1:3000`.

---

## What shipped

A dedicated **`/random-class-generator`** landing. It rolls a **legal** Black Ops 2 Pick 10 class from the same catalogs and allocator as the builder (`src/data/*` + `src/lib/pick10.ts`), then opens or shares it with the existing **`?c=`** encoding.

H1 and schema say **random class generator**, not class builder. `/` and `/builder` titles are unchanged.

### Options (all practical combinations)

| Control | Effect |
| --- | --- |
| Weapon category | Any, or a catalog category. Standard rolls filter the **primary**. Secondary-only rolls filter the **true secondary** (pistol / launcher / special). |
| Secondary only | No primary. No Overkill. Pistols, launchers, Crossbow, or Ballistic Knife. |
| Always spend 10/10 | Exact **10/10**. Off still stays at or under ten (typical 6–9). Default on. |

One-tap **Roll random class** (sticky, 48px tall). Result uses **Open in Class Builder** (`/builder?c=…`) and **Copy builder share link**. Publishing is **manual**: open the builder, then Post to Community. This page does not create accounts or publish.

---

## Page metadata (`/random-class-generator`)

Rendered local `next start` (decoded):

| Field | Value |
| --- | --- |
| `<title>` | BO2 Random Class Generator – Black Ops 2 Pick 10 Loadouts |
| `meta description` | Free BO2 random class generator. Roll a legal Black Ops 2 Pick 10 loadout — weapons, attachments, perks, equipment, and wildcards — then open it in the class builder with a ?c= link. |
| H1 | BO2 Random Class Generator |
| Canonical | https://www.bo2loadouts.com/random-class-generator |
| `og:title` | BO2 Random Class Generator |
| `og:url` | https://www.bo2loadouts.com/random-class-generator |
| Schema | WebApplication name “BO2 Random Class Generator”; FAQPage; BreadcrumbList |

Homepage (unchanged targeting): title still `Black Ops 2 Class Builder – BO2 Pick 10 Loadout Creator | bo2loadouts.com`, canonical `https://www.bo2loadouts.com`. Featured-mode line and footer now link to the generator; hero CTA remains Open Class Builder.

Builder (unchanged targeting): title still `BO2 Create-a-Class Simulator – Interactive Pick 10 Class Builder Tool`, canonical `https://www.bo2loadouts.com/builder`, WebApplication JSON-LD unchanged. Copy + footer **Random** link to the generator. No Random Class board button.

---

## Links added (URLs not changed)

- `/` featured modes + SeoShell footer
- `/builder` explainer + ClassBuilder reference nav
- Loadout hubs: best-classes, nuketown, sniper, rushing, stealth related links
- `/loadouts` “cook from scratch” line
- Sitemap: `https://www.bo2loadouts.com/random-class-generator` (150 www URLs total)

---

## Validation counts

`npm run validate:random-class` — **10,010** generated classes, **22** option combinations (455 each).

| Combo family | Combinations |
| --- | --- |
| Standard, any category, full-10 and partial | 2 |
| Secondary-only, any category, full-10 and partial | 2 |
| Standard × AR / SMG / LMG / sniper / shotgun / special × full-10 and partial | 12 |
| Secondary-only × pistol / launcher / special × full-10 and partial | 6 |

Point histogram: 6/10 972 · 7/10 975 · 8/10 1087 · 9/10 1411 · **10/10 5565**. Every `fillAllTen` sample was exactly 10/10.

Each sample independently checked:

- Catalog identifiers (weapons, attachments, perks, equipment, wildcards)
- Slot limits (Gunfighter, Greed, Danger Close, Tactician)
- Incompatible attachments (including two optics, Fast Mag + Extended Clip, Dual Wield conflicts)
- Tactician ⊥ Danger Close
- Primary-in-secondary requires Overkill; same gun both slots rejected
- Perk must match its tier
- `sanitizeBuild` must not drop selections
- `encodeBuild` → `decodeBuild` payload roundtrip
- `getBuilderHrefForBuild` path `/builder` and `?c=` equals `encodeBuild`

Known-illegal fixtures that **must fail** (and did): Tactician+Danger Close, two optics, Fast Mag+Extended Clip, Overkill missing, unknown id `not_a_bo2_gun`, perk in the wrong tier, third attachment without Gunfighter, same gun both slots.

**Browser builder roundtrip:** Open in Class Builder from a roll landed on `/builder?c=…` with **M27 + FHJ-18 AA at 10/10**, matching the card. Best-classes Open in Class Builder still works. Community GET `/community` 200 (local “SYSTEM OFFLINE” when Supabase env is unset — preexisting; no auth/publish code changed).

---

## Desktop + 390px

Verified at 1280×800 and 390×844. Roll control is at the top of the tool (sticky, ~48px). No horizontal overflow (`scrollWidth === clientWidth`). Category chips and toggles are ≥44px.

Screenshots (verified after the UI pass):

- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/generator-desktop.png`
- `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/generator-mobile.png`

---

## Build / SEO / lint

| Check | Result |
| --- | --- |
| `npm run build` | OK. **158** app routes, including `/random-class-generator`. |
| `npm run seo:validate-builds` | OK |
| `npm run seo:audit` | 0 errors, 0 warnings. Canonical host www. |
| `npm run lint` vs `/tmp/lint-baseline.txt` | **Identical 251 problems (18 errors, 233 warnings).** No new lint from B files. |
| `npm run validate:random-class` | OK, 10010 samples |

---

## Files

**New**

- `src/lib/randomClass.ts`
- `src/lib/classLegality.ts`
- `src/app/(seo)/random-class-generator/page.tsx`
- `src/components/seo/RandomClassGenerator.tsx`
- `scripts/validate-random-class.ts`
- `docs/MILESTONE_B_REPORT.md`

**Updated**

- `src/app/page.tsx` (link only)
- `src/app/builder/page.tsx` (link only)
- `src/app/sitemap.ts`
- `src/app/globals.css`
- `src/app/(seo)/loadouts/page.tsx`
- `src/data/loadoutHubs.ts`
- `src/components/seo/SeoShell.tsx`
- `src/components/ClassBuilder.tsx` (Next `Link` to generator)
- `scripts/seo-audit.ts` (sitemap must include the new URL)
- `package.json` (`validate:random-class`)
- `docs/PROJECT_CONTEXT.md`

Not edited: community/supabase/login, share encoding, Pick 10 allocator, homepage/builder metadata, Milestone A titles.

---

## Limitations

- A leftover **1 point** with no remaining content slot can still buy an unused wildcard so exact 10/10 holds. Content (guns, attachments, perks, equipment) is filled first; wildcards that unlock a fillable slot are preferred.
- **Secondary-only** classes have no primary. Community `validateClassBuild` still requires a primary to publish — another reason publishing stays manual and may reject those rolls until C/community policy is reviewed. Not changed here.
- Local `/community` shows the preexisting “SYSTEM OFFLINE” copy when Supabase env vars are unset. Production community was not modified.
- Local `/emblem-editor` still 404s (`/emblem-editor/index.html` 200). Documented in A; not in B.
- Generator is random, not a ranked meta list. No invented TTK/damage.

---

## Milestone C recommendation (do not implement here)

Close builder-import gaps **without** changing `?c=` encoding:

1. Perk detail pages (`/perks/[id]`) should Open in Class Builder with a real `?c=` class, not an empty `/builder` CTA.
2. Weapon recommended-class cards should show **wildcard chips** and human labels instead of raw enums (`LONG_RANGE`).
3. Leave `/` and `/builder` targeting alone. Do not `stash pop` — the stash still mixes older A/B/C, including a homepage edit and a builder Random **button**.

Stop after B.
