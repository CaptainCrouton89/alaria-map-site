import type { D1Database, SendEmail } from '@cloudflare/workers-types';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { d1ConfigFromEnv, type D1Config } from '@/lib/codex-compile/d1';

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    EMAIL: SendEmail;
  }
}

export function workerEnv(): CloudflareEnv | null {
  return navigator.userAgent === 'Cloudflare-Workers' ? getCloudflareContext().env : null;
}

/** Vercel uses the HTTP API. Local development without database settings reads files. */
export function codexDb(): D1Config | null {
  const env = workerEnv();
  return env ? { binding: env.DB } : d1ConfigFromEnv();
}
