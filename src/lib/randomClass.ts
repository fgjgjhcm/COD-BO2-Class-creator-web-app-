import type { ClassBuild, PerkTier, Weapon, WeaponCategory, WildcardId } from "@/types/class";
import { getAttachmentsForWeaponSlot } from "@/data/attachments";
import { getEquipmentByType } from "@/data/equipment";
import { getPerksByTier } from "@/data/perks";
import {
  getPrimaryWeapons,
  getSecondaryWeapons,
  weaponsById,
  weaponSupportsAttachments,
} from "@/data/weapons";
import { wildcards } from "@/data/wildcards";
import {
  collectLegalIssues,
  collectUnutilizedWildcardIssues,
} from "@/lib/classLegality";
import {
  countUsedPoints,
  createEmptyBuild,
  getSlotLimits,
  sanitizeBuild,
} from "@/lib/pick10";
import { PICK_10_MAX } from "@/types/class";

export const PRIMARY_GENERATOR_CATEGORIES: WeaponCategory[] = [
  "assault_rifle",
  "smg",
  "lmg",
  "sniper",
  "shotgun",
  "special",
];

export const SECONDARY_GENERATOR_CATEGORIES: WeaponCategory[] = [
  "pistol",
  "launcher",
  "special",
];

export interface RandomClassOptions {
  /** Filter the main gun by catalog category. */
  category?: WeaponCategory | null;
  /** No primary; true secondaries only (pistols, launchers, Crossbow, Ballistic Knife). */
  secondaryOnly?: boolean;
  /** Spend exactly 10/10. When false, still legal and at most 10. */
  fillAllTen?: boolean;
}

export const DEFAULT_RANDOM_OPTIONS: RandomClassOptions = {
  category: null,
  secondaryOnly: false,
  fillAllTen: true,
};

const ALL_WILDCARDS = wildcards.map((wildcard) => wildcard.id);

/** Deterministic RNG for SSR samples (Mulberry32). */
export function createSeededRng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: readonly T[], rng: () => number): T | undefined {
  if (items.length === 0) return undefined;
  return items[Math.floor(rng() * items.length)];
}

function shuffled<T>(items: readonly T[], rng: () => number): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const current = next[i]!;
    next[i] = next[j]!;
    next[j] = current;
  }
  return next;
}

function clone(build: ClassBuild): ClassBuild {
  return sanitizeBuild({
    ...build,
    primaryAttachmentIds: [...build.primaryAttachmentIds],
    secondaryAttachmentIds: [...build.secondaryAttachmentIds],
    perk1Ids: [...build.perk1Ids],
    perk2Ids: [...build.perk2Ids],
    perk3Ids: [...build.perk3Ids],
    lethalIds: [...build.lethalIds],
    tacticalIds: [...build.tacticalIds],
    wildcardIds: [...build.wildcardIds],
  });
}

function tryCommit(current: ClassBuild, next: ClassBuild): ClassBuild | null {
  const sanitized = sanitizeBuild(next);
  const before = countUsedPoints(current);
  const after = countUsedPoints(sanitized);
  if (after > PICK_10_MAX) return null;
  if (after <= before) return null;
  if (collectLegalIssues(sanitized).length > 0) return null;
  return sanitized;
}

function primaryPool(options: RandomClassOptions): Weapon[] {
  let pool = getPrimaryWeapons();
  if (options.category) {
    pool = pool.filter((weapon) => weapon.category === options.category);
  }
  return pool;
}

function secondaryPool(
  options: RandomClassOptions,
  overkill: boolean,
  excludeId: string | null,
): Weapon[] {
  let pool = options.secondaryOnly
    ? getSecondaryWeapons(false)
    : getSecondaryWeapons(overkill);
  if (overkill) {
    pool = pool.filter((weapon) => weapon.isPrimary);
  }
  if (excludeId) {
    pool = pool.filter((weapon) => weapon.id !== excludeId);
  }
  if (options.secondaryOnly && options.category) {
    pool = pool.filter((weapon) => weapon.category === options.category);
  }
  return pool;
}

function allowedWildcards(options: RandomClassOptions): WildcardId[] {
  return ALL_WILDCARDS.filter((id) => {
    if (options.secondaryOnly && id === "overkill") return false;
    if (options.secondaryOnly && id === "primary_gunfighter") return false;
    return true;
  });
}

function addWildcard(build: ClassBuild, id: WildcardId): ClassBuild | null {
  if (build.wildcardIds.includes(id)) return null;
  if (id === "tactician" && build.wildcardIds.includes("danger_close")) {
    return null;
  }
  if (id === "danger_close" && build.wildcardIds.includes("tactician")) {
    return null;
  }
  const wildcardIds = [...build.wildcardIds];
  const empty = wildcardIds.findIndex((slot) => !slot);
  if (empty < 0) return null;
  wildcardIds[empty] = id;
  return tryCommit(build, { ...build, wildcardIds });
}

function addAttachment(
  build: ClassBuild,
  slot: "primary" | "secondary",
): ClassBuild[] {
  const weaponId =
    slot === "primary" ? build.primaryWeaponId : build.secondaryWeaponId;
  if (!weaponId) return [];
  const weapon = weaponsById[weaponId];
  if (!weapon || !weaponSupportsAttachments(weapon)) return [];
  const limits = getSlotLimits(build);
  const limit =
    slot === "primary" ? limits.primaryAttachments : limits.secondaryAttachments;
  const ids =
    slot === "primary"
      ? [...build.primaryAttachmentIds]
      : [...build.secondaryAttachmentIds];
  const emptyIndex = ids.findIndex((id, index) => index < limit && !id);
  if (emptyIndex < 0) return [];
  const catalog = getAttachmentsForWeaponSlot(weapon, ids, emptyIndex);
  const out: ClassBuild[] = [];
  for (const attachment of catalog) {
    const nextIds = [...ids];
    nextIds[emptyIndex] = attachment.id;
    const committed = tryCommit(build, {
      ...build,
      ...(slot === "primary"
        ? { primaryAttachmentIds: nextIds }
        : { secondaryAttachmentIds: nextIds }),
    });
    if (committed) out.push(committed);
  }
  return out;
}

function addPerk(build: ClassBuild, tier: PerkTier): ClassBuild[] {
  const limits = getSlotLimits(build);
  const key = tier === 1 ? "perk1Ids" : tier === 2 ? "perk2Ids" : "perk3Ids";
  const limit = tier === 1 ? limits.perk1 : tier === 2 ? limits.perk2 : limits.perk3;
  const ids = [...build[key]];
  const emptyIndex = ids.findIndex((id, index) => index < limit && !id);
  if (emptyIndex < 0) return [];
  const equipped = new Set(ids.filter(Boolean));
  const out: ClassBuild[] = [];
  for (const perk of getPerksByTier(tier)) {
    if (equipped.has(perk.id)) continue;
    const nextIds = [...ids];
    nextIds[emptyIndex] = perk.id;
    const committed = tryCommit(build, { ...build, [key]: nextIds });
    if (committed) out.push(committed);
  }
  return out;
}

function addEquipment(
  build: ClassBuild,
  type: "lethal" | "tactical",
): ClassBuild[] {
  const limits = getSlotLimits(build);
  const key = type === "lethal" ? "lethalIds" : "tacticalIds";
  const limit = type === "lethal" ? limits.lethals : limits.tacticals;
  if (limit <= 0) return [];
  const ids = [...build[key]];
  const emptyIndex = ids.findIndex((id, index) => index < limit && !id);
  if (emptyIndex < 0) return [];
  const equipped = new Set(ids.filter(Boolean));
  const out: ClassBuild[] = [];
  for (const item of getEquipmentByType(type)) {
    if (equipped.has(item.id)) continue;
    const nextIds = [...ids];
    nextIds[emptyIndex] = item.id;
    const committed = tryCommit(build, { ...build, [key]: nextIds });
    if (committed) out.push(committed);
  }
  return out;
}

function contentAdditions(build: ClassBuild): ClassBuild[] {
  return [
    ...addAttachment(build, "primary"),
    ...addAttachment(build, "secondary"),
    ...addPerk(build, 1),
    ...addPerk(build, 2),
    ...addPerk(build, 3),
    ...addEquipment(build, "lethal"),
    ...addEquipment(build, "tactical"),
  ];
}

function applyUtilizedWildcard(
  build: ClassBuild,
  id: WildcardId,
  options: RandomClassOptions,
  rng: () => number,
): ClassBuild | null {
  let next = addWildcard(build, id);
  if (!next) return null;

  if (id === "overkill") {
    const current = next.secondaryWeaponId
      ? weaponsById[next.secondaryWeaponId]
      : undefined;
    if (!current?.isPrimary) {
      if (current) return null;
      const pool = secondaryPool(options, true, next.primaryWeaponId).filter(
        (weapon) => weapon.isPrimary,
      );
      const weapon = pick(pool, rng);
      if (!weapon) return null;
      const committed = tryCommit(next, {
        ...next,
        secondaryWeaponId: weapon.id,
        secondaryAttachmentIds: [null, null],
      });
      if (!committed) return null;
      next = committed;
    }
  }

  let filled: ClassBuild = next;
  for (let step = 0; step < 6; step++) {
    if (collectUnutilizedWildcardIssues(filled).length === 0) return filled;
    const content: ClassBuild[] = shuffled(contentAdditions(filled), rng);
    if (content.length === 0) return null;
    filled = content[0]!;
  }
  return collectUnutilizedWildcardIssues(filled).length === 0 ? filled : null;
}

/** Empty 1-point slots fillable without adding another wildcard. */
function emptyFillableSlotCount(build: ClassBuild): number {
  const limits = getSlotLimits(build);
  let n = 0;
  const countEmpty = (ids: (string | null)[], limit: number) => {
    for (let i = 0; i < limit; i++) {
      if (!ids[i]) n += 1;
    }
  };
  if (build.primaryWeaponId) {
    const weapon = weaponsById[build.primaryWeaponId];
    if (weapon && weaponSupportsAttachments(weapon)) {
      countEmpty(build.primaryAttachmentIds, limits.primaryAttachments);
    }
  }
  if (build.secondaryWeaponId) {
    const weapon = weaponsById[build.secondaryWeaponId];
    if (weapon && weaponSupportsAttachments(weapon)) {
      countEmpty(build.secondaryAttachmentIds, limits.secondaryAttachments);
    }
  }
  countEmpty(build.perk1Ids, limits.perk1);
  countEmpty(build.perk2Ids, limits.perk2);
  countEmpty(build.perk3Ids, limits.perk3);
  countEmpty(build.lethalIds, limits.lethals);
  countEmpty(build.tacticalIds, limits.tacticals);
  return n;
}

function tryUtilizedWildcard(
  build: ClassBuild,
  options: RandomClassOptions,
  rng: () => number,
): ClassBuild | null {
  const remaining = PICK_10_MAX - countUsedPoints(build);
  if (remaining < 2) return null;
  const ids = shuffled(allowedWildcards(options), rng);
  for (const id of ids) {
    const utilized = applyUtilizedWildcard(build, id, options, rng);
    if (!utilized) continue;
    if (countUsedPoints(utilized) > PICK_10_MAX) continue;
    if (collectUnutilizedWildcardIssues(utilized).length > 0) continue;
    return utilized;
  }
  return null;
}

function nextFill(
  build: ClassBuild,
  options: RandomClassOptions,
  rng: () => number,
  fillAllTen: boolean,
): ClassBuild | null {
  if (countUsedPoints(build) >= PICK_10_MAX) return null;
  const remaining = PICK_10_MAX - countUsedPoints(build);
  const content = shuffled(contentAdditions(build), rng);
  const slots = emptyFillableSlotCount(build);

  // Exact 10/10 can require taking a utilized wildcard before content is
  // exhausted; otherwise leftover 1-point slots leave an unusable remainder.
  if (fillAllTen && remaining > slots) {
    return tryUtilizedWildcard(build, options, rng);
  }
  if (content.length > 0) return content[0]!;
  return tryUtilizedWildcard(build, options, rng);
}

function placeWeapons(
  build: ClassBuild,
  options: RandomClassOptions,
  rng: () => number,
): ClassBuild {
  let next = build;
  if (!options.secondaryOnly && rng() < 0.22) {
    const withOverkill = addWildcard(next, "overkill");
    if (withOverkill) next = withOverkill;
  }
  if (!options.secondaryOnly) {
    const primary = pick(primaryPool(options), rng);
    if (primary) {
      const committed = tryCommit(next, {
        ...next,
        primaryWeaponId: primary.id,
      });
      if (committed) next = committed;
    }
  }

  const overkill = next.wildcardIds.includes("overkill");
  const secondaries = secondaryPool(options, overkill, next.primaryWeaponId);
  const secondary = pick(secondaries, rng);
  if (secondary) {
    const committed = tryCommit(next, {
      ...next,
      secondaryWeaponId: secondary.id,
    });
    if (committed) next = committed;
  }
  return next;
}

function matchesOptions(build: ClassBuild, options: RandomClassOptions): string[] {
  const issues: string[] = [];
  const points = countUsedPoints(build);
  if (options.fillAllTen && points !== PICK_10_MAX) {
    issues.push(`expected exact ${PICK_10_MAX}/10, got ${points}`);
  }
  if (!options.fillAllTen && (points < 1 || points > PICK_10_MAX)) {
    issues.push(`expected 1–${PICK_10_MAX} points, got ${points}`);
  }
  if (options.secondaryOnly) {
    if (build.primaryWeaponId) {
      issues.push("secondary-only class has a primary");
    }
    if (build.wildcardIds.includes("overkill")) {
      issues.push("secondary-only class has Overkill");
    }
    const secondary = build.secondaryWeaponId
      ? weaponsById[build.secondaryWeaponId]
      : undefined;
    if (!secondary || secondary.isPrimary) {
      issues.push("secondary-only class missing a true secondary");
    }
    if (options.category && secondary && secondary.category !== options.category) {
      issues.push(
        `secondary category ${secondary.category} != ${options.category}`,
      );
    }
  } else if (options.category) {
    const primary = build.primaryWeaponId
      ? weaponsById[build.primaryWeaponId]
      : undefined;
    if (!primary || primary.category !== options.category) {
      issues.push(`primary category is not ${options.category}`);
    }
  }
  return issues;
}

/**
 * Legal Pick 10 random class using catalog weapons, attachments, perks,
 * equipment, wildcards, and the shared allocator in pick10.ts.
 */
export function generateRandomClass(
  options: RandomClassOptions = DEFAULT_RANDOM_OPTIONS,
  rng: () => number = Math.random,
): ClassBuild {
  const resolved: RandomClassOptions = {
    ...DEFAULT_RANDOM_OPTIONS,
    ...options,
    category: options.category ?? null,
  };

  for (let attempt = 0; attempt < 250; attempt++) {
    let build = createEmptyBuild("Random Class");
    build = placeWeapons(build, resolved, rng);

    const target =
      resolved.fillAllTen === false
        ? 6 + Math.floor(rng() * 5)
        : PICK_10_MAX;

    while (countUsedPoints(build) < target) {
      const next = nextFill(build, resolved, rng, resolved.fillAllTen === true);
      if (!next) break;
      build = next;
    }

    if (resolved.fillAllTen) {
      while (countUsedPoints(build) < PICK_10_MAX) {
        const next = nextFill(build, resolved, rng, true);
        if (!next) break;
        build = next;
      }
    }

    build = clone(build);
    if (collectLegalIssues(build).length > 0) continue;
    if (matchesOptions(build, resolved).length > 0) continue;
    if (collectUnutilizedWildcardIssues(build).length > 0) continue;
    return build;
  }

  throw new Error("Failed to generate a legal random Pick 10 class");
}

export function optionMismatch(
  build: ClassBuild,
  options: RandomClassOptions,
): string[] {
  return matchesOptions(build, options);
}
