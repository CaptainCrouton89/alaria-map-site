import { NextResponse } from 'next/server';
import { getCodexOutput } from '@/lib/codex-data';
import { CODEX_OUTPUTS } from '@/lib/codex-compile/store';
import type { CodexOutputName } from '@/lib/codex-compile/store';

export const runtime = 'nodejs';

// The search index, map locations and map edges, read from the database. next.config.ts
// rewrites /codex-search.json, /locations.json and /codex-edges.json here when the database
// is configured, so the browser keeps asking for the same URLs.
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!(CODEX_OUTPUTS as readonly string[]).includes(name)) return NextResponse.json({ error: 'unknown output' }, { status: 404 });
  const json = await getCodexOutput(name as CodexOutputName);
  if (json == null) return NextResponse.json({ error: 'not built' }, { status: 404 });
  return new NextResponse(json, {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' },
  });
}
