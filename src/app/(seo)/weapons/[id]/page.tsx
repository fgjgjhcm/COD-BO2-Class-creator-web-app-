import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ItemGrid, SeoSection } from "@/components/seo/ItemGrid";
import { WeaponRecommendedClasses } from "@/components/seo/WeaponRecommendedClasses";
import { getAttachmentsForWeapon } from "@/data/attachments";
import { perksById } from "@/data/perks";
import { weapons, weaponsById } from "@/data/weapons";
import { getWeaponCategoryLabel } from "@/lib/items";
import { getWeaponRecommendedClasses } from "@/lib/seo/weaponBuilds";
import {
  getPreferredAttachmentIds,
  getWeaponBuilderHref,
  getWeaponH1,
  getWeaponLead,
  getWeaponPerkIds,
  getWeaponQuickFacts,
  getWeaponRelatedLoadoutLinks,
  getWeaponSeoDescription,
  getWeaponSeoTitle,
} from "@/lib/seo/weaponCopy";
import { getItemImageSrc } from "@/lib/icons";
import { SITE_URL } from "@/lib/site";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";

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
  const preferredIds = getPreferredAttachmentIds(weapon);
  const preferred = preferredIds
    .map((attachmentId) => compatible.find((a) => a.id === attachmentId))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const remaining = compatible.filter((a) => !preferredIds.includes(a.id));
  const bestAttachments = [...preferred, ...remaining].slice(0, 8);
  const builderHref = getWeaponBuilderHref(weapon);
  const lead = getWeaponLead(weapon);
  const perkIds = getWeaponPerkIds(weapon);
  const recommended = getWeaponRecommendedClasses(weapon);
  const relatedWeapons = weapons
    .filter((entry) => entry.category === weapon.category && entry.id !== weapon.id)
    .slice(0, 6);
  const facts = getWeaponQuickFacts(weapon);
  const modeLinks = getWeaponRelatedLoadoutLinks(weapon);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: getWeaponH1(weapon),
    description: getWeaponSeoDescription(weapon),
    url: `${SITE_URL}/weapons/${weapon.id}`,
    about: {
      "@type": "Thing",
      name: weapon.name,
      description: lead,
    },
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

      <SeoBreadcrumbs
        crumbs={[
          { label: "Weapons", href: "/weapons" },
          { label: weapon.name },
        ]}
      />

      <div className="seo-hero weapon-seo-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getItemImageSrc(weapon, "weapons")}
          alt=""
          className="seo-hero-icon"
        />
        <div>
          <p className="seo-eyebrow">
            {categoryLabel} · {weapon.slot}
          </p>
          <h1 className="seo-title">{getWeaponH1(weapon)}</h1>
          <p className="seo-lead">{lead}</p>
          <Link href={builderHref} className="seo-cta seo-cta-lg">
            Build a {weapon.name} class
          </Link>
        </div>
      </div>

      <SeoSection title={`${weapon.name} quick facts`}>
        <dl className="weapon-facts">
          {facts.map((fact) => (
            <div key={fact.label} className="weapon-fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="seo-lead weapon-facts-note">
          Numeric damage charts are not stored in this builder yet — facts above
          come from Create-a-Class category and slot data only.
        </p>
      </SeoSection>

      {compatible.length > 0 ? (
        <SeoSection title={`Best attachments for ${weapon.name}`}>
          <p className="seo-lead">
            Compatible BO2 attachments for the {weapon.name}. Highlighted picks
            are common starting points for this weapon class — tap any attachment
            for its reference page.
          </p>
          <ItemGrid
            items={(bestAttachments.length ? bestAttachments : compatible).map(
              (attachment) => ({
                href: `/attachments/${attachment.id}`,
                item: attachment,
                folder: "attachments",
                meta: preferredIds.includes(attachment.id)
                  ? `Suggested · ${attachment.category}`
                  : attachment.category,
              }),
            )}
          />
          {compatible.length > 8 ? (
            <p className="seo-lead" style={{ marginTop: "0.75rem" }}>
              Showing top picks first — {compatible.length} attachments are
              compatible in Create-a-Class.
            </p>
          ) : null}
        </SeoSection>
      ) : (
        <SeoSection title={`Attachments for ${weapon.name}`}>
          <p className="seo-lead">
            The {weapon.name} does not use attachment slots in this builder.
          </p>
        </SeoSection>
      )}

      {recommended.length > 0 ? (
        <SeoSection title={`Best ${weapon.name} class setups`}>
          <p className="seo-lead">
            Pick 10 starting points for the {weapon.name} in Black Ops 2. Each
            card opens in the class builder with the loadout preloaded via{" "}
            <code>?c=</code>.
          </p>
          <WeaponRecommendedClasses classes={recommended} />
        </SeoSection>
      ) : null}

      {modeLinks.length > 0 ? (
        <SeoSection title={`Where the ${weapon.name} fits`}>
          <p className="seo-lead">
            Game modes and playstyles that suit this {categoryLabel.toLowerCase()}{" "}
            — jump to ready-made BO2 classes, then remix them around the{" "}
            {weapon.name}.
          </p>
          <ul className="loadout-related">
            {modeLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/builder">Open the class builder</Link>
            </li>
          </ul>
        </SeoSection>
      ) : null}

      <SeoSection title={`Perks that work well with ${weapon.name}`}>
        <ul className="weapon-perk-links">
          {perkIds.map((perkId) => {
            const perk = perksById[perkId];
            if (!perk) return null;
            return (
              <li key={perk.id}>
                <Link href={`/perks/${perk.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getItemImageSrc(perk, "perks")}
                    alt=""
                    width={28}
                    height={28}
                  />
                  <span>
                    <strong>{perk.name}</strong>
                    {perk.description ? ` — ${perk.description}` : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="seo-lead">
          See every tier on the{" "}
          <Link href="/perks" style={{ color: "var(--accent)" }}>
            BO2 perks
          </Link>{" "}
          list, or read how points work in the{" "}
          <Link href="/guide/pick-10" style={{ color: "var(--accent)" }}>
            Pick 10 guide
          </Link>
          .
        </p>
      </SeoSection>

      {relatedWeapons.length > 0 ? (
        <SeoSection title={`Related ${categoryLabel.toLowerCase()}`}>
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

      <SeoSection title={`Build a ${weapon.name} class`}>
        <p className="seo-lead">
          Open the interactive BO2 Pick 10 builder with the {weapon.name} already
          equipped, then spend your remaining points on attachments, perks, and
          equipment.
        </p>
        <Link href={builderHref} className="seo-cta seo-cta-lg">
          Open {weapon.name} in Class Builder
        </Link>
      </SeoSection>
    </>
  );
}
