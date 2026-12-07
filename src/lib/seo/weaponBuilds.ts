import type { ClassBuild, Weapon, WeaponCategory } from "@/types/class";
import {
  defineBuild,
  FEATURED_LOADOUTS,
  getBuilderHref,
  type FeaturedLoadoutDef,
} from "@/data/featuredLoadouts";
import { encodeBuild } from "@/lib/share";
import { weaponSupportsAttachments } from "@/data/weapons";
import {
  attachmentsById,
  isAttachmentCompatibleWithWeapon,
} from "@/data/attachments";

export type WeaponClassVariant =
  | "rush"
  | "balanced"
  | "stealth"
  | "objective"
  | "long_range";

export interface WeaponRecommendedClass {
  id: string;
  variant: WeaponClassVariant;
  label: string;
  blurb: string;
  build: ClassBuild;
  builderHref: string;
  /** True when sourced from featured loadouts rather than a generated template */
  fromFeatured?: boolean;
  featuredSlug?: string;
}

export const VARIANT_LABELS: Record<WeaponClassVariant, string> = {
  rush: "Aggressive / rush",
  balanced: "Balanced",
  stealth: "Stealth",
  objective: "Objective",
  long_range: "Long-range",
};

function pickAttachments(weapon: Weapon, ids: string[], count: number): string[] {
  if (!weaponSupportsAttachments(weapon)) return [];
  const picked: string[] = [];
  for (const id of ids) {
    const attachment = attachmentsById[id];
    if (!attachment) continue;
    if (!isAttachmentCompatibleWithWeapon(attachment, weapon)) continue;
    picked.push(id);
    if (picked.length >= count) break;
  }
  return picked;
}

function variantsForCategory(category: WeaponCategory): WeaponClassVariant[] {
  switch (category) {
    case "smg":
    case "shotgun":
      return ["rush", "balanced", "stealth", "objective"];
    case "assault_rifle":
      return ["rush", "balanced", "stealth", "objective", "long_range"];
    case "lmg":
      return ["balanced", "objective", "long_range"];
    case "sniper":
      return ["balanced", "stealth", "long_range"];
    case "pistol":
      return ["balanced", "stealth"];
    case "launcher":
    case "special":
      return ["balanced", "objective"];
    default:
      return ["balanced"];
  }
}

function buildVariant(weapon: Weapon, variant: WeaponClassVariant): ClassBuild | null {
  if (weapon.slot !== "primary") {
    // Secondaries: keep simple — weapon + a couple perks, no over-budget templates.
    if (variant !== "balanced" && variant !== "stealth") return null;
    if (weapon.category === "launcher" || weapon.id === "ballistic_knife") {
      return defineBuild({
        name: `${weapon.name} ${VARIANT_LABELS[variant]}`,
        secondaryWeaponId: weapon.id,
        perk1Ids: variant === "stealth" ? ["ghost"] : ["lightweight"],
        perk2Ids: ["scavenger"],
        perk3Ids: weapon.category === "launcher" ? ["engineer"] : ["dexterity"],
        lethalIds: ["semtex"],
      });
    }
    const atts = pickAttachments(
      weapon,
      variant === "stealth"
        ? ["suppressor", "fast_mag"]
        : ["fast_mag", "extended_mag"],
      1,
    );
    return defineBuild({
      name: `${weapon.name} ${VARIANT_LABELS[variant]}`,
      secondaryWeaponId: weapon.id,
      secondaryAttachmentIds: atts,
      perk1Ids: variant === "stealth" ? ["ghost"] : ["lightweight"],
      perk2Ids: ["fast_hands"],
      perk3Ids: ["dexterity"],
    });
  }

  switch (variant) {
    case "rush": {
      const atts = pickAttachments(
        weapon,
        weapon.category === "smg" || weapon.category === "shotgun"
          ? ["long_barrel", "fast_mag", "quickdraw"]
          : ["grip", "fast_mag", "quickdraw"],
        2,
      );
      return defineBuild({
        name: `${weapon.name} Rush`,
        primaryWeaponId: weapon.id,
        primaryAttachmentIds: atts,
        perk1Ids: ["lightweight"],
        perk2Ids: ["toughness", "scavenger"],
        perk3Ids: ["dexterity"],
        lethalIds: ["semtex"],
        tacticalIds: ["concussion"],
        wildcardIds: ["perk2_greed"],
      });
    }
    case "balanced": {
      const atts = pickAttachments(
        weapon,
        weapon.category === "sniper"
          ? ["ballistics_cpu", "fast_mag", "variable_zoom", "suppressor"]
          : ["grip", "stock", "fast_mag", "long_barrel", "quickdraw"],
        3,
      );
      return defineBuild({
        name: `${weapon.name} Balanced`,
        primaryWeaponId: weapon.id,
        primaryAttachmentIds: atts,
        secondaryWeaponId: "five_seven",
        perk1Ids: ["lightweight"],
        perk2Ids: ["toughness"],
        perk3Ids: ["dexterity"],
        lethalIds: ["semtex"],
        wildcardIds: atts.length >= 3 ? ["primary_gunfighter"] : [],
      });
    }
    case "stealth": {
      const atts = pickAttachments(
        weapon,
        ["suppressor", "stock", "fast_mag", "long_barrel"],
        2,
      );
      return defineBuild({
        name: `${weapon.name} Stealth`,
        primaryWeaponId: weapon.id,
        primaryAttachmentIds: atts,
        perk1Ids: ["ghost", "lightweight"],
        perk2Ids: ["toughness"],
        perk3Ids: ["dead_silence"],
        lethalIds: ["semtex"],
        tacticalIds: ["smoke_grenade"],
        wildcardIds: ["perk1_greed"],
      });
    }
    case "objective": {
      const atts = pickAttachments(
        weapon,
        ["grip", "fast_mag", "stock", "long_barrel"],
        2,
      );
      return defineBuild({
        name: `${weapon.name} Objective`,
        primaryWeaponId: weapon.id,
        primaryAttachmentIds: atts,
        perk1Ids: ["flak_jacket"],
        perk2Ids: ["toughness", "scavenger"],
        perk3Ids: ["tactical_mask"],
        lethalIds: ["claymore"],
        tacticalIds: ["trophy_system"],
        wildcardIds: ["perk2_greed"],
      });
    }
    case "long_range": {
      const atts = pickAttachments(
        weapon,
        weapon.category === "sniper"
          ? ["variable_zoom", "ballistics_cpu", "suppressor", "stock"]
          : ["stock", "grip", "target_finder", "fast_mag"],
        3,
      );
      return defineBuild({
        name: `${weapon.name} Long Range`,
        primaryWeaponId: weapon.id,
        primaryAttachmentIds: atts,
        secondaryWeaponId: "five_seven",
        perk1Ids: weapon.category === "sniper" ? ["ghost"] : ["lightweight"],
        perk2Ids: ["toughness"],
        perk3Ids: weapon.category === "sniper" ? ["dead_silence"] : ["dexterity"],
        lethalIds: ["semtex"],
        wildcardIds: atts.length >= 3 ? ["primary_gunfighter"] : [],
      });
    }
    default:
      return null;
  }
}

const VARIANT_BLURBS: Record<WeaponClassVariant, string> = {
  rush: "Close-range pressure with Lightweight and Dexterity — challenge, reset, repeat.",
  balanced: "A flexible Pick 10 spend for general multiplayer lobbies.",
  stealth: "Off the radar and quieter footsteps for flanks and SnD-style rounds.",
  objective: "Survive explosives and hold space on flags, hills, and bombsites.",
  long_range: "Attachments and pacing aimed at longer sightlines.",
};

function builderHrefForBuild(build: ClassBuild): string {
  return `/builder?c=${encodeBuild(build)}`;
}

/**
 * Recommended classes for a weapon page:
 * generated playstyle variants + any featured loadouts that already use the gun.
 */
export function getWeaponRecommendedClasses(
  weapon: Weapon,
): WeaponRecommendedClass[] {
  const generated: WeaponRecommendedClass[] = [];

  for (const variant of variantsForCategory(weapon.category)) {
    try {
      const build = buildVariant(weapon, variant);
      if (!build) continue;
      generated.push({
        id: `${weapon.id}-${variant}`,
        variant,
        label: VARIANT_LABELS[variant],
        blurb: VARIANT_BLURBS[variant],
        build,
        builderHref: builderHrefForBuild(build),
      });
    } catch {
      // Skip over-budget or invalid templates rather than breaking the page.
    }
  }

  const featured: WeaponRecommendedClass[] = FEATURED_LOADOUTS.filter(
    (loadout: FeaturedLoadoutDef) =>
      loadout.build.primaryWeaponId === weapon.id ||
      loadout.build.secondaryWeaponId === weapon.id,
  ).map((loadout) => ({
    id: `featured-${loadout.slug}`,
    variant: "balanced" as WeaponClassVariant,
    label: loadout.name,
    blurb: loadout.tagline,
    build: loadout.build,
    builderHref: getBuilderHref(loadout),
    fromFeatured: true,
    featuredSlug: loadout.slug,
  }));

  // Featured first (mode-proven), then generated variants not redundant by name.
  const featuredNames = new Set(featured.map((c) => c.label.toLowerCase()));
  const rest = generated.filter((c) => !featuredNames.has(c.label.toLowerCase()));
  return [...featured, ...rest].slice(0, 6);
}
