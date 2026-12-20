import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { timingSafeEqual } from 'crypto';
import { CODEX_CACHE_TAG } from '@/lib/codex-data';

export const runtime = 'nodejs';

// POST with `Authorization: Bearer <CODEX_REVALIDATE_SECRET>` — drop the cached codex data so
// the next request reads the database. The import job (scripts/codex-db.mts) calls this after
// it has written changed rows.
export async function POST(request: NextRequest) {
  const secret = process.env.CODEX_REVALIDATE_SECRET;
  const given = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  if (!secret || given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  revalidateTag(CODEX_CACHE_TAG, { expire: 0 });
  return NextResponse.json({ ok: true });
}
