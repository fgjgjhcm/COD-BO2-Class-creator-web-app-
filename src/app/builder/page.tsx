import type { Metadata } from "next";
import { ClassBuilder } from "@/components/ClassBuilder";

export const metadata: Metadata = {
  title: {
    absolute: "BO2 Class Builder – Black Ops 2 Pick 10 Loadout Creator",
  },
  description:
    "Interactive Black Ops 2 Create-a-Class builder with live Pick 10 points, wildcards, local saves, and shareable BO2 loadout links.",
  alternates: {
    canonical: "/builder",
  },
  openGraph: {
    title: "BO2 Class Builder – Black Ops 2 Pick 10 Loadout Creator",
    description:
      "Build a Black Ops II Pick 10 class in the free Create-a-Class tool.",
    url: "https://www.bo2loadouts.com/builder",
  },
};

export default function BuilderPage() {
  return <ClassBuilder />;
}
