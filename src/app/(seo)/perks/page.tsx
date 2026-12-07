import type { Metadata } from "next";
import Link from "next/link";
import { ItemGrid, SeoSection } from "@/components/seo/ItemGrid";
import { getPerksByTier } from "@/data/perks";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "BO2 Perks List – Perk 1, 2 & 3 for Pick 10 Create-a-Class" },
  description:
    "Black Ops 2 perks by tier: Lightweight, Ghost, Toughness, Scavenger, Dexterity, Dead Silence, and the rest of Perk 1–3. Each perk costs one Pick 10 point.",
  alternates: { canonical: "/perks" },
  openGraph: {
    title: "BO2 Perks List – Perk 1, 2 & 3",
    description:
      "Every Black Ops II Create-a-Class perk, grouped by tier, with class builder links.",
    url: `${SITE_URL}/perks`,
  },
};

export default function PerksIndexPage() {
  return (
    <>
      <p className="seo-eyebrow">Create-a-Class</p>
      <h1 className="seo-title">BO2 Perks</h1>
      <p className="seo-lead">
        All three perk tiers from Black Ops 2 Create-a-Class. Each perk spends
        one Pick 10 point. Perk Greed wildcards double a single tier. Open a
        perk page, then the{" "}
        <Link href="/builder">class builder</Link>, or start from{" "}
        <Link href="/loadouts/best-classes">recommended classes</Link>.
      </p>

      {([1, 2, 3] as const).map((tier) => (
        <SeoSection
          key={tier}
          title={
            tier === 1
              ? "Perk 1 — movement, streaks, UAV"
              : tier === 2
                ? "Perk 2 — flinch, ammo, swaps"
                : "Perk 3 — sprint-out, silence, equipment"
          }
        >
          <ItemGrid
            items={getPerksByTier(tier).map((perk) => ({
              href: `/perks/${perk.id}`,
              item: perk,
              folder: "perks",
              meta: perk.description,
            }))}
          />
        </SeoSection>
      ))}

      <SeoSection title="Wildcards that change perk slots">
        <p className="seo-lead">
          <Link href="/wildcards/perk1_greed">Perk 1 Greed</Link>,{" "}
          <Link href="/wildcards/perk2_greed">Perk 2 Greed</Link>, and{" "}
          <Link href="/wildcards/perk3_greed">Perk 3 Greed</Link> each cost a
          point and unlock a second perk in that tier. See the{" "}
          <Link href="/guide/pick-10">Pick 10 guide</Link> for the full budget.
        </p>
      </SeoSection>
    </>
  );
}
