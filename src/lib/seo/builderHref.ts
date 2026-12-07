import type { ClassBuild, Perk } from "@/types/class";
import { createEmptyBuild, sanitizeBuild } from "@/lib/pick10";
import { encodeBuild } from "@/lib/share";

/** Deep-link the class builder with a preloaded Pick 10 build (`?c=`). */
export function getBuilderHrefForBuild(build: ClassBuild): string {
  return `/builder?c=${encodeBuild(build)}`;
}

/** Seed class with this perk already spent so perk pages do not open an empty builder. */
export function getPerkSeedBuild(perk: Perk): ClassBuild {
  const empty = createEmptyBuild(`${perk.name} Class`);
  const key =
    perk.tier === 1 ? "perk1Ids" : perk.tier === 2 ? "perk2Ids" : "perk3Ids";
  return sanitizeBuild({
    ...empty,
    [key]: [perk.id, null],
  });
}

export function getPerkBuilderHref(perk: Perk): string {
  return getBuilderHrefForBuild(getPerkSeedBuild(perk));
}
