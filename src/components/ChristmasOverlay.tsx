"use client";

import { useEffect, useId, useSyncExternalStore, type CSSProperties } from "react";
import {
  isChristmasSeason,
  readChristmasPreference,
  writeChristmasPreference,
} from "@/lib/christmas";
import "@/app/christmas.css";

const PREFERENCE_EVENT = "bo2-christmas-overlay";

const LIGHT_COLORS = [
  "#e23c3c",
  "#2ecc71",
  "#f4d03f",
  "#5dade2",
  "#e67e22",
  "#af7ac5",
];

const FLAKES = [
  { x: "4%", size: 3, dur: 16, delay: -2, drift: 10 },
  { x: "11%", size: 5, dur: 13, delay: -8, drift: -14 },
  { x: "18%", size: 4, dur: 18, delay: -4, drift: 8 },
  { x: "27%", size: 3, dur: 12, delay: -11, drift: 16 },
  { x: "35%", size: 6, dur: 20, delay: -1, drift: -6 },
  { x: "42%", size: 3, dur: 15, delay: -9, drift: 12 },
  { x: "51%", size: 4, dur: 17, delay: -6, drift: -10 },
  { x: "58%", size: 5, dur: 14, delay: -12, drift: 7 },
  { x: "66%", size: 3, dur: 19, delay: -3, drift: -18 },
  { x: "73%", size: 4, dur: 13, delay: -7, drift: 9 },
  { x: "81%", size: 5, dur: 16, delay: -10, drift: -8 },
  { x: "88%", size: 3, dur: 18, delay: -5, drift: 14 },
  { x: "94%", size: 4, dur: 15, delay: -13, drift: -12 },
  { x: "22%", size: 2, dur: 22, delay: -15, drift: 4 },
  { x: "47%", size: 2, dur: 21, delay: -16, drift: -5 },
  { x: "77%", size: 2, dur: 23, delay: -14, drift: 6 },
] as const;

const LIGHT_COUNT = 18;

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
  const reactId = useId();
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
            <Lights uid={reactId} />
            <Garland />
            <SnowBank uid={reactId} />
            <SantaHat uid={reactId} />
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

function Lights({ uid }: { uid: string }) {
  const width = 1200;
  const step = width / (LIGHT_COUNT - 1);
  const wire = Array.from({ length: LIGHT_COUNT }, (_, i) => {
    const x = i * step;
    const y = 8 + Math.sin(i * 0.9) * 5;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <svg
      className="xmas-lights"
      viewBox={`0 0 ${width} 36`}
      preserveAspectRatio="none"
    >
      <path d={wire} fill="none" stroke="#1f4d2a" strokeWidth="2.2" />
      {Array.from({ length: LIGHT_COUNT }, (_, i) => {
        const x = i * step;
        const y = 8 + Math.sin(i * 0.9) * 5;
        const color = LIGHT_COLORS[i % LIGHT_COLORS.length]!;
        return (
          <g key={i} className="xmas-light" style={{ color }}>
            <rect
              x={x - 1}
              y={y}
              width="2"
              height="5"
              fill="#cfcfcf"
            />
            <ellipse
              cx={x}
              cy={y + 12}
              rx="6"
              ry="8"
              fill={`url(#${uid}-bulb-${i})`}
            />
            <defs>
              <radialGradient id={`${uid}-bulb-${i}`} cx="35%" cy="30%">
                <stop offset="0%" stopColor="#fff6c8" stopOpacity="0.95" />
                <stop offset="55%" stopColor={color} />
                <stop offset="100%" stopColor={color} stopOpacity="0.85" />
              </radialGradient>
            </defs>
          </g>
        );
      })}
    </svg>
  );
}

function Garland() {
  const scallops = Array.from({ length: 12 }, (_, i) => {
    const x = i * 100;
    return `M ${x} 4 Q ${x + 50} 26 ${x + 100} 4`;
  }).join(" ");

  return (
    <svg
      className="xmas-garland"
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
    >
      <path
        d={scallops}
        fill="none"
        stroke="#1e7a3a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d={scallops}
        fill="none"
        stroke="#2ecc71"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {Array.from({ length: 23 }, (_, i) => (
        <circle
          key={i}
          cx={28 + i * 50}
          cy={i % 2 === 0 ? 14 : 18}
          r="2.4"
          fill={i % 3 === 0 ? "#c0392b" : "#f4d03f"}
        />
      ))}
    </svg>
  );
}

function SnowBank({ uid }: { uid: string }) {
  return (
    <svg
      className="xmas-snow-bank"
      viewBox={`0 0 1200 18`}
      preserveAspectRatio="none"
    >
      <path
        id={`${uid}-snow`}
        d="M0 14 C 40 4 80 16 120 10 C 170 2 210 16 260 11 C 320 4 360 16 420 9 C 480 2 530 15 590 10 C 650 4 700 16 760 8 C 820 2 870 15 930 11 C 990 4 1040 16 1100 9 C 1140 4 1170 14 1200 8 L 1200 18 L 0 18 Z"
        fill="rgba(255,255,255,0.78)"
      />
    </svg>
  );
}

function SantaHat({ uid }: { uid: string }) {
  return (
    <svg className="xmas-hat" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="48" rx="22" ry="8" fill="#f4f4f4" />
      <path
        d="M14 46 Q 18 18 40 8 Q 52 22 50 46 Z"
        fill={`url(#${uid}-hat)`}
      />
      <ellipse cx="32" cy="47" rx="20" ry="6.5" fill="#fff" />
      <circle cx="41" cy="9" r="6.5" fill="#fff" />
      <defs>
        <linearGradient id={`${uid}-hat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff5a5a" />
          <stop offset="100%" stopColor="#c0392b" />
        </linearGradient>
      </defs>
    </svg>
  );
}
