"use client";

import { useState } from "react";
import { ClassBuilder } from "@/components/ClassBuilder";
import { useClassBuild } from "@/hooks/useClassBuild";
import { buildShareUrl, copyTextToClipboard } from "@/lib/share";

function ShareableLinkControl({
  build,
  hydrated,
}: {
  build: ReturnType<typeof useClassBuild>["build"];
  hydrated: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyCurrentClassLink() {
    const url = buildShareUrl(build);
    const ok = await copyTextToClipboard(url);
    setStatus(ok ? "copied" : "failed");
    window.setTimeout(() => setStatus("idle"), 2500);
  }

  const label =
    status === "copied"
      ? "Link copied!"
      : status === "failed"
        ? "Copy failed — use Share Class below"
        : "shareable link";

  return (
    <button
      type="button"
      className="builder-shareable-link"
      onClick={() => void copyCurrentClassLink()}
      disabled={!hydrated || status === "copied"}
      aria-live="polite"
      aria-label="Copy a shareable link for the current class"
    >
      {label}
    </button>
  );
}

/** Shared builder session so the intro share control always copies the live class. */
export function BuilderExperience() {
  const controller = useClassBuild();

  return (
    <>
      <header className="builder-seo-intro">
        <p className="builder-seo-eyebrow">Create-a-Class · Pick 10</p>
        <h1 className="builder-seo-h1">Black Ops 2 Class Builder</h1>
        <p className="builder-seo-lead">
          Recreate BO2 Pick 10 classes in a live Create-a-Class simulator —
          weapons, attachments, perks, equipment, and wildcards with a real
          ten-point budget. Share any setup with a{" "}
          <ShareableLinkControl
            build={controller.build}
            hydrated={controller.hydrated}
          />
          .
        </p>
      </header>

      <ClassBuilder controller={controller} />
    </>
  );
}
