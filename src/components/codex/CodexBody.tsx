import type { CodexEntry, EntryWeight } from '@/types/codex';
import { MarkdownContent } from './MarkdownContent';
import { EntryToc } from './EntryToc';
import { withoutPlaceholderSections } from '@/lib/entry-stub';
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
  const content = withoutPlaceholderSections(entry.content);
  const dropcap = weight === 'legendary' || weight === 'major';

  return (
    <div>
      <EntryToc
        content={content}
        accent={accent}
        extra={indexEntries.length ? [{ id: ENTRY_INDEX_ID, text: 'Index of creatures, peoples and places', level: 2, line: 0 }] : []}
      />
      <div className={`codex-prose codex-entry-body${dropcap ? ' codex-prose--dropcap' : ''}`}>
        <MarkdownContent content={content} />

        {entry.mechanics && (
          <details className="codex-mechanics">
            <summary className="codex-mechanics__summary">
              <span className="codex-mechanics__title">Game mechanics</span>
              <span className="codex-mechanics__hint" aria-hidden="true">
                <span className="codex-mechanics__hint-closed">Show rules</span>
                <span className="codex-mechanics__hint-open">Hide rules</span>
              </span>
              <svg className="codex-mechanics__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="codex-mechanics__body">
              <MarkdownContent content={entry.mechanics} />
            </div>
          </details>
        )}
      </div>
      {indexEntries.length > 0 && <EntryIndex entries={indexEntries} accent={accent} />}
    </div>
  );
}
