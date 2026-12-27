import { NextResponse } from 'next/server';
import { getCodexOutput, getCodexOutputHash } from '@/lib/codex-data';
import { CODEX_OUTPUTS } from '@/lib/codex-compile/store';
import type { CodexOutputName } from '@/lib/codex-compile/store';

export const runtime = 'nodejs';

// The search index, map locations and map edges, read from the database. next.config.ts
// rewrites /codex-search.json, /locations.json and /codex-edges.json here, so the browser keeps asking for the same URLs.
// The browser keeps its copy and asks each time whether it is still current, so an edit shows at once.
export async function GET(request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!(CODEX_OUTPUTS as readonly string[]).includes(name)) return NextResponse.json({ error: 'unknown output' }, { status: 404 });
  const output = name as CodexOutputName;
  const cacheControl = 'public, max-age=0, must-revalidate';

  const known = request.headers.get('if-none-match');
  if (known) {
    const hash = await getCodexOutputHash(output);
    // Cloudflare marks the tag weak (W/"…") when it compresses the response.
    if (hash && known.includes(`"${hash}"`)) {
      return new NextResponse(null, { status: 304, headers: { etag: `W/"${hash}"`, 'cache-control': cacheControl } });
    }
  }

  const current = await getCodexOutput(output);
  if (!current) return NextResponse.json({ error: 'not built' }, { status: 404 });
  return new NextResponse(current.json, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cacheControl,
      ...(current.hash && { etag: `W/"${current.hash}"` }),
    },
  });
}
