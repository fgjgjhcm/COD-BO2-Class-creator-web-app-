/**
 * Self-hosted BO2 emblem editor (vendored from
 * https://github.com/505e06b2/Black-Ops-2-Emblem-Editor under MIT-0).
 * Trailing slash avoids directory ↔ file redirect fights on Vercel.
 */
export const EMBLEM_EDITOR_PATH = "/emblem-editor/";

/** @deprecated Prefer EMBLEM_EDITOR_PATH — kept as alias for call sites. */
export const EXTERNAL_EMBLEM_EDITOR_URL = EMBLEM_EDITOR_PATH;

export function emblemEditorLoadUrl(code: string): string {
  return `${EMBLEM_EDITOR_PATH}?load=${encodeURIComponent(code.trim())}`;
}
