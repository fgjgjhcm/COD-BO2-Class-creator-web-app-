import type { Metadata } from "next";
import Link from "next/link";
import { RandomClassGenerator } from "@/components/seo/RandomClassGenerator";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { SeoSection } from "@/components/seo/ItemGrid";
import { createSeededRng, generateRandomClass } from "@/lib/randomClass";
import { SITE_URL } from "@/lib/site";

const title = "BO2 Random Class Generator – Black Ops 2 Pick 10 Loadouts";
const description =
  "Free BO2 random class generator. Roll a legal Black Ops 2 Pick 10 loadout — weapons, attachments, perks, equipment, and wildcards — then open it in the class builder with a ?c= link.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/random-class-generator" },
  openGraph: {
    title: "BO2 Random Class Generator",
    description,
    url: `${SITE_URL}/random-class-generator`,
  },
};

const FAQ = [
  {
    q: "Is this a BO2 class builder?",
    a: "No. This page rolls a random legal Pick 10 class. The interactive Create-a-Class simulator — where you pick every slot yourself — is the class builder at /builder.",
  },
  {
    q: "Are random classes legal in Pick 10?",
    a: "Yes. Generation uses the same BO2 catalogs, point budget, wildcard slot limits, and attachment compatibility as the builder. You can require an exact 10/10 spend, filter by weapon category, or roll a secondary-only class.",
  },
  {
    q: "Can I edit or share a random class?",
    a: "Open in Class Builder loads the roll with the existing ?c= share encoding. Copy that link to share. To publish, open the builder and use Post to Community — this generator does not publish for you.",
  },
] as const;

export default function RandomClassGeneratorPage() {
  const sample = generateRandomClass(
    { fillAllTen: true, secondaryOnly: false, category: null },
    createSeededRng(20261206),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "BO2 Random Class Generator",
    alternateName: [
      "Black Ops 2 random class generator",
      "BO2 class generator",
      "BO2 random class maker",
    ],
    url: `${SITE_URL}/random-class-generator`,
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <SeoBreadcrumbs crumbs={[{ label: "Random class generator" }]} />

      <p className="seo-eyebrow">Pick 10 · Generator</p>
      <h1 className="seo-title">BO2 Random Class Generator</h1>
      <p className="seo-lead">
        Roll a legal Black Ops 2 Pick 10 class — not a blank Create-a-Class
        board. Each roll uses real BO2 weapons, attachments, perks, equipment,
        and wildcards with the same allocator as the builder. Filter by category,
        roll a secondary-only class, or require a full 10/10 spend. Edit any
        result in the <Link href="/builder">class builder</Link>.
      </p>

      <RandomClassGenerator initialBuild={sample} />

      <SeoSection title="How the generator spends Pick 10">
        <p className="seo-lead">
          It uses the same rules as Create-a-Class: every gun, attachment, perk,
          lethal, tactical, and wildcard costs one point from a pool of ten.
          Gunfighter, Perk Greed, Overkill, Danger Close, and Tactician unlock
          extra slots the same way they do in-game. Attachments must match the
          gun (no FMJ on a shotgun, no two optics, no Fast Mag + Extended Clip).
          Tactician cannot pair with Danger Close. Read the{" "}
          <Link href="/guide/pick-10">Pick 10 guide</Link> for the point list.
        </p>
      </SeoSection>

      <SeoSection title="Random class vs class builder">
        <p className="seo-lead">
          Use this generator when you want a surprise loadout or a challenge
          class. Use the{" "}
          <Link href="/builder">BO2 Create-a-Class simulator</Link> when you
          want to pick every slot. Ready-made mode classes live under{" "}
          <Link href="/loadouts">loadouts</Link> and{" "}
          <Link href="/loadouts/best-classes">best classes</Link>.
        </p>
      </SeoSection>

      <SeoSection title="FAQ">
        <dl className="seo-faq">
          {FAQ.map((item) => (
            <div key={item.q} className="seo-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </SeoSection>
    </>
  );
}
