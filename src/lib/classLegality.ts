import type { ClassBuild, PerkTier, WildcardId } from "@/types/class";
import {
  ATTACHMENT_CONFLICTS,
  attachmentsById,
  isAttachmentCompatibleWithWeapon,
} from "@/data/attachments";
import { equipmentById } from "@/data/equipment";
import { perksById } from "@/data/perks";
import { weaponsById, weaponSupportsAttachments } from "@/data/weapons";
import { wildcardsById } from "@/data/wildcards";
import { countUsedPoints, getSlotLimits, sanitizeBuild } from "@/lib/pick10";
import { PICK_10_MAX } from "@/types/class";

const WILDCARD_IDS = new Set<string>(Object.keys(wildcardsById));

function attachmentsConflict(a: string, b: string): boolean {
  if (a === b) return true;
  if (a === "dual_wield" || b === "dual_wield") return true;
  return ATTACHMENT_CONFLICTS.some(
    ([x, y]) => (x === a && y === b) || (x === b && y === a),
  );
}

function filled(ids: (string | null)[], limit: number): string[] {
  return ids.slice(0, limit).filter((id): id is string => Boolean(id));
}

function slotIssues(
  label: string,
  ids: (string | null)[],
  lookup: Record<string, unknown>,
  errors: string[],
) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (!id) continue;
    if (!(id in lookup)) {
      errors.push(`Unknown ${label}: ${id}`);
    }
    if (seen.has(id)) {
      errors.push(`Duplicate ${label}: ${id}`);
    }
    seen.add(id);
  }
}

function attachmentSlotIssues(
  label: string,
  weaponId: string | null,
  ids: (string | null)[],
  limit: number,
  errors: string[],
) {
  const equipped = filled(ids, ids.length);
  if (!weaponId) {
    if (equipped.length > 0) {
      errors.push(`${label} attachments equipped without a weapon`);
    }
    return;
  }
  const weapon = weaponsById[weaponId];
  if (!weapon) return;
  if (!weaponSupportsAttachments(weapon) && equipped.length > 0) {
    errors.push(`${label} ${weapon.id} does not support attachments`);
    return;
  }
  if (equipped.length > limit) {
    errors.push(
      `${label} has ${equipped.length} attachments; limit is ${limit}`,
    );
  }
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    if (!id) continue;
    if (i >= limit) {
      errors.push(`${label} attachment ${id} is beyond wildcard slot limit`);
    }
    const attachment = attachmentsById[id];
    if (!attachment) {
      errors.push(`Unknown ${label} attachment: ${id}`);
      continue;
    }
    if (!isAttachmentCompatibleWithWeapon(attachment, weapon)) {
      errors.push(
        `${label} attachment ${id} is not compatible with ${weapon.id}`,
      );
    }
    for (let j = 0; j < i; j++) {
      const otherId = ids[j];
      if (!otherId) continue;
      if (attachmentsConflict(id, otherId)) {
        errors.push(
          `${label} attachments ${id} and ${otherId} cannot be combined`,
        );
      }
      const other = attachmentsById[otherId];
      if (
        other &&
        attachment.category === other.category &&
        attachment.category !== "other"
      ) {
        errors.push(
          `${label} has two ${attachment.category} attachments (${otherId}, ${id})`,
        );
      }
    }
  }
}

function perkTierIssues(
  tier: PerkTier,
  ids: (string | null)[],
  limit: number,
  errors: string[],
) {
  const equipped = filled(ids, ids.length);
  if (equipped.length > limit) {
    errors.push(`Perk ${tier} has ${equipped.length} picks; limit is ${limit}`);
  }
  const seen = new Set<string>();
  for (const id of equipped) {
    const perk = perksById[id];
    if (!perk) {
      errors.push(`Unknown perk: ${id}`);
      continue;
    }
    if (perk.tier !== tier) {
      errors.push(`Perk ${id} belongs to tier ${perk.tier}, not ${tier}`);
    }
    if (seen.has(id)) errors.push(`Duplicate perk ${id} in tier ${tier}`);
    seen.add(id);
  }
}

function equipmentSlotIssues(
  label: "lethal" | "tactical",
  ids: (string | null)[],
  limit: number,
  errors: string[],
) {
  const equipped = filled(ids, ids.length);
  if (equipped.length > limit) {
    errors.push(`${label} has ${equipped.length} items; limit is ${limit}`);
  }
  const seen = new Set<string>();
  for (const id of equipped) {
    const item = equipmentById[id];
    if (!item) {
      errors.push(`Unknown ${label}: ${id}`);
      continue;
    }
    if (item.type !== label) {
      errors.push(`${id} is ${item.type}, not ${label}`);
    }
    if (seen.has(id)) errors.push(`Duplicate ${label}: ${id}`);
    seen.add(id);
  }
}

/**
 * Independent Pick 10 legality check using catalog data and slot rules.
 * Does not call the random generator.
 */
export function collectLegalIssues(build: ClassBuild): string[] {
  const errors: string[] = [];
  const sanitized = sanitizeBuild(build);
  const points = countUsedPoints(sanitized);
  const limits = getSlotLimits(sanitized);

  if (points > PICK_10_MAX) {
    errors.push(`Uses ${points}/${PICK_10_MAX} Pick 10 points`);
  }

  slotIssues("primary weapon", [sanitized.primaryWeaponId], weaponsById, errors);
  slotIssues(
    "secondary weapon",
    [sanitized.secondaryWeaponId],
    weaponsById,
    errors,
  );

  const primary = sanitized.primaryWeaponId
    ? weaponsById[sanitized.primaryWeaponId]
    : undefined;
  const secondary = sanitized.secondaryWeaponId
    ? weaponsById[sanitized.secondaryWeaponId]
    : undefined;

  if (primary && !primary.isPrimary) {
    errors.push(`Primary slot has non-primary ${primary.id}`);
  }
  if (
    secondary?.isPrimary &&
    !sanitized.wildcardIds.includes("overkill")
  ) {
    errors.push(`Primary ${secondary.id} in secondary slot without Overkill`);
  }
  if (
    sanitized.primaryWeaponId &&
    sanitized.secondaryWeaponId &&
    sanitized.primaryWeaponId === sanitized.secondaryWeaponId
  ) {
    errors.push("Primary and secondary are the same weapon id");
  }

  const wildcards = filled(sanitized.wildcardIds, limits.wildcards);
  if (wildcards.length > limits.wildcards) {
    errors.push(`More than ${limits.wildcards} wildcards`);
  }
  const wildcardSet = new Set<string>();
  for (const id of wildcards) {
    if (!WILDCARD_IDS.has(id)) errors.push(`Unknown wildcard: ${id}`);
    if (wildcardSet.has(id)) errors.push(`Duplicate wildcard: ${id}`);
    wildcardSet.add(id);
  }
  if (wildcardSet.has("tactician") && wildcardSet.has("danger_close")) {
    errors.push("Tactician and Danger Close cannot be combined");
  }

  attachmentSlotIssues(
    "Primary",
    sanitized.primaryWeaponId,
    sanitized.primaryAttachmentIds,
    limits.primaryAttachments,
    errors,
  );
  attachmentSlotIssues(
    "Secondary",
    sanitized.secondaryWeaponId,
    sanitized.secondaryAttachmentIds,
    limits.secondaryAttachments,
    errors,
  );
  perkTierIssues(1, sanitized.perk1Ids, limits.perk1, errors);
  perkTierIssues(2, sanitized.perk2Ids, limits.perk2, errors);
  perkTierIssues(3, sanitized.perk3Ids, limits.perk3, errors);
  equipmentSlotIssues("lethal", sanitized.lethalIds, limits.lethals, errors);
  equipmentSlotIssues("tactical", sanitized.tacticalIds, limits.tacticals, errors);

  if (limits.lethals === 0 && filled(sanitized.lethalIds, 2).length > 0) {
    errors.push("Lethals equipped while Tactician is active");
  }

  const before = JSON.stringify({
    primaryWeaponId: build.primaryWeaponId,
    secondaryWeaponId: build.secondaryWeaponId,
    primaryAttachmentIds: build.primaryAttachmentIds,
    secondaryAttachmentIds: build.secondaryAttachmentIds,
    perk1Ids: build.perk1Ids,
    perk2Ids: build.perk2Ids,
    perk3Ids: build.perk3Ids,
    lethalIds: build.lethalIds,
    tacticalIds: build.tacticalIds,
    wildcardIds: build.wildcardIds,
  });
  const after = JSON.stringify({
    primaryWeaponId: sanitized.primaryWeaponId,
    secondaryWeaponId: sanitized.secondaryWeaponId,
    primaryAttachmentIds: sanitized.primaryAttachmentIds,
    secondaryAttachmentIds: sanitized.secondaryAttachmentIds,
    perk1Ids: sanitized.perk1Ids,
    perk2Ids: sanitized.perk2Ids,
    perk3Ids: sanitized.perk3Ids,
    lethalIds: sanitized.lethalIds,
    tacticalIds: sanitized.tacticalIds,
    wildcardIds: sanitized.wildcardIds,
  });
  if (before !== after) {
    errors.push("sanitizeBuild dropped or rewrote illegal selections");
  }

  return errors;
}

export function isLegalBuild(build: ClassBuild): boolean {
  return collectLegalIssues(build).length === 0;
}

function filledCount(ids: (string | null)[], limit: number): number {
  return filled(ids, limit).length;
}

/**
 * Independent of the generator: a wildcard is utilized only when the extra
 * slot it unlocks is actually filled. Legal Pick 10 classes may still waste
 * a wildcard; generated classes must not.
 */
export function collectUnutilizedWildcardIssues(build: ClassBuild): string[] {
  const issues: string[] = [];
  const wc = new Set(filled(build.wildcardIds, build.wildcardIds.length));

  if (wc.has("primary_gunfighter") && filledCount(build.primaryAttachmentIds, 3) < 3) {
    issues.push("primary_gunfighter is not filling a third primary attachment");
  }
  if (
    wc.has("secondary_gunfighter") &&
    filledCount(build.secondaryAttachmentIds, 2) < 2
  ) {
    issues.push("secondary_gunfighter is not filling a second secondary attachment");
  }
  if (wc.has("overkill")) {
    const secondary = build.secondaryWeaponId
      ? weaponsById[build.secondaryWeaponId]
      : undefined;
    if (!secondary?.isPrimary) {
      issues.push("overkill is not placing a primary in the secondary slot");
    }
  }
  if (wc.has("perk1_greed") && filledCount(build.perk1Ids, 2) < 2) {
    issues.push("perk1_greed is not filling a second Perk 1");
  }
  if (wc.has("perk2_greed") && filledCount(build.perk2Ids, 2) < 2) {
    issues.push("perk2_greed is not filling a second Perk 2");
  }
  if (wc.has("perk3_greed") && filledCount(build.perk3Ids, 2) < 2) {
    issues.push("perk3_greed is not filling a second Perk 3");
  }
  if (wc.has("danger_close") && filledCount(build.lethalIds, 2) < 2) {
    issues.push("danger_close is not filling a second lethal");
  }
  if (wc.has("tactician") && filledCount(build.tacticalIds, 2) < 2) {
    issues.push("tactician is not filling a second tactical");
  }

  return issues;
}

export function filledIds(ids: (string | null)[]): string[] {
  return ids.filter((id): id is string => Boolean(id));
}

export type { WildcardId };
