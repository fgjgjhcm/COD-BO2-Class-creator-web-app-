"use client";

import { usePathname } from "next/navigation";
import {
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import {
  isChristmasSeason,
  readChristmasPreference,
  writeChristmasPreference,
} from "@/lib/christmas";
import "@/app/christmas.css";

const PREFERENCE_EVENT = "bo2-christmas-overlay";

/** Soft incandescent glows aligned to the preserved lights.webp bulbs. */
const BULBS = [
  { x: "1.9%", color: "255, 78, 58", dur: 3.6, delay: -0.5 },
  { x: "9.7%", color: "236, 168, 64", dur: 4.4, delay: -1.9 },
  { x: "15.4%", color: "92, 186, 96", dur: 3.1, delay: -2.7 },
  { x: "22.8%", color: "186, 214, 232", dur: 5.0, delay: -0.8 },
  { x: "28.4%", color: "255, 74, 56", dur: 3.8, delay: -3.4 },
  { x: "37.2%", color: "88, 178, 90", dur: 4.7, delay: -1.2 },
  { x: "43.4%", color: "232, 164, 58", dur: 3.3, delay: -4.1 },
  { x: "49.6%", color: "255, 80, 60", dur: 4.2, delay: -2.2 },
  { x: "57.4%", color: "178, 208, 230", dur: 5.2, delay: -0.3 },
  { x: "63.9%", color: "90, 182, 94", dur: 3.5, delay: -3.8 },
  { x: "72.1%", color: "236, 170, 62", dur: 4.6, delay: -1.6 },
  { x: "77.6%", color: "255, 76, 58", dur: 3.9, delay: -2.9 },
  { x: "83.0%", color: "94, 184, 98", dur: 4.9, delay: -0.9 },
  { x: "90.5%", color: "232, 214, 176", dur: 3.2, delay: -4.6 },
  { x: "95.3%", color: "234, 162, 56", dur: 4.3, delay: -2.4 },
] as const;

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

type HatBox = { left: number; top: number; width: number };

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

function measureNavBottom(): number | null {
  const header = document.querySelector("header.seo-header");
  if (!(header instanceof HTMLElement)) return null;
  return Math.round(header.getBoundingClientRect().bottom);
}

function measureHat(): HatBox | null {
  const icon = document.querySelector(".seo-brand-icon");
  if (!(icon instanceof HTMLElement)) return null;
  const box = icon.getBoundingClientRect();
  if (box.width < 8 || box.bottom < 4 || box.top > window.innerHeight) {
    return null;
  }
  const width = box.width * 1.22;
  const height = width * (281 / 400);
  return {
    left: Math.round(box.left + box.width * 0.5 - width * 0.48),
    top: Math.max(0, Math.round(box.top - height * 0.5)),
    width: Math.round(width),
  };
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
  const [navBottom, setNavBottom] = useState<number | null>(null);
  const [hat, setHat] = useState<HatBox | null>(null);

  useLayoutEffect(() => {
    if (!isClient) return;
    document.documentElement.dataset.christmasOverlay = enabled ? "on" : "off";
    return () => {
      delete document.documentElement.dataset.christmasOverlay;
    };
  }, [enabled, isClient]);

  useLayoutEffect(() => {
    if (!isClient || !enabled) {
      setNavBottom(null);
      setHat(null);
      return;
    }

    let frame = 0;
    let attempts = 0;
    let retryTimer = 0;

    const apply = () => {
      setNavBottom(measureNavBottom());
      setHat(measureHat());
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };

    const retry = () => {
      apply();
      attempts += 1;
      if (attempts < 16) {
        retryTimer = window.setTimeout(retry, 50);
      }
    };

    retry();
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    const observer = new ResizeObserver(onScrollOrResize);
    observer.observe(document.documentElement);
    const header = document.querySelector("header.seo-header");
    if (header) observer.observe(header);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(retryTimer);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize);
      observer.disconnect();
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
            {navBottom != null ? (
              <div
                className="xmas-lights-row"
                style={{ top: navBottom }}
              >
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
                        "--xmas-glow": bulb.color,
                        "--xmas-tw": `${bulb.dur}s`,
                        "--xmas-td": `${bulb.delay}s`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            ) : null}
            {hat ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="xmas-hat"
                src="/images/christmas/hat.webp"
                width={400}
                height={281}
                alt=""
                draggable={false}
                style={{
                  left: hat.left,
                  top: hat.top,
                  width: hat.width,
                }}
              />
            ) : null}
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
