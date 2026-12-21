'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LockOpen } from 'lucide-react';

export function AdminPanel() {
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
          <div>
            {process.env.NODE_ENV === 'development' && (
              <Link href="/pin" className="text-xs text-[#9a8f7a] hover:text-[#c9a227]">
                Pinning tool →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
