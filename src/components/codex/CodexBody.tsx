import type { CodexEntry, EntryWeight } from '@/types/codex';
import { MarkdownContent } from './MarkdownContent';
import { EntryToc } from './EntryToc';
import { EntryIndex, ENTRY_INDEX_ID } from './EntryIndex';

interface CodexBodyProps {
  entry: CodexEntry;
  weight: EntryWeight;
  /** Entries named by an overview, resolved, for its index. */
  indexEntries?: CodexEntry[];
  accent: string;
}

/**
 * The reading column: the entity's body rendered as styled prose.
 * Weighty entries (legendary/major) open with an illuminated initial.
 * Body illustrations are authored inline in the markdown (rendered as figures
 * by MarkdownContent), so the column carries no hardcoded image of its own.
 */
export function CodexBody({ entry, weight, indexEntries = [], accent }: CodexBodyProps) {
  const dropcap = weight === 'legendary' || weight === 'major';

  return (
    <div>
      <EntryToc
        content={entry.content}
        accent={accent}
        extra={indexEntries.length ? [{ id: ENTRY_INDEX_ID, text: 'Index of creatures, peoples and places', level: 2, line: 0 }] : []}
      />
      <div className={`codex-prose codex-entry-body${dropcap ? ' codex-prose--dropcap' : ''}`}>
        <MarkdownContent content={entry.content} />

        {entry.mechanics && (
          <details className="codex-mechanics mt-8 border-t border-border pt-4">
            <summary className="cursor-pointer select-none text-sm font-medium uppercase tracking-wide text-ink-muted hover:text-gold transition-colors">
              Game mechanics
            </summary>
            <div className="mt-4">
              <MarkdownContent content={entry.mechanics} />
            </div>
          </details>
        )}
      </div>
      {indexEntries.length > 0 && <EntryIndex entries={indexEntries} accent={accent} />}
    </div>
  );
}
