import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { getSessionFromRequest } from '@/lib/session';
import { getEntryById } from '@/lib/codex-data';
import { readSource, writeSource, safeEntityFile, StaleEditError } from '@/lib/codex-source';

export const runtime = 'nodejs';
// A save loads every source and recompiles the whole codex.
export const maxDuration = 60;

async function resolve(id: string | null) {
  if (!id) return null;
  const entry = await getEntryById(id);
  const file = entry?.entityFile && safeEntityFile(entry.entityFile);
  return entry && file ? { entry, file } : null;
}

// GET ?id=<entryId> — the entry's raw .md source (admins only).
export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const r = await resolve(request.nextUrl.searchParams.get('id'));
  if (!r) return NextResponse.json({ error: 'unknown entry' }, { status: 404 });
  const src = await readSource(r.file);
  if (!src) return NextResponse.json({ error: 'source file missing' }, { status: 404 });
  return NextResponse.json({ ...src, name: r.entry.name, });
}

// PUT { id, text, sha? } — save the entry's .md source.
export async function PUT(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { id?: string; text?: string; sha?: string } | null;
  const r = await resolve(body?.id ?? null);
  if (!r || typeof body?.text !== 'string') return NextResponse.json({ error: 'bad request' }, { status: 400 });

  const s = getSessionFromRequest(request);
  try {
    const result = await writeSource(r.file, body.text, {
      sha: body.sha,
      author: { name: s?.name ?? 'Alaria admin', email: s?.email ?? 'admin@alariawiki.online' },
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    const status = e instanceof StaleEditError ? 409 : 400;
    return NextResponse.json({ error: (e as Error).message }, { status });
  }
}
