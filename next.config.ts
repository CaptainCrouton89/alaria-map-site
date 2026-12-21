import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The pinning tool edits files in the local checkout.
  pageExtensions: process.env.NODE_ENV === 'development' ? ['dev.tsx', 'dev.ts', 'tsx', 'ts', 'jsx', 'js'] : undefined,
  async rewrites() {
    return {
      // The codex JSON comes from the database, not the copies the build writes into public/.
      beforeFiles: [
        { source: '/codex-search.json', destination: '/api/codex/output/search' },
        { source: '/locations.json', destination: '/api/codex/output/locations' },
        { source: '/codex-edges.json', destination: '/api/codex/output/edges' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
