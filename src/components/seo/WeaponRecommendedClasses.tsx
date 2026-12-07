import Link from "next/link";
import {
  VARIANT_LABELS,
  type WeaponRecommendedClass,
} from "@/lib/seo/weaponBuilds";
import { weaponsById } from "@/data/weapons";
import { attachmentsById } from "@/data/attachments";
import { perksById } from "@/data/perks";
import { equipmentById } from "@/data/equipment";
import { wildcardsById } from "@/data/wildcards";
import { getItemImageSrc } from "@/lib/icons";
import { countUsedPoints } from "@/lib/pick10";
import { Pick10SpendLabel } from "@/components/seo/Pick10SpendLabel";
import type { WildcardId } from "@/types/class";

function chip(
  id: string | null | undefined,
  kind: "weapons" | "attachments" | "perks" | "equipment" | "wildcards",
) {
  if (!id) return null;
  const item =
    kind === "weapons"
      ? weaponsById[id]
      : kind === "attachments"
        ? attachmentsById[id]
        : kind === "perks"
          ? perksById[id]
          : kind === "equipment"
            ? equipmentById[id]
            : wildcardsById[id as WildcardId];
  if (!item) return null;
  const href =
    kind === "weapons"
      ? `/weapons/${id}`
      : kind === "attachments"
        ? `/attachments/${id}`
        : kind === "perks"
          ? `/perks/${id}`
          : kind === "equipment"
            ? `/equipment/${id}`
            : `/wildcards/${id}`;
  const body = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={getItemImageSrc(item, kind)} alt="" className="weapon-class-chip-icon" />
      <span>{item.name}</span>
    </>
  );
  return (
    <Link key={`${kind}-${id}`} href={href} className="weapon-class-chip">
      {body}
    </Link>
  );
}

export function WeaponRecommendedClasses({
  classes,
}: {
  classes: WeaponRecommendedClass[];
}) {
  if (classes.length === 0) return null;

  return (
    <ul className="weapon-class-list">
      {classes.map((entry) => {
        const { build } = entry;
        const points = countUsedPoints(build);
        return (
          <li key={entry.id} className="weapon-class-card">
            <div className="weapon-class-card-head">
              <h3 className="weapon-class-card-title">{entry.label}</h3>
              {entry.fromFeatured && entry.featuredSlug ? (
                <Link
                  href={`/loadouts/${entry.featuredSlug}`}
                  className="weapon-class-card-tag"
                >
                  Featured
                </Link>
              ) : (
                <span className="weapon-class-card-tag">
                  {VARIANT_LABELS[entry.variant]}
                </span>
              )}
            </div>
            <p className="weapon-class-card-blurb">{entry.blurb}</p>
            <div className="weapon-class-chip-row">
              {chip(build.primaryWeaponId, "weapons")}
              {build.primaryAttachmentIds.map((id) => chip(id, "attachments"))}
              {chip(build.secondaryWeaponId, "weapons")}
              {build.secondaryAttachmentIds.map((id) => chip(id, "attachments"))}
              {build.perk1Ids.map((id) => chip(id, "perks"))}
              {build.perk2Ids.map((id) => chip(id, "perks"))}
              {build.perk3Ids.map((id) => chip(id, "perks"))}
              {build.lethalIds.map((id) => chip(id, "equipment"))}
              {build.tacticalIds.map((id) => chip(id, "equipment"))}
              {build.wildcardIds.map((id) => chip(id, "wildcards"))}
            </div>
            <div className="weapon-class-card-actions">
              <Link href={entry.builderHref} className="seo-cta">
                Open in Class Builder
              </Link>
              <Pick10SpendLabel
                points={points}
                hasPrimary={Boolean(build.primaryWeaponId)}
              />
              {entry.featuredSlug ? (
                <Link href={`/loadouts/${entry.featuredSlug}`} className="weapon-class-card-more">
                  View loadout page
                </Link>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
