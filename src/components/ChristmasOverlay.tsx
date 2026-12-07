"use client";

import { useEffect, useSyncExternalStore, type CSSProperties } from "react";
import {
  isChristmasSeason,
  readChristmasPreference,
  writeChristmasPreference,
} from "@/lib/christmas";
import "@/app/christmas.css";

const PREFERENCE_EVENT = "bo2-christmas-overlay";

/** Sparse atmospheric specks — not cartoon flakes. */
const FLAKES = [
  { x: "6%", size: 5, dur: 24, delay: -3, drift: 9, opacity: 0.28, blur: 0 },
  { x: "14%", size: 3, dur: 21, delay: -11, drift: -7, opacity: 0.18, blur: 0.4 },
  { x: "23%", size: 6, dur: 27, delay: -6, drift: 5, opacity: 0.32, blur: 0 },
  { x: "38%", size: 4, dur: 19, delay: -14, drift: -11, opacity: 0.22, blur: 0.6 },
  { x: "47%", size: 3, dur: 26, delay: -8, drift: 4, opacity: 0.16, blur: 0.8 },
  { x: "61%", size: 5, dur: 22, delay: -2, drift: -8, opacity: 0.26, blur: 0 },
  { x: "73%", size: 4, dur: 25, delay: -12, drift: 7, opacity: 0.2, blur: 0.5 },
  { x: "84%", size: 6, dur: 20, delay: -5, drift: -5, opacity: 0.3, blur: 0 },
  { x: "92%", size: 3, dur: 28, delay: -16, drift: 6, opacity: 0.15, blur: 0.7 },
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

export function ChristmasOverlay() {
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

  useEffect(() => {
    if (!isClient) return;
    document.documentElement.dataset.christmasOverlay = enabled ? "on" : "off";
    return () => {
      delete document.documentElement.dataset.christmasOverlay;
    };
  }, [enabled, isClient]);

  function toggle() {
    writeChristmasPreference(window.localStorage, !enabled);
    window.dispatchEvent(new Event(PREFERENCE_EVENT));
  }

  if (!isClient) return null;

  const season = isChristmasSeason();
  const toggleLabel = enabled ? "Holiday overlay on" : "Holiday overlay off";

  return (
    <>
      {enabled ? (
        <div
          className="xmas-overlay"
          data-christmas-decor="on"
          aria-hidden="true"
        >
          <div className="xmas-decor">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="xmas-lights"
              src="/images/christmas/lights.webp"
              width={2560}
              height={200}
              alt=""
              draggable={false}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="xmas-hat"
              src="/images/christmas/hat.webp"
              width={400}
              height={281}
              alt=""
              draggable={false}
            />
            <div className="xmas-flakes">
              {FLAKES.map((flake, index) => (
                <span
                  key={index}
                  className="xmas-flake"
                  style={
                    {
                      "--xmas-x": flake.x,
                      "--xmas-size": `${flake.size}px`,
                      "--xmas-dur": `${flake.dur}s`,
                      "--xmas-delay": `${flake.delay}s`,
                      "--xmas-drift": `${flake.drift}px`,
                      "--xmas-opacity": String(flake.opacity),
                      "--xmas-blur": `${flake.blur}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className="xmas-toggle"
        aria-pressed={enabled}
        aria-label={toggleLabel}
        title={
          season
            ? "Holiday overlay (defaults on Dec 1–Jan 2)"
            : "Holiday overlay (off outside Dec 1–Jan 2 unless you turn it on)"
        }
        onClick={toggle}
      >
        {enabled ? "Holiday on" : "Holiday off"}
      </button>
    </>
  );
}
