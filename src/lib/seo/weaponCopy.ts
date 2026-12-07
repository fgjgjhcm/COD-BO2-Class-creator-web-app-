import type { Weapon, WeaponCategory } from "@/types/class";
import { getWeaponCategoryLabel } from "@/lib/items";
import { createEmptyBuild, sanitizeBuild } from "@/lib/pick10";
import { encodeBuild } from "@/lib/share";
import { weaponSupportsAttachments } from "@/data/weapons";

/**
 * Unique short intros. Conservative — no invented TTK/damage numbers.
 * Prefer playstyle / role language grounded in category + community use.
 */
const WEAPON_BLURBS: Record<string, string> = {
  mtar: "The MTAR is a well-rounded BO2 assault rifle for everyday mid-range gunfights when you want a flexible primary without committing to a niche.",
  type_25:
    "The Type 25 is a high fire-rate Black Ops 2 AR that rewards close-to-mid trades if you can keep the recoil under control.",
  swat_556:
    "The SWAT-556 is a burst assault rifle with a precise multiplayer feel — strong when you want deliberate shots instead of full-auto spray.",
  fal_osw:
    "The FAL OSW is a high-damage BO2 AR that favors paced triggers and mid-range lanes over spray-and-pray.",
  m27: "The M27 is a stable Black Ops 2 assault rifle for players who want controllable mid-range spray and a straightforward Create-a-Class primary.",
  scar_h:
    "The SCAR-H hits hard in BO2 mid-range fights and shows up often in objective classes where you need a gun that wins trades on the point.",
  smr: "The SMR is a precise Black Ops 2 AR for deliberate mid-to-long engagements when you can stay composed.",
  an_94:
    "The AN-94 is a top BO2 assault rifle with a unique first-shot burst cadence — a staple in tryhard and nuclear-chasing setups.",
  mp7: "The MP7 is a controllable BO2 SMG with clean handling for rotates, Headquarters hills, and aggressive objective play.",
  pdw_57:
    "The PDW-57 stretches SMG range with a large magazine, making it a strong pick when you still want close-range speed at slightly longer fights.",
  vector_k10:
    "The Vector K10 is a high fire-rate Black Ops 2 SMG that rewards close-range tracking and constant movement.",
  msmc: "The MSMC is the classic BO2 close-range SMG — a Search & Destroy and rush staple when you need to own the first trade.",
  chicom_cqb:
    "The Chicom CQB is a burst SMG with a distinct cadence — a close-range option when you want burst control instead of full auto.",
  skorpion_evo:
    "The Skorpion EVO is a blistering close-range BO2 SMG that shines in tight map geometry and aggressive slides.",
  peacekeeper:
    "The Peacekeeper is a DLC SMG with AR-like reach for its class — a hybrid feel for players who want SMG mobility with longer engagements.",
  dsr_50:
    "The DSR 50 is the iconic BO2 sniper for long-lane holds and one-shot body potential when you win the angle.",
  ballista:
    "The Ballista is a bolt-action BO2 sniper favored for quickscoping and aggressive sniper movement classes.",
  xpr_50:
    "The XPR-50 is a semi-auto sniper for players who want follow-up shots without committing to a bolt-action reset.",
  svu_as:
    "The SVU-AS is a semi-auto BO2 sniper with a distinct handling profile for mid-to-long lane control.",
  qbb_lsw:
    "The QBB LSW is a BO2 LMG built for sustained fire and locking down longer sightlines.",
  lsat: "The LSAT is a Black Ops 2 LMG with a large ammo pool for suppression and mid-map control.",
  hamr: "The HAMR is an LMG that can lean into a more rifle-like cadence for players who want belt-fed pressure without pure spray.",
  mk48: "The Mk 48 is a hard-hitting BO2 LMG for holding lanes and winning longer gunfights with ammo to spare.",
  remington_870_mcs:
    "The Remington 870 MCS is a hard-hitting BO2 shotgun for tight interiors, corners, and chaotic close-range setups.",
  s12: "The S12 is a semi-auto shotgun that keeps pressure on in close quarters when you need follow-up pellets fast.",
  ksg: "The KSG is a precise BO2 shotgun that rewards centered pellets and disciplined close-range peeks.",
  m1216:
    "The M1216 is a burst-fed shotgun with a unique reload cadence for aggressive interior clears.",
  assault_shield:
    "The Assault Shield is a BO2 special primary for blocking lanes, bait setups, and chaotic objective plays.",
  five_seven:
    "The Five-seven is a reliable BO2 secondary pistol with a large magazine for finishing fights when your primary runs dry.",
  tac_45:
    "The TAC-45 is a hard-hitting pistol secondary for quick finishes in Black Ops 2 multiplayer.",
  b23r: "The B23R is a burst pistol that punches above its weight as a BO2 secondary in close-to-mid finishes.",
  executioner:
    "The Executioner is a shotgun-style pistol for extremely close secondary finishes and meme energy.",
  kap_40:
    "The KAP-40 is a full-auto pistol secondary for spraying out finishes at knife-fight range.",
  smaw: "The SMAW is a free-fire launcher secondary for scorestreaks, equipment, and denial angles.",
  fhj_18_aa:
    "The FHJ-18 AA is a lock-on launcher built to delete air scorestreaks before they farm your lobby.",
  rpg: "The RPG is a classic free-fire rocket for vehicles, streaks, and explosive map control.",
  crossbow:
    "The Crossbow is a specialist secondary for precise explosive bolts and off-meta multiplayer lines.",
  ballistic_knife:
    "The Ballistic Knife is a melee specialty secondary for stealth finishes and chaotic knife-round energy.",
};

const CATEGORY_FALLBACK: Record<WeaponCategory, string> = {
  assault_rifle:
    "a flexible mid-range assault rifle for general multiplayer gunfights",
  smg: "a close-range SMG for aggressive movement and objective pushes",
  lmg: "a high-ammo LMG for lane control and longer gunfights",
  sniper: "a long-range sniper for holding lanes and picking angles",
  shotgun: "a shotgun for tight interiors and surprise close-range trades",
  pistol: "a secondary pistol for finishing fights",
  launcher: "a launcher for scorestreaks and area denial",
  special: "a specialist option for unique Black Ops II playstyles",
};

/** Preferred attachment ids in priority order (filtered by compatibility later). */
const CATEGORY_ATTACHMENT_PREFS: Record<WeaponCategory, string[]> = {
  assault_rifle: ["grip", "stock", "fast_mag", "suppressor", "quickdraw", "target_finder"],
  smg: ["long_barrel", "fast_mag", "quickdraw", "suppressor", "extended_mag", "stock"],
  lmg: ["grip", "fast_mag", "stock", "quickdraw"],
  sniper: ["ballistics_cpu", "variable_zoom", "suppressor", "fast_mag", "stock"],
  shotgun: ["long_barrel", "fast_mag", "quickdraw", "suppressor"],
  pistol: ["fast_mag", "suppressor", "extended_mag", "laser"],
  launcher: [],
  special: ["fast_mag", "stock"],
};

/** Perk ids that usually pair with each category. */
const CATEGORY_PERK_IDS: Record<WeaponCategory, string[]> = {
  assault_rifle: ["toughness", "fast_hands", "dexterity"],
  smg: ["lightweight", "toughness", "dead_silence"],
  lmg: ["toughness", "scavenger", "dexterity"],
  sniper: ["ghost", "fast_hands", "dead_silence"],
  shotgun: ["lightweight", "toughness", "dexterity"],
  pistol: ["fast_hands", "toughness"],
  launcher: ["scavenger", "engineer"],
  special: ["flak_jacket", "toughness", "engineer"],
};

export function getWeaponLead(weapon: Weapon): string {
  return (
    WEAPON_BLURBS[weapon.id] ??
    `The ${weapon.name} is ${CATEGORY_FALLBACK[weapon.category]} in Black Ops II Create-a-Class.`
  );
}

const WEAPON_SEO_OVERRIDES: Record<
  string,
  { title: string; h1: string; description: string }
> = {
  scar_h: {
    title: "SCAR-H BO2 Class – Best Attachments & Objective Loadouts",
    h1: "SCAR-H BO2 – Best Class, Attachments & Perks",
    description:
      "SCAR-H class for Black Ops 2: hard-hitting AR attachments, objective perk pairings, and Pick 10 loadouts you can open in the class builder. No invented damage numbers.",
  },
  an_94: {
    title: "AN-94 BO2 Class – Best Attachments, Perks & Tryhard Loadouts",
    h1: "AN-94 BO2 – Best Class, Attachments & Perks",
    description:
      "AN-94 class for Black Ops 2: tryhard AR attachments, perk pairings, and Pick 10 templates you can open in the class builder. Grounded in Create-a-Class options, not fake TTK.",
  },
};

export function getWeaponSeoTitle(weapon: Weapon): string {
  return (
    WEAPON_SEO_OVERRIDES[weapon.id]?.title ??
    `Best ${weapon.name} Class BO2 – Attachments & Loadouts`
  );
}

export function getWeaponSeoDescription(weapon: Weapon): string {
  const override = WEAPON_SEO_OVERRIDES[weapon.id]?.description;
  if (override) return override;
  const category = getWeaponCategoryLabel(weapon.category);
  return `Best ${weapon.name} class for Black Ops 2: ${category.toLowerCase()} attachments, Pick 10 loadout ideas, perk pairings, and a class builder link with ${weapon.name} ready to equip.`;
}

export function getWeaponH1(weapon: Weapon): string {
  return (
    WEAPON_SEO_OVERRIDES[weapon.id]?.h1 ??
    `${weapon.name} BO2 – Best Class & Attachments`
  );
}

export function getWeaponPerkIds(weapon: Weapon): string[] {
  return CATEGORY_PERK_IDS[weapon.category] ?? ["toughness"];
}

export function getPreferredAttachmentIds(weapon: Weapon): string[] {
  return CATEGORY_ATTACHMENT_PREFS[weapon.category] ?? [];
}

export function getWeaponQuickFacts(weapon: Weapon): { label: string; value: string }[] {
  const facts = [
    { label: "Category", value: getWeaponCategoryLabel(weapon.category) },
    { label: "Slot", value: weapon.slot === "primary" ? "Primary" : "Secondary" },
    {
      label: "Attachments",
      value: weaponSupportsAttachments(weapon) ? "Supported" : "None",
    },
  ];
  return facts;
}

/** Deep-link into the builder with this weapon already equipped. */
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

/** @deprecated use getWeaponPerkIds */
export function getWeaponPerkTips(weapon: Weapon): string[] {
  return getWeaponPerkIds(weapon);
}

/** Mode / playstyle hubs that pair naturally with this weapon category. */
export function getWeaponRelatedLoadoutLinks(
  weapon: Weapon,
): { href: string; label: string }[] {
  const byCategory: Record<WeaponCategory, { href: string; label: string }[]> = {
    assault_rifle: [
      { href: "/loadouts/team-deathmatch", label: "Team Deathmatch classes" },
      { href: "/loadouts/domination", label: "Domination classes" },
      { href: "/loadouts/best-classes", label: "Best BO2 classes" },
    ],
    smg: [
      { href: "/loadouts/search-and-destroy", label: "Search & Destroy classes" },
      { href: "/loadouts/rushing", label: "Rushing classes" },
      { href: "/loadouts/hardpoint", label: "Headquarters classes" },
      { href: "/loadouts/nuketown", label: "Nuketown classes" },
    ],
    sniper: [
      { href: "/loadouts/sniper", label: "Sniper classes" },
      { href: "/loadouts/search-and-destroy", label: "Search & Destroy classes" },
      { href: "/loadouts/free-for-all", label: "Free-for-All classes" },
    ],
    shotgun: [
      { href: "/loadouts/nuketown", label: "Nuketown classes" },
      { href: "/loadouts/rushing", label: "Rushing classes" },
      { href: "/loadouts/hardpoint", label: "Headquarters classes" },
    ],
    lmg: [
      { href: "/loadouts/domination", label: "Domination classes" },
      { href: "/loadouts/team-deathmatch", label: "Team Deathmatch classes" },
      { href: "/loadouts/hardpoint", label: "Headquarters classes" },
    ],
    pistol: [
      { href: "/loadouts/best-classes", label: "Best BO2 classes" },
      { href: "/loadouts/stealth", label: "Stealth classes" },
    ],
    launcher: [
      { href: "/loadouts/domination", label: "Domination classes" },
      { href: "/loadouts/team-deathmatch", label: "Team Deathmatch classes" },
    ],
    special: [
      { href: "/loadouts/site-closed-hoa", label: "Shield camp class" },
      { href: "/loadouts/search-and-destroy", label: "Search & Destroy classes" },
    ],
  };

  const links = [...(byCategory[weapon.category] ?? [])];
  if (weapon.id === "msmc" || weapon.id === "mp7") {
    links.unshift({
      href: "/loadouts/search-and-destroy",
      label: "Search & Destroy MSMC / SMG classes",
    });
  }
  // Dedupe by href
  const seen = new Set<string>();
  return links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}
