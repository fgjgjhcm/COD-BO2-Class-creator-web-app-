import type { Metadata } from "next";
import Link from "next/link";
import {
  getAllZwrMapBoards,
  ZWR_MAPS,
  zwrHubUrl,
} from "@/lib/zwr";

export const metadata: Metadata = {
  title: {
    absolute: "BO2 Zombies High Round Records by Map",
  },
  description:
    "Black Ops 2 Zombies high-round leaderboards for Tranzit, Origins, Mob of the Dead, and more — Solo through 4-player records mirrored from Zombies World Records.",
  alternates: { canonical: "/zombies" },
  openGraph: {
    title: "BO2 Zombies High Round Records by Map",
    description:
      "Browse BO2 Zombies high-round records by map. Not a loadout guide — world-record style leaderboards.",
    url: "https://www.bo2loadouts.com/zombies",
  },
};

export const revalidate = 3600;

export default async function ZombiesIndexPage() {
  const boards = await getAllZwrMapBoards();
  const byId = Object.fromEntries(boards.map((b) => [b.mapId, b]));
  const anyLive = boards.some((b) => b.live);

  return (
    <>
      <p className="seo-eyebrow">Zombies · High Rounds</p>
      <h1 className="seo-title">BO2 Zombies High Round Records</h1>
      <p className="seo-lead">
        Map-by-map high-round leaderboards for Black Ops II Zombies (Solo–4
        player). This page is for world-record style scores — not Zombies
        loadouts or Easter egg walkthroughs. Source:{" "}
        <a href={zwrHubUrl()} target="_blank" rel="noopener noreferrer">
          Zombies World Records
        </a>
        .
      </p>

      {!anyLive ? (
        <p className="zombies-status" role="status">
          Showing cached snapshot — live fetch from zwr.gg was unavailable.
        </p>
      ) : null}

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
                    </span>
                  ) : (
                    <span className="zombies-map-meta">View leaderboard</span>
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
    </>
  );
}
