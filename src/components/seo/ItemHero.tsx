import Link from "next/link";
import type { GameItem } from "@/types/class";
import { getItemImageSrc, type ItemImageFolder } from "@/lib/icons";

export function ItemHero({
  item,
  folder,
  eyebrow,
  title,
  description,
  ctaHref = "/builder",
  ctaLabel = "Open Class Builder",
}: {
  item: GameItem;
  folder: ItemImageFolder;
  eyebrow: string;
  title: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="seo-hero">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={getItemImageSrc(item, folder)}
        alt=""
        className="seo-hero-icon"
      />
      <div>
        <p className="seo-eyebrow">{eyebrow}</p>
        <h1 className="seo-title">{title}</h1>
        {description ? <p className="seo-lead">{description}</p> : null}
        <Link href={ctaHref} className="seo-cta seo-cta-inline">
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
