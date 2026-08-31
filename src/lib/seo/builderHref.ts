import type { ClassBuild } from "@/types/class";
import { encodeBuild } from "@/lib/share";

/** Deep-link the class builder with a preloaded Pick 10 build (`?c=`). */
export function getBuilderHrefForBuild(build: ClassBuild): string {
  return `/builder?c=${encodeBuild(build)}`;
}
