import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ItemGrid, SeoSection } from "@/components/seo/ItemGrid";
import { ItemHero } from "@/components/seo/ItemHero";
import { getAttachmentsForWeapon } from "@/data/attachments";
import { FEATURED_LOADOUTS } from "@/data/featuredLoadouts";
import { weapons, weaponsById } from "@/data/weapons";
import { getWeaponCategoryLabel } from "@/lib/items";
import {
  getWeaponBuilderHref,
  getWeaponLead,
  getWeaponPerkTips,
  getWeaponSeoDescription,
  getWeaponSeoTitle,
} from "@/lib/seo/weaponCopy";
import { SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return weapons.map((weapon) => ({ id: weapon.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const weapon = weaponsById[id];
  if (!weapon) return { title: "Weapon" };
  const title = getWeaponSeoTitle(weapon);
  const description = getWeaponSeoDescription(weapon);
  return {
    title: { absolute: `${title} | BO2 Loadouts` },
    description,
    alternates: { canonical: `/weapons/${weapon.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/weapons/${weapon.id}`,
    },
  };
}

export default async function WeaponDetailPage({ params }: Props) {
  const { id } = await params;
  const weapon = weaponsById[id];
  if (!weapon) notFound();

  const categoryLabel = getWeaponCategoryLabel(weapon.category);
  const compatible = getAttachmentsForWeapon(weapon);
  const builderHref = getWeaponBuilderHref(weapon);
  const lead = getWeaponLead(weapon);
  const perkTips = getWeaponPerkTips(weapon);
  const featuredWithWeapon = FEATURED_LOADOUTS.filter(
    (loadout) =>
      loadout.build.primaryWeaponId === weapon.id ||
      loadout.build.secondaryWeaponId === weapon.id,
  ).slice(0, 4);
  const relatedWeapons = weapons
    .filter((entry) => entry.category === weapon.category && entry.id !== weapon.id)
    .slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: getWeaponSeoTitle(weapon),
    description: getWeaponSeoDescription(weapon),
    url: `${SITE_URL}/weapons/${weapon.id}`,
    isPartOf: {
      "@type": "WebSite",
      name: "BO2 Loadouts",
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ItemHero
        item={weapon}
        folder="weapons"
        eyebrow={`${categoryLabel} · ${weapon.slot}`}
        title={weapon.name}
        description={lead}
        ctaHref={builderHref}
        ctaLabel={`Build a ${weapon.name} class`}
      />

      <SeoSection title="In Create-a-Class">
        <p className="seo-lead">
          Equip the {weapon.name} as your {weapon.slot} in the interactive{" "}
          <Link href={builderHref} style={{ color: "var(--accent)" }}>
            BO2 Pick 10 class builder
          </Link>
          . Pair it with attachments below, then spend the rest of your 10 points
          on perks, equipment, and wildcards.
        </p>
        <ul className="seo-inline-list">
          <li>
            <Link href="/guide/pick-10">Pick 10 guide</Link>
          </li>
          <li>
            <Link href="/perks">Perks</Link>
          </li>
          <li>
            <Link href="/loadouts">Featured loadouts</Link>
          </li>
        </ul>
      </SeoSection>

      <SeoSection title="Compatible attachments">
        {compatible.length > 0 ? (
          <ItemGrid
            items={compatible.map((attachment) => ({
              href: `/attachments/${attachment.id}`,
              item: attachment,
              folder: "attachments",
              meta: attachment.category,
            }))}
          />
        ) : (
          <p className="seo-lead">This weapon does not use attachments.</p>
        )}
      </SeoSection>

      <SeoSection title="Perk ideas">
        <p className="seo-lead">
          Common BO2 perk picks with {categoryLabel.toLowerCase()}:{" "}
          {perkTips.join(", ")}. Open the{" "}
          <Link href="/perks" style={{ color: "var(--accent)" }}>
            perk list
          </Link>{" "}
          for every tier.
        </p>
      </SeoSection>

      {featuredWithWeapon.length > 0 ? (
        <SeoSection title={`Featured classes using ${weapon.name}`}>
          <ul className="seo-related-list">
            {featuredWithWeapon.map((loadout) => (
              <li key={loadout.slug}>
                <Link href={`/loadouts/${loadout.slug}`}>{loadout.seoTitle}</Link>
                <span> — {loadout.tagline}</span>
              </li>
            ))}
          </ul>
        </SeoSection>
      ) : null}

      {relatedWeapons.length > 0 ? (
        <SeoSection title={`More BO2 ${categoryLabel.toLowerCase()}`}>
          <ItemGrid
            items={relatedWeapons.map((entry) => ({
              href: `/weapons/${entry.id}`,
              item: entry,
              folder: "weapons",
              meta: entry.slot,
            }))}
          />
        </SeoSection>
      ) : null}
    </>
  );
}
