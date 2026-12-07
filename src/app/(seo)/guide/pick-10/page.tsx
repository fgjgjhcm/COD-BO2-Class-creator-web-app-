import type { Metadata } from "next";
import Link from "next/link";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "How BO2 Pick 10 Works – Point Costs, Wildcards & Examples" },
  description:
    "How Black Ops 2 Pick 10 works: every weapon, attachment, perk, lethal, tactical, and wildcard costs one point from a shared pool of ten. Examples and a free class builder.",
  alternates: { canonical: "/guide/pick-10" },
  openGraph: {
    title: "How BO2 Pick 10 Works – Point Costs, Wildcards & Examples",
    description:
      "Learn Black Ops II Pick 10 Create-a-Class, then build and share a loadout in the free class builder.",
    url: `${SITE_URL}/guide/pick-10`,
  },
};

export default function Pick10GuidePage() {
  return (
    <article className="seo-prose">
      <SeoBreadcrumbs crumbs={[{ label: "Guide", href: "/guide/pick-10" }, { label: "Pick 10" }]} />
      <p className="seo-eyebrow">Guide</p>
      <h1 className="seo-title">BO2 Pick 10 Explained</h1>
      <p className="seo-lead">
        Black Ops II Create-a-Class gives you 10 allocation points. Every weapon,
        attachment, perk, lethal, tactical, and wildcard spends from that pool —
        there is no free lunch, only tradeoffs.
      </p>
      <p>
        <Link href="/builder" className="seo-cta seo-cta-inline">
          Open the Pick 10 class builder
        </Link>
      </p>

      <h2 className="seo-section-title">What Pick 10 is</h2>
      <p>
        Instead of fixed class slots, BO2 lets you spend a shared budget of 10
        points. Want three attachments on your primary? That costs three points
        on top of the gun. Want Perk Greed? That is another point for an extra
        perk in that tier. The best classes are the ones that spend all ten on
        purpose for a mode or playstyle.
      </p>

      <h2 className="seo-section-title">What costs a point</h2>
      <ul>
        <li>Primary weapon — 1 point</li>
        <li>Secondary weapon — 1 point</li>
        <li>Each attachment — 1 point</li>
        <li>Each perk — 1 point</li>
        <li>Lethal equipment — 1 point</li>
        <li>Tactical equipment — 1 point</li>
        <li>Each wildcard — 1 point</li>
      </ul>
      <p>
        Browse the reference lists for{" "}
        <Link href="/weapons">weapons</Link>,{" "}
        <Link href="/attachments">attachments</Link>,{" "}
        <Link href="/perks">perks</Link>,{" "}
        <Link href="/equipment">equipment</Link>, and{" "}
        <Link href="/wildcards">wildcards</Link>.
      </p>

      <h2 className="seo-section-title">Wildcards</h2>
      <p>
        Wildcards spend a point to unlock extra options. Primary Gunfighter adds
        a third primary attachment slot. Overkill lets you take two primary
        weapons. Perk 1 / 2 / 3 Greed doubles that perk tier. Danger Close and
        Tactician expand lethal or tactical slots. See the full{" "}
        <Link href="/wildcards">wildcard list</Link>.
      </p>

      <h2 className="seo-section-title">Example class shapes</h2>
      <ul>
        <li>
          <strong>Search &amp; Destroy:</strong> SMG + Ghost + Dead Silence +
          smoke — see the{" "}
          <Link href="/loadouts/search-and-destroy">SnD featured loadout</Link>.
        </li>
        <li>
          <strong>Domination:</strong> hard-hitting AR + Flak Jacket + Trophy —
          see{" "}
          <Link href="/loadouts/domination">Domination</Link>.
        </li>
        <li>
          <strong>Team Deathmatch:</strong> flexible AR with Toughness / Scavenger
          — see <Link href="/loadouts/team-deathmatch">TDM</Link>.
        </li>
      </ul>

      <h2 className="seo-section-title">Common mistakes</h2>
      <ul>
        <li>Leaving points unspent when another attachment or perk would help.</li>
        <li>Stacking optics and barrels you do not need for your engagement range.</li>
        <li>Taking Overkill without a plan for the second primary.</li>
        <li>Ignoring Dead Silence / Ghost in SnD or ignoring Flak on Dom flags.</li>
      </ul>

      <h2 className="seo-section-title">Build a class</h2>
      <p>
        Use the{" "}
        <Link href="/builder">Create-a-Class builder</Link> to allocate all 10
        points, save loadouts locally, and share a class URL. Or start from a{" "}
        <Link href="/loadouts">featured BO2 loadout</Link>
        {" · "}
        <Link href="/loadouts/best-classes">best classes</Link>
        .
      </p>

      <h2 className="seo-section-title">FAQ</h2>
      <dl className="seo-faq">
        <div className="seo-faq-item">
          <dt>Does every item cost a point in BO2 Pick 10?</dt>
          <dd>
            Yes. Primary, secondary, each attachment, each perk, lethal,
            tactical, and each wildcard spend from the same ten-point pool.
            Wildcards also unlock extra slots — they do not make those extras
            free.
          </dd>
        </div>
        <div className="seo-faq-item">
          <dt>Can I leave points unspent?</dt>
          <dd>
            In-game you can, but you are giving up an attachment, perk, or
            piece of equipment. This site treats a finished class as a full
            ten-point spend unless you are testing a wildcard.
          </dd>
        </div>
      </dl>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Does every item cost a point in BO2 Pick 10?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Primary, secondary, each attachment, each perk, lethal, tactical, and each wildcard spend from the same ten-point pool.",
                },
              },
              {
                "@type": "Question",
                name: "Can I leave points unspent?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "In-game you can, but you are giving up an attachment, perk, or piece of equipment. A finished class on this site is usually a full ten-point spend.",
                },
              },
            ],
          }),
        }}
      />
    </article>
  );
}
