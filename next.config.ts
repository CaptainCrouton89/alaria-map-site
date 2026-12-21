import type { NextConfig } from "next";

// With the codex database configured, the three whole-codex JSON files are served from the
// database instead of the copies the build writes into public/ (see src/lib/codex-data.ts).
const codexFromDatabase = Boolean(
  process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CODEX_D1_DATABASE_ID && process.env.CODEX_D1_TOKEN,
);

const nextConfig: NextConfig = {
  // The pinning tool edits files in the local checkout.
  pageExtensions: process.env.NODE_ENV === 'development' ? ['dev.tsx', 'dev.ts', 'tsx', 'ts', 'jsx', 'js'] : undefined,
  async rewrites() {
    return {
      beforeFiles: codexFromDatabase
        ? [
            { source: '/codex-search.json', destination: '/api/codex/output/search' },
            { source: '/locations.json', destination: '/api/codex/output/locations' },
            { source: '/codex-edges.json', destination: '/api/codex/output/edges' },
          ]
        : [],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
