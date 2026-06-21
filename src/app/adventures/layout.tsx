import type { ReactNode } from 'react';
import { SystemProvider } from '@/components/codex/SystemProvider';

/**
 * Adventures-wide layout. Mirrors the codex layout: every adventure surface mounts the
 * shared {@link CodexChrome}, whose `SystemToggle` reads the reader's {@link SystemProvider}
 * context — so the provider must wrap these routes too.
 */
export default function AdventuresLayout({ children }: { children: ReactNode }) {
  return <SystemProvider>{children}</SystemProvider>;
}
