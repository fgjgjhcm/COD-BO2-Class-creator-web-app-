import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClassBuildCard } from "@/components/seo/ClassBuildCard";
import { ItemHero } from "@/components/seo/ItemHero";
import { SeoSection } from "@/components/seo/ItemGrid";
import { FEATURED_LOADOUTS } from "@/data/featuredLoadouts";
import { perks, perksById } from "@/data/perks";
import { getPerkBuilderHref } from "@/lib/seo/builderHref";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return perks.map((perk) => ({ id: perk.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const perk = perksById[id];
  if (!perk) return { title: "Perk" };
  return {
    title: `${perk.name} BO2 – Perk ${perk.tier} Effect & Class Ideas`,
    description: `${perk.name} (Perk ${perk.tier}) in Black Ops 2 Pick 10: ${perk.description ?? "Create-a-Class perk reference."} See featured loadouts and open the class builder.`,
    alternates: { canonical: `/perks/${perk.id}` },
  };
}

export default async function PerkDetailPage({ params }: Props) {
  const { id } = await params;
  const perk = perksById[id];
  if (!perk) notFound();

  const featured = FEATURED_LOADOUTS.filter((loadout) => {
    const ids = [
      ...loadout.build.perk1Ids,
      ...loadout.build.perk2Ids,
      ...loadout.build.perk3Ids,
    ];
    return ids.includes(perk.id);
  }).slice(0, 4);

  const greedHref =
    perk.tier === 1
      ? "/wildcards/perk1_greed"
      : perk.tier === 2
        ? "/wildcards/perk2_greed"
        : "/wildcards/perk3_greed";
  const greedLabel = `Perk ${perk.tier} Greed`;

  return (
    <>
      <ItemHero
        item={perk}
        folder="perks"
        eyebrow={`Perk ${perk.tier}`}
        title={perk.name}
        description={perk.description}
        ctaHref={getPerkBuilderHref(perk)}
        ctaLabel={`Build with ${perk.name}`}
      />

      <SeoSection title="In Pick 10">
        <p className="seo-lead">
          {perk.name} costs 1 allocation point in Create-a-Class. Pair it with{" "}
          <Link href={greedHref} style={{ color: "var(--accent)" }}>
            {greedLabel}
          </Link>{" "}
          to run a second Perk {perk.tier}. Read the{" "}
          <Link href="/guide/pick-10" style={{ color: "var(--accent)" }}>
            Pick 10 guide
          </Link>
          , open the{" "}
          <Link href="/builder" style={{ color: "var(--accent)" }}>
            class builder
          </Link>
          , or browse more{" "}
          <Link href="/perks" style={{ color: "var(--accent)" }}>
            BO2 perks
          </Link>
          .
        </p>
      </SeoSection>

      {featured.length > 0 ? (
        <SeoSection title={`Featured classes with ${perk.name}`}>
          <p className="seo-lead">
            Each card shows the Pick 10 total (including wildcard costs) and
            opens the same class in the builder via <code>?c=</code>.
          </p>
          <div className="class-build-card-list">
            {featured.map((loadout) => (
              <ClassBuildCard
                key={loadout.slug}
                title={loadout.name}
                role={loadout.tagline}
                why={loadout.description}
                build={loadout.build}
                moreHref={`/loadouts/${loadout.slug}`}
              />
            ))}
          </div>
        </SeoSection>
      ) : null}
    </>
  );
}
