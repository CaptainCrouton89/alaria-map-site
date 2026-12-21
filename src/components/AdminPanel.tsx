'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LockOpen } from 'lucide-react';
import type { MapEdge, EdgeKind } from '@/types/location';
import { EDGE_KINDS } from '@/types/location';

interface AdminPanelProps {
  edges: MapEdge[];
  visibleEdgeKinds: Set<EdgeKind>;
  toggleEdgeKind: (kind: EdgeKind) => void;
}

export function AdminPanel({
  edges,
  visibleEdgeKinds,
  toggleEdgeKind,
}: AdminPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute bottom-4 right-4 z-[1000] flex flex-col-reverse items-end gap-2">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Admin panel"
        aria-expanded={open}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#4d4436] bg-[#2c2416]/90 text-[#9a8f7a] shadow-lg backdrop-blur-sm transition-colors hover:text-[#c9a227] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
      >
        <LockOpen className="h-4 w-4" aria-hidden />
      </button>
      {open && (
        <div className="w-64 space-y-3 rounded-lg border border-[#4d4436] bg-[#2c2416]/95 p-4 text-[#e8e0d0] shadow-xl backdrop-blur-sm">
          <h3 className="font-display text-sm font-semibold tracking-wide">Relationships</h3>
          <ul className="space-y-2">
            {(Object.keys(EDGE_KINDS) as EdgeKind[]).map((kind) => {
              const { label, color } = EDGE_KINDS[kind];
              const count = edges.filter((e) => e.kind === kind).length;
              const on = visibleEdgeKinds.has(kind);
              return (
                <li key={kind}>
                  <label className="flex cursor-pointer items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggleEdgeKind(kind)}
                      className="accent-[#c9a227]"
                    />
                    <span
                      className="inline-block h-0.5 w-5 rounded"
                      style={{ background: color, opacity: on ? 1 : 0.3 }}
                    />
                    <span className={on ? '' : 'opacity-50'}>{label}</span>
                    <span className="ml-auto tabular-nums text-[#9a8f7a]">{count}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-[#4d4436] pt-2">
            {process.env.NODE_ENV === 'development' && (
              <Link href="/pin" className="text-xs text-[#9a8f7a] hover:text-[#c9a227]">
                Pinning tool →
              </Link>
            )}
            <p className="mt-1 text-[10px] text-[#9a8f7a]">Hover a line for details</p>
          </div>
        </div>
      )}
    </div>
  );
}
