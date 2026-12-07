import type { ClassBuild } from "@/types/class";
import { defineBuild } from "@/data/featuredLoadouts";

export type ModeClassRole =
  | "aggressive"
  | "balanced"
  | "objective"
  | "stealth"
  | "anchor";

export interface ModeExtraClass {
  role: ModeClassRole;
  label: string;
  why: string;
  build: ClassBuild;
}

export interface ModePageContent {
  /** Keyword-forward H1 (primary featured name stays as class title in cards) */
  h1: string;
  intro: string;
  modeTips: string[];
  faq: { q: string; a: string }[];
  relatedModeSlugs: string[];
  /** Additional distinct classes beyond the primary featured loadout */
  extraClasses: ModeExtraClass[];
}

const ROLE_LABEL: Record<ModeClassRole, string> = {
  aggressive: "Aggressive",
  balanced: "Balanced",
  objective: "Objective",
  stealth: "Stealth",
  anchor: "Anchor / long-range",
};

export function modeRoleLabel(role: ModeClassRole): string {
  return ROLE_LABEL[role];
}

/**
 * Enrichment for game-mode featured loadout pages.
 * Primary class remains the featured loadout; extras are additional Pick 10 setups.
 */
export const MODE_PAGE_CONTENT: Partial<Record<string, ModePageContent>> = {
  "search-and-destroy": {
    h1: "Best BO2 Search & Destroy Classes",
    intro:
      "Search & Destroy in Black Ops 2 is one-life rounds — information, sound, and first-gunfight wins matter more than raw streak farming. These Pick 10 classes favor silence, trades, and bomb-site control.",
    modeTips: [
      "Dead Silence and Ghost keep rotates and plants quieter.",
      "Smoke and flash win plants and retakes without spraying the whole map.",
      "Long Barrel MSMC or a controlled AR covers common SnD sightlines.",
    ],
    faq: [
      {
        q: "What is the best BO2 Search and Destroy class?",
        a: "Most SnD lobbies favor a silenced or high-damage close-range primary with Ghost and Dead Silence. Start with the One Life Lease MSMC setup, then swap to stealth or anchor variants based on map and site.",
      },
      {
        q: "Should I run Dead Silence on every SnD class?",
        a: "It is one of the strongest SnD perks because footsteps give away rotates. If you drop it, have a clear reason — usually for extra utility or a second perk greed spend.",
      },
      {
        q: "MSMC or assault rifle for SnD?",
        a: "MSMC wins most close bomb-site fights. An AR or sniper anchor class is better when you hold longer lanes or play first-pick angles.",
      },
    ],
    relatedModeSlugs: [
      "free-for-all",
      "team-deathmatch",
      "hardcore",
      "capture-the-flag",
    ],
    extraClasses: [
      {
        role: "stealth",
        label: "Site Ghost",
        why: "Suppressor + Ghost + Dead Silence for flanks and late-round lurks.",
        build: defineBuild({
          name: "Site Ghost",
          primaryWeaponId: "mp7",
          primaryAttachmentIds: ["suppressor", "fast_mag"],
          secondaryWeaponId: "five_seven",
          perk1Ids: ["ghost"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
        }),
      },
      {
        role: "anchor",
        label: "First Pick Tax",
        why: "Ballista opener for maps with long mid control before the bomb fight.",
        build: defineBuild({
          name: "First Pick Tax",
          primaryWeaponId: "ballista",
          primaryAttachmentIds: ["ballistics_cpu", "fast_mag"],
          secondaryWeaponId: "five_seven",
          perk1Ids: ["ghost"],
          perk2Ids: ["fast_hands"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["flashbang"],
        }),
      },
      {
        role: "objective",
        label: "Plant Crew",
        why: "Smoke + Flak for live plants and retakes when utility wins the round.",
        build: defineBuild({
          name: "Plant Crew",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["flak_jacket", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "balanced",
        label: "Mid-Map AN",
        why: "AN-94 covers longer SnD lanes without giving up close-site fights entirely.",
        build: defineBuild({
          name: "Mid-Map AN",
          primaryWeaponId: "an_94",
          primaryAttachmentIds: ["stock", "fast_mag"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk1_greed"],
        }),
      },
    ],
  },
  "team-deathmatch": {
    h1: "Best BO2 Team Deathmatch Classes",
    intro:
      "Team Deathmatch is pure gunfight scoring — map control and streak setups matter, but you are not glued to a flag. These classes balance mid-map rifles with aggressive SMG options.",
    modeTips: [
      "Toughness wins more trades than fancy optics in most TDM lobbies.",
      "Scavenger keeps AR/SMG classes shooting through longer lives.",
      "Hardline is optional — only take it if you are actively streaking.",
    ],
    faq: [
      {
        q: "What is the best class for TDM in Black Ops 2?",
        a: "A flexible AR or SMG with Toughness is the safest default. The Lobby Lease Type 25 setup is a strong all-map start; swap to rush or stealth variants for smaller maps.",
      },
      {
        q: "Do I need Ghost in TDM?",
        a: "Not always. Ghost helps against UAVs, but Lightweight or Flak can be better if you are constantly challenging or playing hot lanes.",
      },
    ],
    relatedModeSlugs: [
      "free-for-all",
      "kill-confirmed",
      "domination",
      "search-and-destroy",
    ],
    extraClasses: [
      {
        role: "aggressive",
        label: "MSMC Rent",
        why: "Close-range pressure for Hijacked-style TDM maps.",
        build: defineBuild({
          name: "MSMC Rent",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        role: "stealth",
        label: "Quiet SWAT",
        why: "Suppressed burst AR for flanking when UAVs are up.",
        build: defineBuild({
          name: "Quiet SWAT",
          primaryWeaponId: "swat_556",
          primaryAttachmentIds: ["suppressor", "stock"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "anchor",
        label: "Lane SCAR",
        why: "Harder-hitting mid-range hold for open TDM spawns.",
        build: defineBuild({
          name: "Lane SCAR",
          primaryWeaponId: "scar_h",
          primaryAttachmentIds: ["grip", "stock"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
    ],
  },
  hardpoint: {
    h1: "Best BO2 Headquarters Classes",
    intro:
      "Black Ops 2’s hill mode is Headquarters (often searched as Hardpoint). You rotate, stun stacks, and survive explosive spam on the hill. Mobility and Tactical Mask matter as much as the gun.",
    modeTips: [
      "Extreme Conditioning helps you win rotates between hills.",
      "Tactical Mask softens concussion/flash stacks on the point.",
      "SMGs clear hills; ARs cover the rotate.",
    ],
    faq: [
      {
        q: "Is Hardpoint in Black Ops 2?",
        a: "BO2’s rotating objective hill mode is Headquarters (HQ). Players often search “Hardpoint” for the same idea — these classes are built for HQ rotates and hill fights.",
      },
      {
        q: "Best gun for Headquarters?",
        a: "MP7 and MSMC excel on the hill. Bring an AR if you prefer holding the rotate lane instead of diving the stack.",
      },
    ],
    relatedModeSlugs: ["domination", "kill-confirmed", "capture-the-flag", "team-deathmatch"],
    extraClasses: [
      {
        role: "aggressive",
        label: "Hill MSMC",
        why: "Dive the stack and clear contested Headquarters hills.",
        build: defineBuild({
          name: "Hill MSMC",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["extreme_conditioning", "tactical_mask"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk3_greed"],
        }),
      },
      {
        role: "objective",
        label: "Flak Rotate",
        why: "Survive nade spam while you take or retake the hill.",
        build: defineBuild({
          name: "Flak Rotate",
          primaryWeaponId: "mp7",
          primaryAttachmentIds: ["suppressor", "fast_mag"],
          perk1Ids: ["flak_jacket", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["tactical_mask"],
          lethalIds: ["semtex"],
          tacticalIds: ["trophy_system"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "balanced",
        label: "Rotate SWAT",
        why: "Burst AR for players who shoot the rotate more than the stack.",
        build: defineBuild({
          name: "Rotate SWAT",
          primaryWeaponId: "swat_556",
          primaryAttachmentIds: ["stock", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["extreme_conditioning"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
    ],
  },
  "free-for-all": {
    h1: "Best BO2 Free-for-All Classes",
    intro:
      "Free-for-All means every player is hunting you. Sound, radar discipline, and winning isolated 1v1s matter more than objective utility.",
    modeTips: [
      "Ghost and Dead Silence reduce how often the lobby finds you first.",
      "Suppressors help when you want to stay off the minimap after kills.",
      "Avoid over-investing in objective gear you will not use.",
    ],
    faq: [
      {
        q: "Best BO2 FFA class?",
        a: "A suppressed AR or SMG with Ghost is the safest template. Everyone’s Problem (SWAT-556) is a strong all-map FFA start.",
      },
      {
        q: "Should I run Hardline in FFA?",
        a: "Only if you consistently convert kills into streaks. Otherwise spend the point on gunfight perks.",
      },
    ],
    relatedModeSlugs: [
      "team-deathmatch",
      "search-and-destroy",
      "hardcore",
      "kill-confirmed",
    ],
    extraClasses: [
      {
        role: "aggressive",
        label: "FFA MSMC",
        why: "Hunt close spawns on small FFA maps.",
        build: defineBuild({
          name: "FFA MSMC",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "stealth",
        label: "Silent PDW",
        why: "Suppressed SMG with range for players who rotate instead of spawn-challenge.",
        build: defineBuild({
          name: "Silent PDW",
          primaryWeaponId: "pdw_57",
          primaryAttachmentIds: ["suppressor", "extended_mag"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["scavenger"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "anchor",
        label: "FFA AN Hold",
        why: "AN-94 for mid-map power positions when the lobby funnels.",
        build: defineBuild({
          name: "FFA AN Hold",
          primaryWeaponId: "an_94",
          primaryAttachmentIds: ["suppressor", "stock"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
    ],
  },
  "capture-the-flag": {
    h1: "Best BO2 Capture the Flag Classes",
    intro:
      "CTF rewards sprint speed, flag pathing, and surviving the return. These classes lean into Lightweight, Extreme Conditioning, and guns that still win fights while carrying.",
    modeTips: [
      "Extreme Conditioning is the CTF rotate tax.",
      "Keep a gun that can win a fight while flag-carrying.",
      "Flak helps when the enemy seeds the flag path with explosives.",
    ],
    faq: [
      {
        q: "Best BO2 CTF class?",
        a: "A mobility SMG with Extreme Conditioning is the default. Flag Courier Fraud (PDW) is built for stolen flags and long returns.",
      },
    ],
    relatedModeSlugs: ["domination", "hardpoint", "kill-confirmed", "team-deathmatch"],
    extraClasses: [
      {
        role: "aggressive",
        label: "Flag MSMC",
        why: "Faster close fights when you contest mid-flag chaos.",
        build: defineBuild({
          name: "Flag MSMC",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["extreme_conditioning"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        role: "objective",
        label: "Flak Return",
        why: "Survive explosives on the popular flag routes.",
        build: defineBuild({
          name: "Flak Return",
          primaryWeaponId: "mp7",
          primaryAttachmentIds: ["fast_mag", "stock"],
          perk1Ids: ["flak_jacket"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["extreme_conditioning"],
          lethalIds: ["semtex"],
          tacticalIds: ["trophy_system"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        role: "stealth",
        label: "Quiet Cap",
        why: "Ghost route for players who avoid the obvious flag highway.",
        build: defineBuild({
          name: "Quiet Cap",
          primaryWeaponId: "pdw_57",
          primaryAttachmentIds: ["suppressor", "extended_mag"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["extreme_conditioning"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
    ],
  },
  domination: {
    h1: "Best BO2 Domination Classes",
    intro:
      "Domination is explosive spam, B-flag chaos, and lane control. Flak Jacket and Trophy System are often worth more than a third attachment.",
    modeTips: [
      "Flak Jacket is the Dom tax on most maps.",
      "Trophy System wins contested B flags.",
      "Pair a mid-range AR with utility instead of overspending on optics.",
    ],
    faq: [
      {
        q: "Best Domination class BO2?",
        a: "SCAR-H or similar AR with Flak and Trophy is a proven B-flag template — see B Flag HOA, then swap aggressive/stealth variants for your map.",
      },
    ],
    relatedModeSlugs: ["hardpoint", "kill-confirmed", "capture-the-flag", "team-deathmatch"],
    extraClasses: [
      {
        role: "aggressive",
        label: "B Rush MSMC",
        why: "Clear B quickly when the flag is a knife fight.",
        build: defineBuild({
          name: "B Rush MSMC",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["flak_jacket"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        role: "stealth",
        label: "Flank Dom",
        why: "Ghost routes for A/C lurks while teammates pressure B.",
        build: defineBuild({
          name: "Flank Dom",
          primaryWeaponId: "an_94",
          primaryAttachmentIds: ["suppressor", "stock"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["claymore"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "balanced",
        label: "Type Dom",
        why: "High fire-rate AR when you want more spray on B lanes.",
        build: defineBuild({
          name: "Type Dom",
          primaryWeaponId: "type_25",
          primaryAttachmentIds: ["grip", "fast_mag"],
          perk1Ids: ["flak_jacket"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["tactical_mask"],
          lethalIds: ["semtex"],
          tacticalIds: ["trophy_system"],
          wildcardIds: ["perk2_greed"],
        }),
      },
    ],
  },
  "kill-confirmed": {
    h1: "Best BO2 Kill Confirmed Classes",
    intro:
      "Kill Confirmed rewards finishing gunfights and collecting tags. Mobility helps you confirm safely without feeding the return tag.",
    modeTips: [
      "Win the gunfight first — tags second.",
      "Lightweight and Extreme Conditioning help tag races.",
      "Don’t overextend into three enemies for one tag.",
    ],
    faq: [
      {
        q: "Best Kill Confirmed class BO2?",
        a: "An SMG with mobility perks is the default. Tag Tax (MSMC) is built to win the fight and still reach the tag.",
      },
    ],
    relatedModeSlugs: ["team-deathmatch", "domination", "hardpoint", "free-for-all"],
    extraClasses: [
      {
        role: "balanced",
        label: "Confirm AN",
        why: "Mid-range confirms when tags drop in open lanes.",
        build: defineBuild({
          name: "Confirm AN",
          primaryWeaponId: "an_94",
          primaryAttachmentIds: ["stock", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        role: "stealth",
        label: "Quiet Tags",
        why: "Collect tags without lighting up every UAV.",
        build: defineBuild({
          name: "Quiet Tags",
          primaryWeaponId: "mp7",
          primaryAttachmentIds: ["suppressor", "fast_mag"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "objective",
        label: "Safe Confirm",
        why: "Flak for tag piles that are nade-bait.",
        build: defineBuild({
          name: "Safe Confirm",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["flak_jacket"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["extreme_conditioning"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
    ],
  },
  hardcore: {
    h1: "Best BO2 Hardcore Classes",
    intro:
      "Hardcore in Black Ops 2 collapses TTK — radar discipline, suppressors, and first-shot positioning matter more than attachment stacks.",
    modeTips: [
      "Ghost and Dead Silence are disproportionately strong when everyone dies fast.",
      "Suppressors help you stay off the minimap after kills.",
      "Don’t overspend on attachments you will not feel in one-to-two shot fights.",
    ],
    faq: [
      {
        q: "Best Hardcore class BO2?",
        a: "A suppressed mid-range rifle with Ghost is a safe template. One Bullet Resume (FAL OSW) is built for Hardcore radar discipline.",
      },
    ],
    relatedModeSlugs: [
      "search-and-destroy",
      "free-for-all",
      "team-deathmatch",
      "silent-treatment",
    ],
    extraClasses: [
      {
        role: "aggressive",
        label: "HC MSMC",
        why: "Close-range Hardcore rushes on small maps.",
        build: defineBuild({
          name: "HC MSMC",
          primaryWeaponId: "msmc",
          primaryAttachmentIds: ["suppressor", "fast_mag"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "stealth",
        label: "HC Quiet AN",
        why: "Suppressed AN-94 for quieter mid-map Hardcore holds.",
        build: defineBuild({
          name: "HC Quiet AN",
          primaryWeaponId: "an_94",
          primaryAttachmentIds: ["suppressor", "stock"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["fast_hands"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        role: "anchor",
        label: "HC DSR",
        why: "Long-lane Hardcore sniper when the map opens up.",
        build: defineBuild({
          name: "HC DSR",
          primaryWeaponId: "dsr_50",
          primaryAttachmentIds: ["suppressor", "ballistics_cpu"],
          secondaryWeaponId: "five_seven",
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["fast_hands"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          wildcardIds: ["perk1_greed"],
        }),
      },
    ],
  },
};
