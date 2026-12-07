/** Locally persisted holiday overlay. Default on Dec 1–Jan 2 inclusive (visitor local). */

export const CHRISTMAS_STORAGE_KEY = "bo2.loadouts.christmasOverlay";

/** Dec 1 through Jan 2, inclusive, in the given date's local calendar. */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === 11 && day >= 1) return true;
  if (month === 0 && day <= 2) return true;
  return false;
}

export function readChristmasPreference(
  storage: Pick<Storage, "getItem"> | null | undefined,
  now: Date = new Date(),
): boolean {
  const value = storage?.getItem(CHRISTMAS_STORAGE_KEY);
  if (value === "on") return true;
  if (value === "off") return false;
  return isChristmasSeason(now);
}

export function writeChristmasPreference(
  storage: Pick<Storage, "setItem"> | null | undefined,
  enabled: boolean,
) {
  storage?.setItem(CHRISTMAS_STORAGE_KEY, enabled ? "on" : "off");
}
