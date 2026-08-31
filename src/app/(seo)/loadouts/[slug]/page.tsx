import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClassBuildCard } from "@/components/seo/ClassBuildCard";
import { SeoSection } from "@/components/seo/ItemGrid";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import {
  FEATURED_LOADOUTS,
  featuredLoadoutsBySlug,
  getAbsoluteBuilderHref,
  getBuilderHref,
} from "@/data/featuredLoadouts";
import {
  LOADOUT_HUBS,
  loadoutHubsBySlug,
  type LoadoutHubDef,
} from "@/data/loadoutHubs";
import {
  MODE_PAGE_CONTENT,
  modeRoleLabel,
} from "@/data/modePageContent";
import { attachmentsById } from "@/data/attachments";
import { equipmentById } from "@/data/equipment";
import { perksById } from "@/data/perks";
import { weaponsById } from "@/data/weapons";
import { wildcardsById } from "@/data/wildcards";
import { getItemImageSrc } from "@/lib/icons";
import { SITE_URL } from "@/lib/site";
import { countUsedPoints } from "@/lib/pick10";
import type { GameItem } from "@/types/class";
import type { ItemImageFolder } from "@/lib/icons";

interface Props {
  params: Promise<{ slug: string }>;
}

const ALL_SLUGS = [
  ...FEATURED_LOADOUTS.map((loadout) => loadout.slug),
  ...LOADOUT_HUBS.map((hub) => hub.slug),
];

export function generateStaticParams() {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hub = loadoutHubsBySlug[slug];
  if (hub) {
    return {
      title: { absolute: `${hub.seoTitle} | BO2 Loadouts` },
      description: hub.seoDescription,
      alternates: { canonical: `/loadouts/${hub.slug}` },
      openGraph: {
        title: hub.seoTitle,
        description: hub.seoDescription,
        url: `${SITE_URL}/loadouts/${hub.slug}`,
      },
    };
  }

  const loadout = featuredLoadoutsBySlug[slug];
  if (!loadout) return { title: "Loadout" };
  const mode = MODE_PAGE_CONTENT[slug];
  const title = mode?.h1 ?? loadout.seoTitle;
  const description = mode
    ? `${loadout.seoDescription} Multiple distinct Pick 10 classes included.`
    : loadout.seoDescription;
  return {
    title: { absolute: `${title} | BO2 Loadouts` },
    description,
    alternates: { canonical: `/loadouts/${loadout.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/loadouts/${loadout.slug}`,
    },
  };
}

function Chip({
  item,
  folder,
  href,
}: {
  item: GameItem;
  folder: ItemImageFolder;
  href?: string;
}) {
  const content = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getItemImageSrc(item, folder)} alt="" className="loadout-chip-icon" />
      <span>{item.name}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="loadout-chip loadout-chip--link">
        {content}
      </Link>
    );
  }

  return <span className="loadout-chip">{content}</span>;
}

function chipsFromIds(
  ids: (string | null)[],
  resolve: (id: string) => GameItem | undefined,
  folder: ItemImageFolder,
  hrefFor?: (id: string) => string | undefined,
) {
  return ids
    .filter((id): id is string => Boolean(id))
    .map((id) => {
      const item = resolve(id);
      if (!item) return null;
      return (
        <Chip key={`${folder}-${id}-${item.name}`} item={item} folder={folder} href={hrefFor?.(id)} />
      );
    })
    .filter(Boolean);
}

function HubPage({ hub }: { hub: LoadoutHubDef }) {
  const relatedModes = hub.relatedModeSlugs
    .map((modeSlug) => featuredLoadoutsBySlug[modeSlug])
    .filter(Boolean);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: hub.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <SeoBreadcrumbs
        crumbs={[
          { label: "Loadouts", href: "/loadouts" },
          { label: hub.h1 },
        ]}
      />

      <p className="seo-eyebrow">Loadout hub</p>
      <h1 className="seo-title">{hub.h1}</h1>
      <p className="seo-lead">{hub.intro}</p>
      <p className="seo-lead">{hub.intentNote}</p>

      <SeoSection title="Recommended classes">
        <div className="class-build-card-list">
          {hub.classes.map((cls) => (
            <ClassBuildCard
              key={cls.name}
              title={cls.name}
              role={cls.role}
              why={cls.why}
              build={cls.build}
              headingLevel={2}
            />
          ))}
        </div>
      </SeoSection>

      {relatedModes.length > 0 ? (
        <SeoSection title="Game mode loadouts">
          <ul className="loadout-related">
            {relatedModes.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/loadouts/${entry.slug}`}>
                  {MODE_PAGE_CONTENT[entry.slug]?.h1 ?? entry.name}
                </Link>
                <span> — {entry.tagline}</span>
              </li>
            ))}
          </ul>
        </SeoSection>
      ) : null}

      <SeoSection title="Keep building">
        <ul className="loadout-related">
          {hub.relatedLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </SeoSection>

      {hub.faq.length > 0 ? (
        <SeoSection title="FAQ">
          <dl className="seo-faq">
            {hub.faq.map((item) => (
              <div key={item.q} className="seo-faq-item">
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </SeoSection>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: hub.h1,
            description: hub.seoDescription,
            url: `${SITE_URL}/loadouts/${hub.slug}`,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}

export default async function LoadoutDetailPage({ params }: Props) {
  const { slug } = await params;
  const hub = loadoutHubsBySlug[slug];
  if (hub) return <HubPage hub={hub} />;

  const loadout = featuredLoadoutsBySlug[slug];
  if (!loadout) notFound();

  const mode = MODE_PAGE_CONTENT[slug];
  const { build } = loadout;
  const primary = build.primaryWeaponId
    ? weaponsById[build.primaryWeaponId]
    : null;
  const secondary = build.secondaryWeaponId
    ? weaponsById[build.secondaryWeaponId]
    : null;
  const points = countUsedPoints(build);
  const builderHref = getBuilderHref(loadout);
  const relatedModes = (mode?.relatedModeSlugs ?? [])
    .map((modeSlug) => featuredLoadoutsBySlug[modeSlug])
    .filter(Boolean);
  const related = FEATURED_LOADOUTS.filter(
    (entry) => entry.group === loadout.group && entry.slug !== loadout.slug,
  ).slice(0, 4);

  const faqJsonLd = mode?.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: mode.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;

  return (
    <>
      <SeoBreadcrumbs
        crumbs={[
          { label: "Loadouts", href: "/loadouts" },
          { label: mode?.h1 ?? loadout.name },
        ]}
      />

      {mode ? (
        <>
          <p className="seo-eyebrow">Game mode loadouts</p>
          <h1 className="seo-title">{mode.h1}</h1>
          <p className="seo-lead">{mode.intro}</p>
          {mode.modeTips.length > 0 ? (
            <ul className="seo-tip-list">
              {mode.modeTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          ) : null}
        </>
      ) : (
        <div className="loadout-detail-hero">
          {primary ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={getItemImageSrc(primary, "weapons")}
              alt=""
              className="loadout-detail-gun"
            />
          ) : null}
          <div>
            <p className="seo-eyebrow">Featured Loadout</p>
            <h1 className="seo-title">{loadout.name}</h1>
            <p className="loadout-detail-tag">{loadout.tagline}</p>
            <p className="seo-lead">{loadout.description}</p>
            <div className="loadout-detail-actions">
              <Link href={builderHref} className="seo-cta seo-cta-lg">
                Open in Class Builder
              </Link>
              <span className="loadout-detail-points">
                {points} / 10 Pick 10
              </span>
            </div>
            {loadout.goals.length > 0 ? (
              <p className="loadout-detail-goals">
                Good for: {loadout.goals.join(" · ")}
              </p>
            ) : null}
          </div>
        </div>
      )}

      {mode ? (
        <SeoSection title="Recommended classes">
          <div className="class-build-card-list">
            <ClassBuildCard
              title={loadout.name}
              role="Featured"
              why={loadout.description}
              build={build}
              headingLevel={2}
            />
            {mode.extraClasses.map((extra) => (
              <ClassBuildCard
                key={extra.label}
                title={extra.label}
                role={modeRoleLabel(extra.role)}
                why={extra.why}
                build={extra.build}
                headingLevel={2}
              />
            ))}
          </div>
        </SeoSection>
      ) : null}

      {!mode ? (
        <>
          <SeoSection title="Primary">
            <div className="loadout-chip-row">
              {primary ? (
                <Chip
                  item={primary}
                  folder="weapons"
                  href={`/weapons/${primary.id}`}
                />
              ) : (
                <span className="seo-lead">No primary</span>
              )}
              {chipsFromIds(
                build.primaryAttachmentIds,
                (id) => attachmentsById[id],
                "attachments",
                (id) => `/attachments/${id}`,
              )}
            </div>
          </SeoSection>

          <SeoSection title="Secondary">
            <div className="loadout-chip-row">
              {secondary ? (
                <Chip
                  item={secondary}
                  folder="weapons"
                  href={`/weapons/${secondary.id}`}
                />
              ) : (
                <span className="seo-lead">No secondary</span>
              )}
              {chipsFromIds(
                build.secondaryAttachmentIds,
                (id) => attachmentsById[id],
                "attachments",
                (id) => `/attachments/${id}`,
              )}
            </div>
          </SeoSection>

          <SeoSection title="Perks">
            <div className="loadout-chip-row">
              {chipsFromIds(
                [...build.perk1Ids, ...build.perk2Ids, ...build.perk3Ids],
                (id) => perksById[id],
                "perks",
                (id) => `/perks/${id}`,
              )}
            </div>
          </SeoSection>

          <SeoSection title="Equipment">
            <div className="loadout-chip-row">
              {chipsFromIds(
                [...build.lethalIds, ...build.tacticalIds],
                (id) => equipmentById[id],
                "equipment",
                (id) => `/equipment/${id}`,
              )}
              {!build.lethalIds.some(Boolean) &&
              !build.tacticalIds.some(Boolean) ? (
                <span className="seo-lead">
                  No equipment — points spent elsewhere
                </span>
              ) : null}
            </div>
          </SeoSection>

          <SeoSection title="Wildcards">
            <div className="loadout-chip-row">
              {chipsFromIds(
                build.wildcardIds,
                (id) => wildcardsById[id as keyof typeof wildcardsById],
                "wildcards",
                (id) => `/wildcards/${id}`,
              )}
              {!build.wildcardIds.some(Boolean) ? (
                <span className="seo-lead">No wildcards</span>
              ) : null}
            </div>
          </SeoSection>
        </>
      ) : null}

      {loadout.streaksNote ? (
        <SeoSection title="Scorestreaks">
          <p className="seo-lead">{loadout.streaksNote}</p>
        </SeoSection>
      ) : null}

      {mode?.faq?.length ? (
        <SeoSection title="FAQ">
          <dl className="seo-faq">
            {mode.faq.map((item) => (
              <div key={item.q} className="seo-faq-item">
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </SeoSection>
      ) : null}

      {relatedModes.length > 0 ? (
        <SeoSection title="Related game modes">
          <ul className="loadout-related">
            {relatedModes.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/loadouts/${entry.slug}`}>
                  {MODE_PAGE_CONTENT[entry.slug]?.h1 ?? entry.name}
                </Link>
                <span> — {entry.tagline}</span>
              </li>
            ))}
          </ul>
        </SeoSection>
      ) : related.length > 0 ? (
        <SeoSection title="Related loadouts">
          <ul className="loadout-related">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/loadouts/${entry.slug}`}>{entry.name}</Link>
                <span> — {entry.tagline}</span>
              </li>
            ))}
          </ul>
        </SeoSection>
      ) : null}

      <p className="seo-lead">
        <Link href="/loadouts" style={{ color: "var(--accent)" }}>
          All featured loadouts
        </Link>
        {" · "}
        <Link href="/loadouts/best-classes" style={{ color: "var(--accent)" }}>
          Best classes hub
        </Link>
        {" · "}
        <Link href="/builder" style={{ color: "var(--accent)" }}>
          Class builder
        </Link>
        {" · "}
        <Link href="/guide/pick-10" style={{ color: "var(--accent)" }}>
          How Pick 10 works
        </Link>
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: mode?.h1 ?? loadout.seoTitle,
            description: loadout.seoDescription,
            url: `${SITE_URL}/loadouts/${loadout.slug}`,
            significantLink: getAbsoluteBuilderHref(loadout),
          }),
        }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
    </>
  );
}
