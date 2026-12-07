import { formatZwrFetchedAt, type ZwrMapBoard } from "@/lib/zwr";

export function ZombiesFreshness({
  live,
  fetchedAt,
  scope = "map",
}: {
  live: boolean;
  fetchedAt: string;
  scope?: "map" | "hub";
}) {
  const stamp = formatZwrFetchedAt(fetchedAt);

  if (live) {
    return (
      <p className="zombies-status zombies-status--live" role="status">
        Live mirror of zwr.gg
        {stamp ? ` · last checked ${stamp}` : ""}. Rankings refresh about once
        an hour. Official submissions stay on Zombies World Records.
      </p>
    );
  }

  return (
    <p className="zombies-status" role="status">
      Cached snapshot
      {stamp ? ` from ${stamp}` : ""}
      {scope === "hub"
        ? " — live fetch from zwr.gg was unavailable."
        : " — live records from zwr.gg were unavailable."}{" "}
      Treat these as archived, not current world records.
    </p>
  );
}

export function ZombiesHubStatus({ boards }: { boards: ZwrMapBoard[] }) {
  const liveBoards = boards.filter((board) => board.live);
  const cachedCount = boards.length - liveBoards.length;
  const stampSource = liveBoards.length > 0 ? liveBoards : boards;
  const latestStamp =
    stampSource
      .map((board) => board.fetchedAt)
      .sort()
      .at(-1) ?? "";

  if (cachedCount === 0) {
    return (
      <ZombiesFreshness live fetchedAt={latestStamp} scope="hub" />
    );
  }

  if (liveBoards.length === 0) {
    return (
      <ZombiesFreshness live={false} fetchedAt={latestStamp} scope="hub" />
    );
  }

  const stamp = formatZwrFetchedAt(latestStamp);
  return (
    <p className="zombies-status" role="status">
      {liveBoards.length} maps are a live zwr.gg mirror
      {stamp ? ` (last checked ${stamp})` : ""}; {cachedCount}{" "}
      {cachedCount === 1 ? "shows" : "show"} a cached snapshot labeled on the
      tile. Cached rounds are archived, not current world records.
    </p>
  );
}
