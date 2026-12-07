import type { Metadata } from "next";
import Link from "next/link";
import { ClassBuilder } from "@/components/ClassBuilder";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "BO2 Create-a-Class Simulator – Interactive Pick 10 Class Builder Tool",
  },
  description:
    "Open the interactive BO2 Create-a-Class tool. Spend Pick 10 points on weapons, attachments, perks, equipment, and wildcards, then share a ?c= loadout link.",
  alternates: {
    canonical: "/builder",
  },
  openGraph: {
    title: "BO2 Create-a-Class Simulator – Interactive Pick 10 Tool",
    description:
      "Live Black Ops II Pick 10 Create-a-Class tool with shareable class deep links.",
    url: `${SITE_URL}/builder`,
  },
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Black Ops 2 Class Builder",
  alternateName: [
    "BO2 Class Builder",
    "BO2 Class Creator",
    "Black Ops 2 Create-a-Class Simulator",
  ],
  url: `${SITE_URL}/builder`,
  applicationCategory: "GameApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Interactive Black Ops 2 Pick 10 class builder for recreating Create-a-Class loadouts with weapons, attachments, perks, equipment, and wildcards.",
  isAccessibleForFree: true,
};

export default function BuilderPage() {
  return (
    <div className="builder-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <header className="builder-seo-intro">
        <p className="builder-seo-eyebrow">Create-a-Class · Pick 10</p>
        <h1 className="builder-seo-h1">Black Ops 2 Class Builder</h1>
        <p className="builder-seo-lead">
          Recreate BO2 Pick 10 classes in a live Create-a-Class simulator —
          weapons, attachments, perks, equipment, and wildcards with a real
          ten-point budget. Share any setup with a{" "}
          <code className="builder-seo-code">?c=</code> deep link.
        </p>
      </header>

      <ClassBuilder />

      <section className="builder-seo-below" aria-labelledby="builder-pick10-title">
        <h2 id="builder-pick10-title" className="builder-seo-h2">
          How BO2 Pick 10 works
        </h2>
        <p className="builder-seo-copy">
          Every Create-a-Class option costs points from a shared pool of ten.
          Taking a primary, an attachment, a perk, lethal, tactical, or wildcard
          each spends points — so a “full” class is a tradeoff, not a free
          checklist. This BO2 class creator mirrors that budget so you can test
          Gunfighter, Perk Greed, Overkill, and quiet Ghost setups before you
          unlock them in-game.
        </p>
        <p className="builder-seo-copy">
          Looking for ready-made ideas? Browse{" "}
          <Link href="/guide/pick-10">the Pick 10 guide</Link>,{" "}
          <Link href="/weapons">weapons</Link>, <Link href="/perks">perks</Link>,{" "}
          <Link href="/attachments">attachments</Link>,{" "}
          <Link href="/equipment">equipment</Link>, or game-mode loadouts like{" "}
          <Link href="/loadouts/search-and-destroy">Search &amp; Destroy</Link>,{" "}
          <Link href="/loadouts/team-deathmatch">Team Deathmatch</Link>, and{" "}
          <Link href="/loadouts/hardpoint">Headquarters</Link>. Want a surprise
          legal class instead of a blank board? Use the{" "}
          <Link href="/random-class-generator">BO2 random class generator</Link>
          — it spends Pick 10 for you, then this builder lets you edit the roll.
        </p>
        <h2 className="builder-seo-h2">FAQ</h2>
        <dl className="seo-faq">
          <div className="seo-faq-item">
            <dt>Is this a BO2 Create-a-Class simulator?</dt>
            <dd>
              Yes. This page is the interactive Pick 10 class builder / class
              maker. Choose every slot yourself, save five local classes, and
              share a <code className="builder-seo-code">?c=</code> link.
            </dd>
          </div>
          <div className="seo-faq-item">
            <dt>How do I load a recommended class?</dt>
            <dd>
              Featured and hub loadouts include Open in Class Builder. That
              link uses the same share encoding as Share Class, so the board
              opens with that Pick 10 spend already applied.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
