/**
 * Date-window and preference tests for the holiday overlay.
 * Independent of React. Run: npx tsx --tsconfig tsconfig.json scripts/validate-christmas.ts
 */
import {
  CHRISTMAS_STORAGE_KEY,
  isChristmasSeason,
  readChristmasPreference,
  writeChristmasPreference,
} from "../src/lib/christmas";

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`FAIL ${message}`);
    process.exit(1);
  }
}

function d(year: number, monthIndex: number, day: number): Date {
  return new Date(year, monthIndex, day, 12, 0, 0, 0);
}

assert(!isChristmasSeason(d(2026, 10, 30)), "Nov 30 is out of season");
assert(isChristmasSeason(d(2026, 11, 1)), "Dec 1 inclusive start");
assert(isChristmasSeason(d(2026, 11, 6)), "Dec 6 in season");
assert(isChristmasSeason(d(2026, 11, 31)), "Dec 31 in season");
assert(isChristmasSeason(d(2027, 0, 1)), "Jan 1 in season");
assert(isChristmasSeason(d(2027, 0, 2)), "Jan 2 inclusive end");
assert(!isChristmasSeason(d(2027, 0, 3)), "Jan 3 is out of season");
assert(!isChristmasSeason(d(2027, 1, 1)), "Feb 1 is out of season");
assert(isChristmasSeason(d(2025, 11, 1)), "annual: previous Dec 1");
assert(isChristmasSeason(d(2028, 0, 2)), "annual: later Jan 2");

const memory = new Map<string, string>();
const storage = {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => {
    memory.set(key, value);
  },
};

assert(
  readChristmasPreference(storage, d(2026, 11, 6)) === true,
  "in-season default on with empty storage",
);
assert(
  readChristmasPreference(storage, d(2026, 5, 6)) === false,
  "out-of-season default off with empty storage",
);

writeChristmasPreference(storage, false);
assert(memory.get(CHRISTMAS_STORAGE_KEY) === "off", "persist off");
assert(
  readChristmasPreference(storage, d(2026, 11, 6)) === false,
  "stored off wins over in-season default",
);

writeChristmasPreference(storage, true);
assert(memory.get(CHRISTMAS_STORAGE_KEY) === "on", "persist on");
assert(
  readChristmasPreference(storage, d(2026, 5, 6)) === true,
  "stored on wins over out-of-season default",
);

assert(
  readChristmasPreference(null, d(2026, 11, 1)) === true,
  "null storage uses season",
);

console.log("OK christmas season + preference");
