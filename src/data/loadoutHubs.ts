import type { ClassBuild } from "@/types/class";
import { defineBuild } from "@/data/featuredLoadouts";
import { getBuilderHrefForBuild } from "@/lib/seo/builderHref";

export interface HubClass {
  name: string;
  role: string;
  why: string;
  build: ClassBuild;
}

export interface LoadoutHubDef {
  slug: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  /** Editorial search-intent note — not rendered on the public page. */
  intentNote: string;
  classes: HubClass[];
  relatedModeSlugs: string[];
  relatedLinks: { href: string; label: string }[];
  faq: { q: string; a: string }[];
}

export const LOADOUT_HUBS: LoadoutHubDef[] = [
  {
    slug: "best-classes",
    h1: "Best BO2 Classes",
    seoTitle: "Best BO2 Classes – AN-94, MSMC & Type 25 Pick 10 Loadouts",
    seoDescription:
      "Starting Black Ops 2 classes for pubs, Search & Destroy, and objectives. AN-94, MSMC, Type 25, and MP7 Pick 10 templates — open any class in the builder.",
    intro:
      "These are flexible Black Ops 2 starting classes — not a ranked meta list with invented win rates. Use them as Pick 10 templates, then tweak attachments and perks for your map and lobby.",
    intentNote:
      "Built for searches like “best BO2 classes” and “best Black Ops 2 loadouts” when you want several distinct setups, not one mode page.",
    classes: [
      {
        name: "All-Map Type",
        role: "Balanced",
        why: "High fire-rate AR for everyday Team Deathmatch and mixed playlists.",
        build: defineBuild({
          name: "All-Map Type",
          primaryWeaponId: "type_25",
          primaryAttachmentIds: ["grip", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        name: "Close Lease",
        role: "Aggressive",
        why: "MSMC pressure for small maps and aggressive spawn challenges. Scavenger keeps the mag dump going.",
        build: defineBuild({
          name: "Close Lease",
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
        name: "Tryhard AN",
        role: "Competitive",
        why: "AN-94 template for players who want a sharper mid-range primary, with Scavenger for longer lives.",
        build: defineBuild({
          name: "Tryhard AN",
          primaryWeaponId: "an_94",
          primaryAttachmentIds: ["stock", "fast_mag"],
          perk1Ids: ["ghost"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
      {
        name: "One Life Quiet",
        role: "Stealth / SnD",
        why: "Ghost, Lightweight, and Dead Silence for Search & Destroy and cautious pubs.",
        build: defineBuild({
          name: "One Life Quiet",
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
    ],
    relatedModeSlugs: [
      "team-deathmatch",
      "search-and-destroy",
      "domination",
      "free-for-all",
    ],
    relatedLinks: [
      { href: "/builder", label: "Class builder" },
      { href: "/random-class-generator", label: "Random class generator" },
      { href: "/guide/pick-10", label: "Pick 10 guide" },
      { href: "/weapons", label: "Weapons" },
      { href: "/perks", label: "Perks" },
      { href: "/loadouts", label: "All loadouts" },
    ],
    faq: [
      {
        q: "What is the best class in Black Ops 2?",
        a: "There is no single best class for every map and mode. Start with a balanced AR or SMG template, then specialize for Search & Destroy, Domination, or Headquarters.",
      },
      {
        q: "Should I copy YouTube meta classes exactly?",
        a: "Use them as a baseline. BO2 Pick 10 lets you drop a lethal or attachment to fund Ghost, Flak, or Dead Silence when the mode demands it.",
      },
      {
        q: "Can I open these classes in a builder?",
        a: "Yes. Each recommended class has Open in Class Builder, which loads the Pick 10 spend so you can remix attachments and perks.",
      },
    ],
  },
  {
    slug: "nuketown",
    h1: "Best BO2 Nuketown Classes",
    seoTitle: "Best BO2 Nuketown Classes – Black Ops 2 Loadouts",
    seoDescription:
      "Black Ops 2 Nuketown class ideas for close gunfights, mid garage holds, and chaos pubs. Open each setup in the Pick 10 builder.",
    intro:
      "Nuketown rewards close-range SMGs, stun awareness, and classes that still win the garage and bus lane. These Pick 10 setups lean into that geometry without inventing map-specific damage numbers.",
    intentNote:
      "For “best Nuketown class BO2” style searches — small-map aggression first.",
    classes: [
      {
        name: "Bus MSMC",
        role: "Aggressive",
        why: "Owns the bus and house rushes where most Nuketown fights start.",
        build: defineBuild({
          name: "Bus MSMC",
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
        name: "Garage MP7",
        role: "Balanced",
        why: "Controllable SMG for garage peeks and mid-map trades.",
        build: defineBuild({
          name: "Garage MP7",
          primaryWeaponId: "mp7",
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
        name: "Quiet Flank",
        role: "Stealth",
        why: "Suppressor, Ghost, Lightweight, and smoke when you want to avoid every UAV ping on a tiny map.",
        build: defineBuild({
          name: "Quiet Flank",
          primaryWeaponId: "vector_k10",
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
        name: "Type Spray",
        role: "Anchor",
        why: "High RoF AR for players who hold mid instead of diving houses every life.",
        build: defineBuild({
          name: "Type Spray",
          primaryWeaponId: "type_25",
          primaryAttachmentIds: ["grip", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
    ],
    relatedModeSlugs: ["team-deathmatch", "free-for-all", "domination", "hardpoint"],
    relatedLinks: [
      { href: "/weapons/msmc", label: "MSMC" },
      { href: "/weapons/mp7", label: "MP7" },
      { href: "/weapons/type_25", label: "Type 25" },
      { href: "/perks/toughness", label: "Toughness" },
      { href: "/builder", label: "Class builder" },
      { href: "/random-class-generator", label: "Random class generator" },
    ],
    faq: [
      {
        q: "Best gun for Nuketown BO2?",
        a: "SMGs like the MSMC and MP7 fit the map’s close fights. An AR works if you consistently play mid instead of house-to-house.",
      },
    ],
  },
  {
    slug: "sniper",
    h1: "Best BO2 Sniper Classes",
    seoTitle: "Best BO2 Sniper Classes – DSR & Ballista Loadouts",
    seoDescription:
      "Black Ops 2 sniper classes for quickscoping and lane holds. DSR 50 and Ballista Pick 10 setups you can open in the class builder.",
    intro:
      "Sniper classes in BO2 split between aggressive quickscope movement and patient lane holds. These templates keep secondary pistols ready and spend Pick 10 on handling perks instead of inventing one-shot thresholds.",
    intentNote:
      "For “best sniper class BO2” and “DSR / Ballista loadout” searches.",
    classes: [
      {
        name: "Ballista Slide",
        role: "Aggressive",
        why: "Fast Hands and mobility for quickscope-style peeks. One Pick 10 point left if you want Extreme Conditioning.",
        build: defineBuild({
          name: "Ballista Slide",
          primaryWeaponId: "ballista",
          primaryAttachmentIds: ["ballistics_cpu", "fast_mag"],
          secondaryWeaponId: "five_seven",
          perk1Ids: ["lightweight"],
          perk2Ids: ["fast_hands"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
        }),
      },
      {
        name: "DSR Hold",
        role: "Anchor",
        why: "Classic DSR 50 lane hold with a pistol backup, Ghost, and Lightweight.",
        build: defineBuild({
          name: "DSR Hold",
          primaryWeaponId: "dsr_50",
          primaryAttachmentIds: ["ballistics_cpu", "variable_zoom"],
          secondaryWeaponId: "tac_45",
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          wildcardIds: ["perk1_greed"],
        }),
      },
      {
        name: "Quiet Scope",
        role: "Stealth",
        why: "Suppressed Ballista with Ghost and Lightweight for fewer minimap tells.",
        build: defineBuild({
          name: "Quiet Scope",
          primaryWeaponId: "ballista",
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
    relatedModeSlugs: ["search-and-destroy", "free-for-all", "team-deathmatch", "hardcore"],
    relatedLinks: [
      { href: "/weapons/dsr_50", label: "DSR 50" },
      { href: "/weapons/ballista", label: "Ballista" },
      { href: "/attachments/ballistics_cpu", label: "Ballistics CPU" },
      { href: "/loadouts/quickscopers-alibi", label: "Quickscope featured class" },
      { href: "/builder", label: "Class builder" },
      { href: "/random-class-generator", label: "Random class generator" },
    ],
    faq: [
      {
        q: "DSR or Ballista in BO2?",
        a: "DSR 50 is the iconic hold sniper; Ballista is often preferred for quicker aggressive peeks. Try both templates and keep a pistol ready.",
      },
    ],
  },
  {
    slug: "rushing",
    h1: "Best BO2 Rushing Classes",
    seoTitle: "Best BO2 Rushing Classes – Aggressive SMG Loadouts",
    seoDescription:
      "Aggressive Black Ops 2 rushing classes with SMGs, Lightweight, and Dexterity. Open each Pick 10 rush loadout in the class builder.",
    intro:
      "Rush classes prioritize sprint-out speed, close-range SMGs, and perks that keep you moving between spawns. Use them on small maps or when you want to force gunfights.",
    intentNote:
      "For “best rushing class BO2” and aggressive SMG loadout searches.",
    classes: [
      {
        name: "MSMC Rush",
        role: "Aggressive",
        why: "Default close-range rush primary with Lightweight, Dexterity, and Scavenger.",
        build: defineBuild({
          name: "MSMC Rush",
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
        name: "Skorpion Dive",
        role: "Hyper-aggressive",
        why: "Blistering SMG for knife-fight map geometry, with a stun to win the first trade.",
        build: defineBuild({
          name: "Skorpion Dive",
          primaryWeaponId: "skorpion_evo",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness"],
          perk3Ids: ["dexterity", "extreme_conditioning"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk3_greed"],
        }),
      },
      {
        name: "Peacekeeper Push",
        role: "Hybrid rush",
        why: "SMG mobility with a bit more reach when enemies hold mid.",
        build: defineBuild({
          name: "Peacekeeper Push",
          primaryWeaponId: "peacekeeper",
          primaryAttachmentIds: ["long_barrel", "fast_mag"],
          perk1Ids: ["lightweight"],
          perk2Ids: ["toughness", "scavenger"],
          perk3Ids: ["dexterity"],
          lethalIds: ["semtex"],
          tacticalIds: ["concussion"],
          wildcardIds: ["perk2_greed"],
        }),
      },
    ],
    relatedModeSlugs: ["team-deathmatch", "kill-confirmed", "hardpoint", "capture-the-flag"],
    relatedLinks: [
      { href: "/weapons/msmc", label: "MSMC" },
      { href: "/weapons/skorpion_evo", label: "Skorpion EVO" },
      { href: "/perks/lightweight", label: "Lightweight" },
      { href: "/perks/dexterity", label: "Dexterity" },
      { href: "/loadouts/lobby-lease", label: "Lobby Lease" },
      { href: "/builder", label: "Class builder" },
      { href: "/random-class-generator", label: "Random class generator" },
    ],
    faq: [
      {
        q: "Best rushing gun in Black Ops 2?",
        a: "MSMC is the classic answer. Skorpion EVO and Peacekeeper are strong alternatives depending on map size and whether you need extra range.",
      },
    ],
  },
  {
    slug: "stealth",
    h1: "Best BO2 Stealth Classes",
    seoTitle: "Best BO2 Stealth Classes – Ghost & Dead Silence Loadouts",
    seoDescription:
      "Quiet Black Ops 2 stealth classes with Ghost, Dead Silence, and suppressors. Open each Pick 10 loadout in the class builder.",
    intro:
      "Stealth classes trade raw aggression for radar and sound discipline. Ghost, Dead Silence, and suppressors help you flank when UAVs are up or when you are playing Search & Destroy.",
    intentNote:
      "For “best stealth class BO2” and Ghost / Dead Silence loadout searches.",
    classes: [
      {
        name: "Silent AN",
        role: "Stealth mid-range",
        why: "Suppressed AN-94 with Ghost, Lightweight, and Dead Silence for flanks.",
        build: defineBuild({
          name: "Silent AN",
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
      {
        name: "Ghost MP7",
        role: "Stealth objective",
        why: "Quiet SMG for Headquarters rotates and Domination lurks.",
        build: defineBuild({
          name: "Ghost MP7",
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
        name: "Cold Blooded Quiet",
        role: "Anti-targeting",
        why: "Cold-Blooded plus Ghost when scorestreaks and UAVs are the problem.",
        build: defineBuild({
          name: "Cold Blooded Quiet",
          primaryWeaponId: "swat_556",
          primaryAttachmentIds: ["suppressor", "stock"],
          perk1Ids: ["ghost", "lightweight"],
          perk2Ids: ["cold_blooded"],
          perk3Ids: ["dead_silence"],
          lethalIds: ["semtex"],
          tacticalIds: ["smoke_grenade"],
          wildcardIds: ["perk1_greed"],
        }),
      },
    ],
    relatedModeSlugs: [
      "search-and-destroy",
      "free-for-all",
      "hardcore",
      "team-deathmatch",
    ],
    relatedLinks: [
      { href: "/perks/ghost", label: "Ghost" },
      { href: "/perks/dead_silence", label: "Dead Silence" },
      { href: "/attachments/suppressor", label: "Suppressor" },
      { href: "/loadouts/silent-treatment", label: "Silent Treatment" },
      { href: "/loadouts/search-and-destroy", label: "Search & Destroy classes" },
      { href: "/builder", label: "Class builder" },
      { href: "/random-class-generator", label: "Random class generator" },
    ],
    faq: [
      {
        q: "Is Ghost worth it in BO2?",
        a: "Yes when UAVs are common or you are playing Search & Destroy / Free-for-All. In pure TDM rush lobbies, Lightweight can be the better spend.",
      },
    ],
  },
];

export const loadoutHubsBySlug = Object.fromEntries(
  LOADOUT_HUBS.map((hub) => [hub.slug, hub]),
) as Record<string, LoadoutHubDef>;

export function getHubBuilderHref(hubClass: HubClass): string {
  return getBuilderHrefForBuild(hubClass.build);
}
