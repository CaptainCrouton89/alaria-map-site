import type { ReactNode } from 'react';
import { SystemProvider } from '@/components/codex/SystemProvider';

/**
 * Codex-wide layout. Wraps every codex surface (landing, entity, tag) in the
 * reader's {@link SystemProvider} so the floating `CodexChrome` toggle and each
 * entity page's `<Statblock>` share one persisted Neutral · D&D 5e setting.
 */
export default function CodexLayout({ children }: { children: ReactNode }) {
  return <SystemProvider>{children}</SystemProvider>;
}
