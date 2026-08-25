import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ItemHero } from "@/components/seo/ItemHero";
import { SeoSection } from "@/components/seo/ItemGrid";
import { FEATURED_LOADOUTS } from "@/data/featuredLoadouts";
import { perks, perksById } from "@/data/perks";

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

  return (
    <>
      <ItemHero
        item={perk}
        folder="perks"
        eyebrow={`Perk ${perk.tier}`}
        title={perk.name}
        description={perk.description}
        ctaLabel={`Build with ${perk.name}`}
      />

      <SeoSection title="In Pick 10">
        <p className="seo-lead">
          {perk.name} costs 1 allocation point in Create-a-Class. Read the{" "}
          <Link href="/guide/pick-10" style={{ color: "var(--accent)" }}>
            Pick 10 guide
          </Link>{" "}
          or browse more{" "}
          <Link href="/perks" style={{ color: "var(--accent)" }}>
            BO2 perks
          </Link>
          .
        </p>
      </SeoSection>

      {featured.length > 0 ? (
        <SeoSection title={`Featured classes with ${perk.name}`}>
          <ul className="seo-related-list">
            {featured.map((loadout) => (
              <li key={loadout.slug}>
                <Link href={`/loadouts/${loadout.slug}`}>{loadout.seoTitle}</Link>
              </li>
            ))}
          </ul>
        </SeoSection>
      ) : null}
    </>
  );
}
