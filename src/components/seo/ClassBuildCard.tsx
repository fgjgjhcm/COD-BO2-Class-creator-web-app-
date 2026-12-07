import Link from "next/link";
import type { ClassBuild } from "@/types/class";
import { attachmentsById } from "@/data/attachments";
import { equipmentById } from "@/data/equipment";
import { perksById } from "@/data/perks";
import { weaponsById } from "@/data/weapons";
import { wildcardsById } from "@/data/wildcards";
import { getItemImageSrc } from "@/lib/icons";
import { countUsedPoints } from "@/lib/pick10";
import { getBuilderHrefForBuild } from "@/lib/seo/builderHref";
import { Pick10SpendLabel } from "@/components/seo/Pick10SpendLabel";
import type { GameItem } from "@/types/class";
import type { ItemImageFolder } from "@/lib/icons";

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
        <Chip
          key={`${folder}-${id}-${item.name}`}
          item={item}
          folder={folder}
          href={hrefFor?.(id)}
        />
      );
    })
    .filter(Boolean);
}

export function ClassBuildCard({
  title,
  role,
  why,
  build,
  headingLevel = 3,
  moreHref,
  moreLabel = "View loadout page",
}: {
  title: string;
  role?: string;
  why?: string;
  build: ClassBuild;
  headingLevel?: 2 | 3;
  moreHref?: string;
  moreLabel?: string;
}) {
  const primary = build.primaryWeaponId
    ? weaponsById[build.primaryWeaponId]
    : null;
  const secondary = build.secondaryWeaponId
    ? weaponsById[build.secondaryWeaponId]
    : null;
  const points = countUsedPoints(build);
  const builderHref = getBuilderHrefForBuild(build);
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className="class-build-card">
      <div className="class-build-card-head">
        {primary ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={getItemImageSrc(primary, "weapons")}
            alt=""
            className="class-build-card-gun"
          />
        ) : null}
        <div>
          {role ? <p className="class-build-card-role">{role}</p> : null}
          <HeadingTag className="class-build-card-title">{title}</HeadingTag>
          {why ? <p className="class-build-card-why">{why}</p> : null}
          <div className="class-build-card-actions">
            <Link href={builderHref} className="seo-cta">
              Open in Class Builder
            </Link>
            <Pick10SpendLabel points={points} hasPrimary={Boolean(primary)} />
            {moreHref ? (
              <Link href={moreHref} className="weapon-class-card-more">
                {moreLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <div className="class-build-card-chips">
        <div className="loadout-chip-row">
          {primary ? (
            <Chip
              item={primary}
              folder="weapons"
              href={`/weapons/${primary.id}`}
            />
          ) : null}
          {chipsFromIds(
            build.primaryAttachmentIds,
            (id) => attachmentsById[id],
            "attachments",
            (id) => `/attachments/${id}`,
          )}
          {secondary ? (
            <Chip
              item={secondary}
              folder="weapons"
              href={`/weapons/${secondary.id}`}
            />
          ) : null}
          {chipsFromIds(
            build.secondaryAttachmentIds,
            (id) => attachmentsById[id],
            "attachments",
            (id) => `/attachments/${id}`,
          )}
        </div>
        <div className="loadout-chip-row">
          {chipsFromIds(
            [...build.perk1Ids, ...build.perk2Ids, ...build.perk3Ids],
            (id) => perksById[id],
            "perks",
            (id) => `/perks/${id}`,
          )}
          {chipsFromIds(
            [...build.lethalIds, ...build.tacticalIds],
            (id) => equipmentById[id],
            "equipment",
            (id) => `/equipment/${id}`,
          )}
          {chipsFromIds(
            build.wildcardIds,
            (id) => wildcardsById[id as keyof typeof wildcardsById],
            "wildcards",
            (id) => `/wildcards/${id}`,
          )}
        </div>
      </div>
    </article>
  );
}
