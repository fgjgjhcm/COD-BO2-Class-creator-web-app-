"use client";

import { useMemo, useState } from "react";
import type { ClassBuild, WeaponCategory } from "@/types/class";
import { ClassBuildCard } from "@/components/seo/ClassBuildCard";
import { getWeaponCategoryLabel } from "@/lib/items";
import { countUsedPoints } from "@/lib/pick10";
import {
  DEFAULT_RANDOM_OPTIONS,
  PRIMARY_GENERATOR_CATEGORIES,
  SECONDARY_GENERATOR_CATEGORIES,
  generateRandomClass,
  type RandomClassOptions,
} from "@/lib/randomClass";
import { getBuilderHrefForBuild } from "@/lib/seo/builderHref";
import { buildShareUrl } from "@/lib/share";

function categoryList(secondaryOnly: boolean): WeaponCategory[] {
  return secondaryOnly
    ? SECONDARY_GENERATOR_CATEGORIES
    : PRIMARY_GENERATOR_CATEGORIES;
}

export function RandomClassGenerator({
  initialBuild,
}: {
  initialBuild: ClassBuild;
}) {
  const [secondaryOnly, setSecondaryOnly] = useState(false);
  const [fillAllTen, setFillAllTen] = useState(true);
  const [category, setCategory] = useState<WeaponCategory | null>(null);
  const [build, setBuild] = useState(initialBuild);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

  const options: RandomClassOptions = useMemo(
    () => ({
      ...DEFAULT_RANDOM_OPTIONS,
      secondaryOnly,
      fillAllTen,
      category,
    }),
    [secondaryOnly, fillAllTen, category],
  );

  const points = countUsedPoints(build);
  const builderHref = getBuilderHrefForBuild(build);
  const chips = categoryList(secondaryOnly);

  function roll(nextOptions = options) {
    setShareMessage(null);
    setBuild(generateRandomClass(nextOptions));
  }

  function toggleSecondaryOnly() {
    const next = !secondaryOnly;
    const allowed = new Set(categoryList(next));
    const nextCategory = category && allowed.has(category) ? category : null;
    setSecondaryOnly(next);
    setCategory(nextCategory);
  }

  async function copyShareLink() {
    const url =
      typeof window !== "undefined"
        ? buildShareUrl(build, `${window.location.origin}/builder`)
        : builderHref;
    try {
      await navigator.clipboard.writeText(url);
      setShareMessage("Builder ?c= link copied");
    } catch {
      setShareMessage("Copy the Open in Class Builder URL to share");
    }
  }

  return (
    <div className="random-class-tool">
      <div className="random-class-toolbar">
        <button
          type="button"
          className="seo-cta seo-cta-lg random-class-roll"
          onClick={() => roll(options)}
        >
          Roll random class
        </button>
        <span className="loadout-detail-points">{points} / 10 Pick 10</span>
      </div>

      <fieldset className="random-class-fieldset">
        <legend className="random-class-legend">Weapon category</legend>
        <div className="random-class-chips" role="group" aria-label="Weapon category">
          <button
            type="button"
            className={`random-class-chip${category === null ? " is-active" : ""}`}
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
          >
            Any
          </button>
          {chips.map((id) => (
            <button
              key={id}
              type="button"
              className={`random-class-chip${category === id ? " is-active" : ""}`}
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
            >
              {getWeaponCategoryLabel(id)}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="random-class-toggles">
        <button
          type="button"
          className={`random-class-toggle${secondaryOnly ? " is-active" : ""}`}
          aria-pressed={secondaryOnly}
          onClick={toggleSecondaryOnly}
        >
          <span className="random-class-toggle-label">Secondary only</span>
          <span className="random-class-toggle-hint">
            No primary. Pistols, launchers, Crossbow, or Ballistic Knife.
          </span>
        </button>
        <button
          type="button"
          className={`random-class-toggle${fillAllTen ? " is-active" : ""}`}
          aria-pressed={fillAllTen}
          onClick={() => setFillAllTen((value) => !value)}
        >
          <span className="random-class-toggle-label">Always spend 10/10</span>
          <span className="random-class-toggle-hint">
            Exact full Pick 10. Off still stays at or under ten points.
          </span>
        </button>
      </div>

      <div aria-live="polite">
        <ClassBuildCard
          title={build.name}
          role={secondaryOnly ? "Random secondary class" : "Random Pick 10"}
          why="Legal Create-a-Class spend from the same BO2 catalogs and Pick 10 rules as the builder. Open it with the existing ?c= share link, then post to Community from the builder if you want it public."
          build={build}
          headingLevel={2}
        />
      </div>

      <div className="random-class-share">
        <button type="button" className="seo-cta" onClick={copyShareLink}>
          Copy builder share link
        </button>
        <p className="random-class-community">
          Publishing is manual: open the class in the builder, then use Post to
          Community. This page does not create accounts or publish loadouts.
        </p>
        {shareMessage ? (
          <p className="random-class-share-status" role="status">
            {shareMessage}
          </p>
        ) : null}
      </div>
    </div>
  );
}
