import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating Next.js badge so the BO2 loading screen stays clean in dev.
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      // Preserve old share links that pointed at the root builder URL.
      {
        source: "/",
        has: [{ type: "query", key: "c" }],
        destination: "/builder",
        permanent: false,
      },
      // Emblem editor lives under public/emblem-editor (static).
      // Do NOT redirect /emblem-editor ↔ /emblem-editor/ — Vercel/Next
      // trailing-slash normalization will loop (ERR_TOO_MANY_REDIRECTS).
      {
        source: "/editor",
        destination: "/emblem-editor/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
