# BO2 Loadouts — Phase 2.1 Site-Wide Polish QA Report

Branch: `cursor/phase-2-1-polish-5a66` (from Christmas photographic overlay `bf952a9`).  
Status: **local commits only**. Not pushed, merged, or deployed. `stash@{0}` was not applied. Christmas art was not revisited. No auth, Supabase, schema, or user-data changes.

## 1. Pages and functionality inspected

| Surface | How |
| --- | --- |
| Production https://www.bo2loadouts.com | Baseline copy audit (`?c=` / deep link) before edits |
| Local `next start` `:3006` (this branch) | HTML text extraction + headless Chrome |
| `/`, `/builder`, `/random-class-generator` | Desktop 1280 and mobile 390 viewports |
| `/loadouts`, `/loadouts/best-classes`, featured/hub/mode extras | Source + rendered cards |
| `/weapons/*`, `/perks/*` | Copy + recommended-class cards |
| `/zombies`, `/zombies/[map]` | Freshness banner, map tiles |
| `/about`, `/guide/pick-10`, `/community` | Copy / nav / security read-only |
| Emblem editor | Local routing only (`/emblem-editor` vs `index.html`) |
| Community auth (likes, saves, publish) | **Not tested** — no authorized test account in this environment |

Automated: `seo:validate-builds` (266), `seo:audit` (0/0), `validate:random-class` (10,010), `validate-christmas.ts`, `next build` (158 routes), `eslint` (251 / 18e / 233w — unchanged baseline).

Screenshots: `/cursor/stores/bc-306abf6b-caae-4815-94e1-d8707fe1fbe7/media/phase-2-1-qa/`.

## 2. Confirmed issues discovered

| Page / component | Issue | Severity | Evidence | Proposed / done |
| --- | --- | --- | --- | --- |
| `/builder` lead, FAQ, meta | Visible `?c=` and “deep link” | High | Production + SSR HTML | Replaced with player copy + shareable-link control |
| Random generator, perk/weapon intros, best-classes FAQ | Visible `?c=` | High | Rendered HTML | Natural copy; keep href `?c=` |
| `/loadouts/best-classes` | `intentNote` discussed search terms | Medium | “Built for searches like…” | Stop rendering; keep field internally |
| Skorpion / rush blurbs | Sliding (not BO2 MP) | Medium | `weaponCopy.ts`, `weaponBuilds.ts` | Corrected to peeks / challenge-reset |
| Featured, hubs, mode extras, weapon templates | Many recommended classes at 7–9/10 | Medium | Point dump | Fill only where it fits the identity; leftover 9/10 noted |
| Zombies boards | Live vs cached not timestamped | Medium | Banner only on failure | Last-checked stamp; mixed/cached language |
| Random generator / homepage | Generator harder to find than demand warrants | Low | GSC “random class generator” queries | Homepage + About + loadouts hub links |
| Local `/emblem-editor` | 404; `index.html` 200 | Known | Local `next start` | Documented; no routing change |
| Random generator + Christmas lights | Photographic lights overlap the Roll control on desktop | Low / Christmas | `random-desktop.png` | Flag for Christmas review; overlay art not changed |
| Authenticated community | Likes, saves, publish, profile edit | Unknown | No test account | Outstanding |

## 3. Issues resolved

- Public-facing `?c=` / “deep link” / “share encoding” / search-intent notes removed from rendered copy.
- Builder intro second sentence is a working “shareable link” control.
- Random generator copy/share feedback is “Link copied!”.
- Sliding language removed.
- Recommended primary classes filled to 10/10 where the extra spend matched the playstyle; leftover 9/10 classes say so.
- Weapon template variants spend a real wildcard (Gunfighter / Perk Greed) instead of stopping at 7–8.
- Cards show leftover Pick 10 points (and “left for a primary” on secondaries).
- Zombies hub/map pages distinguish live mirrors from cached snapshots and show a last-checked time.
- Random class generator linked from homepage CTAs, About, and the loadouts hub row.

## 4. Before-and-after public-facing copy

**Builder lead**

- Before: `… Share any setup with a ?c= deep link.`
- After: `… Share any setup with a shareable link.` (`shareable link` is the control)

**Builder meta description**

- Before: `… then share a ?c= loadout link.`
- After: `… then share a loadout link.`

**Builder OG description**

- Before: `… shareable class deep links.`
- After: `… shareable class links.`

**Best classes**

- Before: second lead “Built for searches like ‘best BO2 classes’…”
- After: only the player intro remains

**Random generator FAQ**

- Before: `Open in Class Builder loads the roll with the existing ?c= share encoding.`
- After: `Open in Class Builder loads the roll so you can edit it. Copy builder share link copies a URL for that class.`

**Perk featured intro**

- Before: `opens the same class in the builder via ?c=.`
- After: `opens the same class in the builder.`

**Weapon recommended intro**

- Before: `preloaded via ?c=.`
- After: `with the loadout already applied.`

Titles, H1s, canonicals, and homepage class-builder targeting were not rewritten.

## 5. All affected `?c=` / deep-link references

### Removed from rendered UX

| Location | Old visible text |
| --- | --- |
| `src/app/builder/page.tsx` lead | `?c=` deep link |
| Builder FAQ | share a `?c=` link |
| Builder `metadata.description` / OG | `?c=` loadout link / deep links |
| `RandomClassGenerator` card `why` + copy toast | existing `?c=` share link / “Builder ?c= link copied” |
| `/random-class-generator` meta + FAQ | `?c=` link / share encoding |
| `/perks/[id]` featured intro | via `?c=` |
| `/weapons/[id]` recommended intro | via `?c=` |
| Best-classes FAQ | shareable `?c=` link |
| Hub `intentNote` (best-classes and others) | search-query language (hidden, not deleted) |

### Intentionally unchanged (implementation / docs)

- `src/lib/share.ts` `SHARE_PARAM = "c"` and `buildShareUrl` / `encodeBuild`
- `getBuilderHrefForBuild`, featured `getBuilderHref`, weapon `builderHrefForBuild`
- `useClassBuild` hydration: community id > `?c=` > localStorage
- `src/proxy.ts` apex rewrite preserving `?c=`
- Validation scripts and `docs/PROJECT_CONTEXT.md` (internal)
- Open in Class Builder hrefs still `/builder?c=…`

Visible-text scrape on this branch: **no** `?c=` or “deep link” in page body text on `/builder`, `/loadouts/best-classes`, `/random-class-generator`, `/weapons/scar_h`, `/perks/ghost`. Href `?c=` counts remain (4 / 1 / 8 / 5 respectively).

## 6. Functional share-link implementation

One `useClassBuild()` session is owned by `BuilderExperience` and passed into `ClassBuilder`, so the intro control copies the **currently selected slot**, including edits after load.

Click path:

1. `buildShareUrl(build)` (existing encoder, still `?c=`).
2. `copyTextToClipboard` in `src/lib/share.ts` (Clipboard API, then `execCommand` fallback).
3. Button label becomes **Link copied!** (`aria-live="polite"`). Failures become **Copy failed — use Share Class below**.
4. Footer **Share Class** is unchanged (`navigator.share` then clipboard, history replace, easter-egg unlock).

Random generator copy uses the same helper and the same toast copy.

Keyboard: native `<button>`. Mobile: verified at 390×844; clipboard succeeded in headless Chrome with clipboard permissions.

## 7. Gameplay inaccuracies corrected

| Item | Problem | Fix |
| --- | --- | --- |
| Skorpion EVO blurb | “aggressive slides” | “aggressive peeks” |
| Weapon rush template blurb | “slide, challenge, reset” | “Lightweight and Dexterity — challenge, reset, repeat” |
| Hub class **Ballista Slide** | Name sounds like sliding | **Name preserved**; why already described quickscope peeks, leftover point noted |

No invented TTK, damage, or attachment rules. Suppressor + Long Barrel remain mutually exclusive in this catalog (`category: "barrel"`). Dolphin dive was not added or claimed.

Uncertain / left alone: hardcore one-shot body claims on sniper flavor copy; ZWR record authenticity (external).

## 8. Recommended loadouts modified

Community loadouts were not edited.

**Intentionally left under 10** (identity already complete; leftover communicated):

- Featured: One Life Lease (9), B Flag HOA (9), Hipfire Apology (9)
- Hub: Ballista Slide (9)
- Mode extras: Site Ghost (9), First Pick Tax (9)
- Generated secondaries / shield templates: 4–8/10 with “points left for a primary…” on cards

**Filled to 10/10** with playstyle-matching spend (typical patterns: Perk 2 Greed + Scavenger on rush; Perk 1 Greed + Lightweight + smoke on stealth/HC; lethal on Hill MSMC; Gunfighter only when a third compatible attachment exists):

- Hubs: Close Lease, Tryhard AN, One Life Quiet, Bus MSMC, Garage MP7, Quiet Flank, Type Spray, DSR Hold, Quiet Scope, MSMC Rush, Skorpion Dive, Peacekeeper Push, Silent AN, Ghost MP7, Cold Blooded Quiet
- Featured: Flag Courier Fraud, One Bullet Resume, Site Closed (HOA) (laser on B23R + Flak/Lightweight)
- Mode extras: Plant Crew, Mid-Map AN, MSMC Rent, Quiet SWAT, Lane SCAR, Hill MSMC, Flak Rotate, Rotate SWAT, FFA MSMC, Silent PDW, FFA AN Hold, Flag MSMC, Flak Return, Quiet Cap, B Rush MSMC, Flank Dom, Type Dom, Confirm AN, Quiet Tags, Safe Confirm, HC MSMC, HC Quiet AN, HC DSR
- Weapon generated variants: rush / balanced / stealth / objective / long_range templates

`seo:validate-builds`: displayed totals match `?c=` encode/decode on all 266 loadouts.

## 9. Navigation and usability

- Homepage: third ghost CTA **Random class** next to How Pick 10 works. Primary **Open Class Builder** and homepage targeting unchanged.
- About: Random class generator link.
- Loadouts index hub row: **Random generator**.
- Footer / builder reference links already included Random (left as-is).
- Tab bar not expanded (avoid crowding).
- Best-classes FAQ no longer mentions `?c=`.

## 10. Visual defects corrected

No redesign. Added:

- `.builder-shareable-link` (orange accent, underline, focus ring)
- `.loadout-detail-remaining` for leftover points
- `.zombies-status--live` border for live mirrors

Christmas overlay (photographic lights, hat, flakes, Holiday On) still mounts and was present in every screenshot.

**Not fixed (Christmas review):** on `/random-class-generator`, hanging lights overlap the Roll button in the full-page desktop capture. Overlay remains `pointer-events: none` on décor, so the control still clicks; this is an overlay-geometry issue, not a 2.1 copy/share bug.

## 11. Browser testing results

Headless Chrome against `http://127.0.0.1:3006`:

| Check | Result |
| --- | --- |
| Homepage Random class CTA | Pass |
| Home desktop/mobile overflow | Pass |
| Builder lead + Link copied! | Pass |
| Clipboard URL contains `/builder?c=` | Pass |
| Re-import of copied URL restores class name | Pass |
| Legacy One Life Lease `?c=` still imports | Pass (9/10, MSMC + Five-Seven) |
| Best-classes hides search-intent note; 4 cards | Pass |
| Random page no visible `?c=`; copy toast | Pass |
| Zombies live-mirror banner + timestamp | Pass (e.g. last checked Dec 7, 2026, 6:57 AM UTC) |
| Christmas toggle/overlay | Pass |
| Local `/emblem-editor` | 404 (known); `/emblem-editor/index.html` 200 |
| Console 404s | Prefetch of `/emblem-editor?_rsc=…` only (known local routing) |

Authenticated community (login, publish, like, save, follow, report) **not exercised**.

## 12. Build and automated validation

| Command | Result |
| --- | --- |
| `npm run seo:validate-builds` | OK 266 loadouts |
| `npm run seo:audit` | 0 errors, 0 warnings. Canonical `https://www.bo2loadouts.com` |
| `npm run validate:random-class` | OK 10,010 samples / 22 combos |
| `npx tsx scripts/validate-christmas.ts` | OK |
| `next build` | Success, 158 app routes |
| `npm run lint` | 251 problems (18 errors, 233 warnings) — **same baseline**, no new findings |

## 13. Outstanding issues and limitations

- **No push/deploy** until William reviews (including Christmas décor PR #2).
- **Christmas lights vs random Roll button** — overlay geometry; do not restyle art here.
- **Local emblem route** — `next start` 404s `/emblem-editor`; production Vercel serves it. Do not add `src/app/emblem-editor/page.tsx` without a redirect plan.
- **Authenticated community** untested here.
- **ZWR** is a 1-hour `unstable_cache` scrape. “Last checked” is fetch time, not the date the record was set. When zwr.gg fails, fallback JSON (`fetchedAt` ~ 2026-08-12) is labeled cached/archived.
- **Perk seed classes** remain 1/10 (single-perk builder seeds) — not recommended loadouts.
- Lint debt unchanged (18 errors / 233 warnings).
- `stash@{0}` still holds mixed Phase 2 WIP; not applied.

## 14. Recommended future improvements

- Christmas overlay clearance above interactive toolbars (after décor approval).
- Optional authorized pass over like/save/publish/report.
- OG images and mobile LCP (already on the roadmap).
- Emblem editor Next wrap only with a trailing-slash plan.
- Do not retitle `/zombies` into a loadout/EE guide.

## 15. Files modified and local commit identifiers

See git log on `cursor/phase-2-1-polish-5a66`. Expected logical commits:

1. Public copy + functional shareable link
2. Gameplay wording + recommended loadout quality
3. Zombies freshness + generator discoverability
4. Phase 2.1 QA report + PROJECT_CONTEXT

Christmas overlay files were not edited. `src/lib/community/` and `src/lib/supabase/` were not edited.
