import type { Weapon, WeaponCategory } from "@/types/class";
import { getWeaponCategoryLabel } from "@/lib/items";
import { createEmptyBuild, sanitizeBuild } from "@/lib/pick10";
import { encodeBuild } from "@/lib/share";

const CATEGORY_ROLE: Record<WeaponCategory, string> = {
  assault_rifle:
    "a flexible mid-range assault rifle for general multiplayer gunfights",
  smg: "a close-range SMG built for aggressive slides, SMGs, and objective pushes",
  lmg: "a high-ammo LMG for lane control, suppression, and longer gunfights",
  sniper: "a long-range sniper rifle for holding lanes and one-shot picks",
  shotgun: "a shotgun for tight interiors, map corners, and surprise trades",
  pistol: "a secondary pistol for finishes when your primary is empty",
  launcher: "a launcher for scorestreaks, equipment, and area denial",
  special: "a specialist option for unique Black Ops II playstyles",
};

/** Short unique blurbs for high-intent weapons; others fall back to category role. */
const WEAPON_BLURBS: Partial<Record<string, string>> = {
  msmc: "The MSMC is the classic BO2 close-range SMG — high damage up close and a staple in Search & Destroy and rush classes.",
  mp7: "The MP7 is a controllable BO2 SMG with strong handling for rotates, hills, and objective modes.",
  pdw_57: "The PDW-57 stretches SMG range with a large magazine, good for aggressive mid-range multiplayer.",
  vector_k10: "The Vector K10 is a high fire-rate BO2 SMG that rewards close-range tracking and movement.",
  an_94: "The AN-94 is a top BO2 assault rifle with a unique first-shot burst feel — common in nuke and tryhard setups.",
  mtar: "The MTAR is a well-rounded BO2 assault rifle for mid-range gunfights and general Create-a-Class builds.",
  type_25: "The Type 25 is a high fire-rate BO2 AR that shines in close-to-mid trades when you can control the recoil.",
  swat_556: "The SWAT-556 is a burst AR with strong multiplayer accuracy — popular in Free-for-All and suppressed builds.",
  scar_h: "The SCAR-H hits hard in BO2 mid-range fights and pairs well with objective classes like Domination.",
  fal_osw: "The FAL OSW is a high-damage BO2 AR that rewards paced shots in multiplayer.",
  m27: "The M27 is a stable BO2 assault rifle for players who want controllable mid-range spray.",
  smr: "The SMR is a precise BO2 AR for deliberate mid-to-long range engagements.",
  dsr_50: "The DSR 50 is the iconic BO2 sniper for one-shot body potential and long-lane holds.",
  ballista: "The Ballista is a bolt-action BO2 sniper favored for quickscoping and aggressive sniper classes.",
  remington_870_mcs:
    "The Remington 870 MCS is a hard-hitting BO2 shotgun for tight map geometry and ragebait setups.",
  five_seven: "The Five-seven is a reliable BO2 secondary pistol with a large magazine for finishing fights.",
  b23r: "The B23R is a burst pistol secondary that punches above its weight in BO2 multiplayer.",
  assault_shield:
    "The Assault Shield is a BO2 special primary for blocking lanes, bait setups, and chaotic objective plays.",
};

const CATEGORY_PERK_TIPS: Record<WeaponCategory, string[]> = {
  assault_rifle: ["Toughness", "Fast Hands", "Dexterity"],
  smg: ["Lightweight", "Toughness", "Dead Silence"],
  lmg: ["Toughness", "Scavenger", "Dexterity"],
  sniper: ["Ghost", "Fast Hands", "Dead Silence"],
  shotgun: ["Lightweight", "Toughness", "Dexterity"],
  pistol: ["Fast Hands", "Toughness"],
  launcher: ["Scavenger", "Engineer"],
  special: ["Flak Jacket", "Toughness", "Engineer"],
};

export function getWeaponLead(weapon: Weapon): string {
  return (
    WEAPON_BLURBS[weapon.id] ??
    `The ${weapon.name} is ${CATEGORY_ROLE[weapon.category]} in Black Ops II Create-a-Class.`
  );
}

export function getWeaponSeoTitle(weapon: Weapon): string {
  return `${weapon.name} BO2 – Stats, Attachments & Best Class Setups`;
}

export function getWeaponSeoDescription(weapon: Weapon): string {
  const category = getWeaponCategoryLabel(weapon.category);
  return `${weapon.name} Black Ops 2 ${category.toLowerCase()}: compatible attachments, class tips, and a Pick 10 builder link with ${weapon.name} preselected.`;
}

export function getWeaponPerkTips(weapon: Weapon): string[] {
  return CATEGORY_PERK_TIPS[weapon.category] ?? ["Toughness"];
}

/** Deep-link into the builder with this weapon already equipped as primary/secondary. */
export function getWeaponBuilderHref(weapon: Weapon): string {
  const empty = createEmptyBuild(`${weapon.name} Class`);
  const build = sanitizeBuild({
    ...empty,
    name: `${weapon.name} Class`,
    primaryWeaponId: weapon.slot === "primary" ? weapon.id : null,
    secondaryWeaponId: weapon.slot === "secondary" ? weapon.id : null,
  });
  return `/builder?c=${encodeBuild(build)}`;
}
