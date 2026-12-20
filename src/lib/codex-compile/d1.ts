/**
 * Minimal client for the Alaria Codex database: Cloudflare D1, reached over Cloudflare's HTTP
 * API because the site runs on Vercel, not on a Worker. A query costs a network round trip
 * (a few hundred milliseconds), so server code reads through Next's cache (see codex-data.ts).
 *
 * No `@/` imports here: scripts/codex-db.mts runs this file under Node type-stripping.
 */
export interface D1Config {
  accountId: string;
  databaseId: string;
  token: string;
}

export interface D1Statement {
  sql: string;
  params?: unknown[];
}

/** The database settings from the environment, or null when the site should read files instead. */
export function d1ConfigFromEnv(env: Record<string, string | undefined> = process.env): D1Config | null {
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

async function post<T>(cfg: D1Config, body: unknown): Promise<T[][]> {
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
  return (await post<T>(cfg, { sql, params }))[0];
}

// D1 limits: a bound value up to 2 MB, and the HTTP API rejects very large request bodies.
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
    await post(cfg, { batch: batch.map((s) => ({ sql: s.sql, params: s.params ?? [] })) });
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
