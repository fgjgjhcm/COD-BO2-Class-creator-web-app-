"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { readChristmasPreference } from "@/lib/christmas";

const PREFERENCE_EVENT = "bo2-christmas-overlay";

/** Soft incandescent glows aligned to lights.webp in the same scale box. */
const BULBS = [
  { x: "1.84%", y: "31.8%", color: "255, 78, 58", dur: 3.6, delay: -0.5 },
  { x: "9.57%", y: "41.7%", color: "236, 168, 64", dur: 4.4, delay: -1.9 },
  { x: "15.20%", y: "33.0%", color: "92, 186, 96", dur: 3.1, delay: -2.7 },
  { x: "22.97%", y: "28.7%", color: "186, 214, 232", dur: 5.0, delay: -0.8 },
  { x: "28.40%", y: "38.7%", color: "255, 74, 56", dur: 3.8, delay: -3.4 },
  { x: "36.88%", y: "30.5%", color: "88, 178, 90", dur: 4.7, delay: -1.2 },
  { x: "43.16%", y: "33.4%", color: "232, 164, 58", dur: 3.3, delay: -4.1 },
  { x: "49.65%", y: "40.3%", color: "255, 80, 60", dur: 4.2, delay: -2.2 },
  { x: "57.58%", y: "28.0%", color: "178, 208, 230", dur: 5.2, delay: -0.3 },
  { x: "63.48%", y: "33.5%", color: "90, 182, 94", dur: 3.5, delay: -3.8 },
  { x: "72.30%", y: "37.9%", color: "236, 170, 62", dur: 4.6, delay: -1.6 },
  { x: "77.46%", y: "29.5%", color: "255, 76, 58", dur: 3.9, delay: -2.9 },
  { x: "82.81%", y: "31.7%", color: "94, 184, 98", dur: 4.9, delay: -0.9 },
  { x: "90.51%", y: "34.0%", color: "232, 214, 176", dur: 3.2, delay: -4.6 },
  { x: "95.20%", y: "36.9%", color: "234, 162, 56", dur: 4.3, delay: -2.4 },
] as const;

function subscribePreference(onStoreChange: () => void) {
  window.addEventListener(PREFERENCE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(PREFERENCE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getPreferenceSnapshot(): boolean {
  return readChristmasPreference(window.localStorage);
}

function subscribeClient() {
  return () => {};
}

export function ChristmasLights() {
  const isClient = useSyncExternalStore(
    subscribeClient,
    () => true,
    () => false,
  );
  const enabled = useSyncExternalStore(
    subscribePreference,
    getPreferenceSnapshot,
    () => false,
  );

  if (!isClient || !enabled) return null;

  return (
    <div className="xmas-lights-row" aria-hidden="true">
      <div className="xmas-lights-scale">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="xmas-lights"
          src="/images/christmas/lights.webp"
          width={2560}
          height={200}
          alt=""
          draggable={false}
        />
        {BULBS.map((bulb, index) => (
          <span
            key={index}
            className="xmas-bulb-glow"
            style={
              {
                "--xmas-bx": bulb.x,
                "--xmas-by": bulb.y,
                "--xmas-glow": bulb.color,
                "--xmas-tw": `${bulb.dur}s`,
                "--xmas-td": `${bulb.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
