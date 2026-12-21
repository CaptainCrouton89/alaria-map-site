import type { D1Database } from '@cloudflare/workers-types';

/**
 * Minimal client for the Alaria Codex database (Cloudflare D1). The site, a Cloudflare Worker,
 * uses its `DB` binding (src/lib/cloudflare.ts). Scripts, the GitHub import job and local
 * development use Cloudflare's HTTP API with a token.
 *
 * No `@/` imports here: scripts/codex-db.mts runs this file under Node type-stripping.
 */
interface D1HttpConfig {
  accountId: string;
  databaseId: string;
  token: string;
}

export type D1Config = D1HttpConfig | { binding: D1Database };

export interface D1Statement {
  sql: string;
  params?: unknown[];
}

/** The database settings from the environment, or null when the site should read files instead. */
export function d1ConfigFromEnv(env: Record<string, string | undefined> = process.env): D1HttpConfig | null {
  const accountId = env.CLOUDFLARE_ACCOUNT_ID;
  const databaseId = env.CODEX_D1_DATABASE_ID;
  const token = env.CODEX_D1_TOKEN;
  return accountId && databaseId && token ? { accountId, databaseId, token } : null;
}

interface D1Response<T> {
  success: boolean;
  errors?: { code: number; message: string }[];
  result?: { results: T[]; success: boolean }[];
}

async function post<T>(cfg: D1HttpConfig, body: unknown): Promise<T[][]> {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${cfg.accountId}/d1/database/${cfg.databaseId}/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.token}`, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    },
  );
  const json = (await res.json().catch(() => null)) as D1Response<T> | null;
  if (!res.ok || !json?.success || !json.result) {
    const detail = json?.errors?.map((e) => `${e.code} ${e.message}`).join('; ') ?? `HTTP ${res.status}`;
    throw new Error(`D1 query failed: ${detail}`);
  }
  return json.result.map((r) => r.results);
}

export async function d1Query<T>(cfg: D1Config, sql: string, params: unknown[] = []): Promise<T[]> {
  if ('binding' in cfg) return (await cfg.binding.prepare(sql).bind(...params).all<T>()).results;
  return (await post<T>(cfg, { sql, params }))[0];
}

// D1 limits: a bound value up to 2 MB, and very large requests are rejected.
const MAX_BATCH_STATEMENTS = 40;
const MAX_BATCH_BYTES = 900_000;

function statementBytes(s: D1Statement): number {
  let n = s.sql.length;
  for (const p of s.params ?? []) n += typeof p === 'string' ? Buffer.byteLength(p) : 8;
  return n;
}

/** Run write statements in order, split into requests that fit D1's limits. Each request is one transaction. */
export async function d1Write(cfg: D1Config, statements: D1Statement[]): Promise<void> {
  let batch: D1Statement[] = [];
  let bytes = 0;
  const flush = async () => {
    if (!batch.length) return;
    if ('binding' in cfg) {
      const db = cfg.binding;
      await db.batch(batch.map((s) => db.prepare(s.sql).bind(...(s.params ?? []))));
    } else {
      await post(cfg, { batch: batch.map((s) => ({ sql: s.sql, params: s.params ?? [] })) });
    }
    batch = [];
    bytes = 0;
  };
  for (const s of statements) {
    const size = statementBytes(s);
    if (batch.length >= MAX_BATCH_STATEMENTS || (batch.length && bytes + size > MAX_BATCH_BYTES)) await flush();
    batch.push(s);
    bytes += size;
  }
  await flush();
}
