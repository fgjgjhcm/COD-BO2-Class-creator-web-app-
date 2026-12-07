import type { Metadata } from "next";
import Link from "next/link";
import { SeoShell } from "@/components/seo/SeoShell";
import { SEO_NAV, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Black Ops 2 Class Builder – BO2 Pick 10 Loadout Creator | bo2loadouts.com",
  },
  description:
    "Free Black Ops 2 class builder and Create-a-Class simulator. Build Pick 10 loadouts, then open Search & Destroy, TDM, Headquarters, and more BO2 classes.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Black Ops 2 Class Builder – BO2 Pick 10 Loadout Creator",
    description:
      "Build and share Black Ops II Create-a-Class loadouts with a live Pick 10 allocator.",
    url: SITE_URL,
  },
};

export default function HomeMarketingPage() {
  return (
    <SeoShell hideTabs bleed>
      <div className="home-landing">
        <section className="home-hero" aria-label="BO2 Loadouts">
          <div className="home-hero-stage" aria-hidden="true">
            <div className="home-hero-glow" />
            <div className="home-hero-grid" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="home-hero-gun"
              src="/images/weapons/dsr_50.webp"
              alt=""
              width={640}
              height={240}
            />
            <div className="home-hero-scan" />
          </div>

          <div className="home-hero-copy">
            <p className="home-kicker">Black Ops II · Pick 10</p>
            <h1 className="home-brand">{SITE_DOMAIN}</h1>
            <p className="home-tag">
              Black Ops 2 class builder for Pick 10 Create-a-Class — weapons,
              perks, attachments, equipment, and wildcards with a live ten-point
              budget.
            </p>
            <div className="home-actions">
              <Link href="/builder" className="seo-cta seo-cta-lg home-cta-primary">
                Open Class Builder
              </Link>
              <Link href="/guide/pick-10" className="home-cta-ghost">
                How Pick 10 works
              </Link>
              <Link href="/random-class-generator" className="home-cta-ghost">
                Random class
              </Link>
            </div>
          </div>
        </section>

        <section className="home-browse" aria-labelledby="home-browse-title">
          <div className="home-browse-inner">
            <p className="home-browse-eyebrow">Reference</p>
            <h2 id="home-browse-title" className="home-browse-title">
              Browse the arsenal
            </h2>
            <nav className="home-browse-list" aria-label="Browse sections">
              {SEO_NAV.map((item) => (
                <Link key={item.href} href={item.href} className="home-browse-link">
                  <span className="home-browse-label">{item.label}</span>
                  <span className="home-browse-blurb">{item.blurb}</span>
                  <span className="home-browse-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </nav>
            <p className="home-browse-modes">
              Featured mode classes:{" "}
              <Link href="/loadouts/search-and-destroy">Search &amp; Destroy</Link>
              {" · "}
              <Link href="/loadouts/team-deathmatch">Team Deathmatch</Link>
              {" · "}
              <Link href="/loadouts/hardpoint">Headquarters</Link>
              {" · "}
              <Link href="/loadouts/free-for-all">Free-for-All</Link>
              {" · "}
              <Link href="/loadouts/capture-the-flag">Capture the Flag</Link>
              {" · "}
              <Link href="/loadouts/best-classes">Best classes</Link>
              {" · "}
              <Link href="/random-class-generator">Random class generator</Link>
            </p>
          </div>
        </section>
      </div>
    </SeoShell>
  );
}
