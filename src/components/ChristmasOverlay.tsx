"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useSyncExternalStore, type CSSProperties } from "react";
import {
  isChristmasSeason,
  readChristmasPreference,
  writeChristmasPreference,
} from "@/lib/christmas";
import { SITE_ICON } from "@/lib/site";
import "@/app/christmas.css";

const PREFERENCE_EVENT = "bo2-christmas-overlay";
const CHRISTMAS_EMBLEM_SRC = "/images/christmas/emblem.webp";

/**
 * Sparse cinematic snowfall — grain specks at mixed depths, not cartoon flakes.
 * Count restored toward the original overlay, with more size/speed/opacity range.
 * flake.webp max alpha is ~0.47, so CSS opacity stays relatively high.
 */
const FLAKES = [
  { x: "4%", size: 5, dur: 28, delay: -4, drift: 18, opacity: 0.28, blur: 1.15 },
  { x: "9%", size: 9, dur: 17, delay: -11, drift: -22, opacity: 0.55, blur: 0 },
  { x: "14%", size: 6, dur: 24, delay: -7, drift: 26, opacity: 0.34, blur: 0.7 },
  { x: "19%", size: 12, dur: 14, delay: -2, drift: -12, opacity: 0.62, blur: 0 },
  { x: "26%", size: 4, dur: 31, delay: -16, drift: 10, opacity: 0.24, blur: 1.25 },
  { x: "31%", size: 8, dur: 20, delay: -9, drift: -28, opacity: 0.42, blur: 0.25 },
  { x: "37%", size: 11, dur: 16, delay: -5, drift: 20, opacity: 0.58, blur: 0 },
  { x: "43%", size: 6, dur: 26, delay: -13, drift: -16, opacity: 0.32, blur: 0.85 },
  { x: "49%", size: 9, dur: 18, delay: -1, drift: 24, opacity: 0.48, blur: 0.15 },
  { x: "54%", size: 5, dur: 30, delay: -18, drift: -20, opacity: 0.26, blur: 1.2 },
  { x: "60%", size: 14, dur: 13, delay: -6, drift: 14, opacity: 0.66, blur: 0 },
  { x: "66%", size: 7, dur: 23, delay: -10, drift: -24, opacity: 0.36, blur: 0.55 },
  { x: "71%", size: 8, dur: 19, delay: -3, drift: 18, opacity: 0.44, blur: 0.2 },
  { x: "76%", size: 5, dur: 29, delay: -15, drift: -10, opacity: 0.28, blur: 1.05 },
  { x: "81%", size: 11, dur: 15, delay: -8, drift: 22, opacity: 0.56, blur: 0 },
  { x: "86%", size: 6, dur: 25, delay: -12, drift: -18, opacity: 0.33, blur: 0.75 },
  { x: "91%", size: 9, dur: 17, delay: -4, drift: 12, opacity: 0.5, blur: 0.1 },
  { x: "96%", size: 4, dur: 32, delay: -19, drift: -14, opacity: 0.24, blur: 1.3 },
  { x: "22%", size: 7, dur: 21, delay: -14, drift: 8, opacity: 0.4, blur: 0.35 },
  { x: "88%", size: 13, dur: 14, delay: -17, drift: -9, opacity: 0.6, blur: 0 },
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

function applyHolidayEmblem(enabled: boolean) {
  const next = enabled ? CHRISTMAS_EMBLEM_SRC : SITE_ICON;
  document.querySelectorAll("img.seo-brand-icon").forEach((node) => {
    if (!(node instanceof HTMLImageElement)) return;
    if (node.getAttribute("src") !== next) {
      node.src = next;
    }
  });
}

export function ChristmasOverlay() {
  const pathname = usePathname();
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

  useLayoutEffect(() => {
    if (!isClient) return;
    document.documentElement.dataset.christmasOverlay = enabled ? "on" : "off";
    applyHolidayEmblem(enabled);

    let attempts = 0;
    let retryTimer = 0;
    const retry = () => {
      applyHolidayEmblem(enabled);
      attempts += 1;
      if (attempts < 16) {
        retryTimer = window.setTimeout(retry, 50);
      }
    };
    retry();

    return () => {
      window.clearTimeout(retryTimer);
      delete document.documentElement.dataset.christmasOverlay;
      applyHolidayEmblem(false);
    };
  }, [enabled, isClient, pathname]);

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
