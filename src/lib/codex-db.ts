import type { D1Database } from '@cloudflare/workers-types';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { d1ConfigFromEnv, type D1Config } from '@/lib/codex-compile/d1';

declare global {
  interface CloudflareEnv {
    DB: D1Database;
  }
}

/** The codex database: the Worker's `DB` binding, or the HTTP API (local development); null reads local files. */
export function codexDb(): D1Config | null {
  if (navigator.userAgent !== 'Cloudflare-Workers') return d1ConfigFromEnv();
  return { binding: getCloudflareContext().env.DB };
}
