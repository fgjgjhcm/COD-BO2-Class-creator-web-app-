import type { Metadata } from "next";
import Link from "next/link";
import { ZombiesHubStatus } from "@/components/seo/ZombiesFreshness";
import {
  getAllZwrMapBoards,
  ZWR_MAPS,
  zwrHubUrl,
} from "@/lib/zwr";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "BO2 Zombies High Round Records – Origins, Mob, Tranzit",
  },
  description:
    "Black Ops 2 Zombies high-round records by map: Origins, Mob of the Dead, Tranzit, Buried, Die Rise, Nuketown. Solo–4 player boards from Zombies World Records — not a loadout guide.",
  alternates: { canonical: "/zombies" },
  openGraph: {
    title: "BO2 Zombies High Round Records – Origins, Mob, Tranzit",
    description:
      "Map-by-map BO2 Zombies high-round leaderboards. World-record style scores, not Zombies classes.",
    url: `${SITE_URL}/zombies`,
  },
};

export const revalidate = 3600;

export default async function ZombiesIndexPage() {
  const boards = await getAllZwrMapBoards();
  const byId = Object.fromEntries(boards.map((b) => [b.mapId, b]));

  return (
    <>
      <p className="seo-eyebrow">Zombies · High Rounds</p>
      <h1 className="seo-title">BO2 Zombies High Round Records</h1>
      <p className="seo-lead">
        Map-by-map high-round leaderboards for Black Ops II Zombies (Solo–4
        player): Origins, Mob of the Dead, Tranzit, Buried, Die Rise, Nuketown,
        and the rest of the BO2 roster. This page is for world-record style
        scores — not Zombies loadouts or Easter egg walkthroughs. Source:{" "}
        <a href={zwrHubUrl()} target="_blank" rel="noopener noreferrer">
          Zombies World Records
        </a>
        . Looking for multiplayer classes instead?{" "}
        <Link href="/loadouts/best-classes">Best BO2 classes</Link>
        {" · "}
        <Link href="/builder">Class builder</Link>
        .
      </p>

      <ZombiesHubStatus boards={boards} />

      <ul className="zombies-map-grid">
        {ZWR_MAPS.map((map) => {
          const board = byId[map.id];
          const top = board?.boards[1]?.[0];
          return (
            <li key={map.id}>
              <Link
                href={`/zombies/${map.id}`}
                className="zombies-map-link"
                style={{ backgroundImage: `url(${map.image})` }}
              >
                <span className="zombies-map-shade" aria-hidden="true" />
                <span className="zombies-map-copy">
                  <span className="zombies-map-name">{map.name}</span>
                  {top ? (
                    <span className="zombies-map-meta">
                      Solo #{top.rank}: round {top.round}
                      {top.players[0] ? ` · ${top.players[0].name}` : ""}
                      {board && !board.live ? " · cached" : ""}
                    </span>
                  ) : (
                    <span className="zombies-map-meta">
                      {board && !board.live
                        ? "Cached snapshot"
                        : "View leaderboard"}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="zombies-attribution">
        Fan-made mirror for browsing. Official submissions and rules live on{" "}
        <a href={zwrHubUrl()} target="_blank" rel="noopener noreferrer">
          zwr.gg
        </a>
        . Not affiliated with Activision, Treyarch, or Zombies World Records.
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "BO2 Zombies High Round Records",
            description:
              "Black Ops 2 Zombies high-round records by map. Not a loadout guide.",
            url: `${SITE_URL}/zombies`,
          }),
        }}
      />
    </>
  );
}
