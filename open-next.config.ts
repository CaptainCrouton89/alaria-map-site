import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// Pages prerendered at build time are served read-only from the static assets. Codex data is
// read from the database on every request, so nothing is cached or revalidated at runtime.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
