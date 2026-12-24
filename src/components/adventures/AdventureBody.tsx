'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Adventure, AdventureScene } from '@/types/adventure';
import { MarkdownContent } from '@/components/codex/MarkdownContent';
import { ReadAloud } from './ReadAloud';
import { GMCallout } from './GMCallout';
import { SceneCard } from './SceneCard';
import { BangCard, parseBeatTag } from './BangCard';

// ── hast helpers ──────────────────────────────────────────────────────────────
// react-markdown is v10 — the `code` component has NO `inline` prop; we dispatch on
// the fence language carried in the `<code>`'s className, inspected via the hast node.
interface HastNode {
  type?: string;
  value?: string;
  tagName?: string;
  properties?: { className?: unknown };
  children?: HastNode[];
}

function hastText(node?: HastNode): string {
  if (!node) return '';
  if (typeof node.value === 'string') return node.value;
  if (Array.isArray(node.children)) return node.children.map(hastText).join('');
  return '';
}

function fenceLanguage(codeNode?: HastNode): string | undefined {
  const cls = codeNode?.properties?.className;
  if (!Array.isArray(cls)) return undefined;
  const lang = cls.find((c): c is string => typeof c === 'string' && c.startsWith('language-'));
  return lang ? lang.slice('language-'.length) : undefined;
}

function isLoneImageParagraph(node?: HastNode): boolean {
  const children = node?.children;
  if (!Array.isArray(children)) return false;
  const meaningful = children.filter(
    (c) => !(c.type === 'text' && typeof c.value === 'string' && c.value.trim() === ''),
  );
  return meaningful.length === 1 && meaningful[0].type === 'element' && meaningful[0].tagName === 'img';
}

/**
 * The adventure body renderer (the model is codex `CodexBody`). Renders the build's full
 * GM-facing `content` through react-markdown with custom overrides:
 *
 *  - `pre`  — dispatches fenced blocks on language: `read-aloud`→ReadAloud, `gm`→GMCallout,
 *             `adv-scene`→SceneCard (looked up in the scene map via closure), `adv-beat`→BangCard
 *             (the generator fences each beat's tag paragraph; we split the tag off the literal
 *             fence text — prod-robust, no react-markdown children dependency), else default.
 *  - `p`    — lone-image paragraphs pass through; everything else is an ordinary paragraph.
 *  - `a`    — resolved `/codex/…` wikilinks route through next/link, as in the codex.
 *
 * `<!-- lead -->` / `<!-- stats -->` sentinels were stripped by the build; lead data lives
 * structured on `scenes[]` and the stat seam stays invisible (§4.3).
 */
export function AdventureBody({ adventure }: { adventure: Pick<Adventure, 'content' | 'scenes' | 'visitsResolved'> }) {
  const sceneMap = useMemo(
    () => new Map<string, AdventureScene>(adventure.scenes.map((s) => [s.id, s])),
    [adventure.scenes],
  );
  const nameById = useMemo(() => {
    const m: Record<string, string> = {};
    for (const r of adventure.visitsResolved ?? []) m[r.id] = r.name;
    return m;
  }, [adventure.visitsResolved]);

  const components: Components = useMemo(
    () => ({
      a({ href, children, ...rest }) {
        if (typeof href === 'string' && (href.startsWith('/codex/') || href.startsWith('/adventures/'))) {
          return (
            <Link
              href={href}
              className="text-gold underline decoration-gold-muted/50 underline-offset-2 hover:text-[#f3dd8a] hover:decoration-gold"
            >
              {children}
            </Link>
          );
        }
        return (
          <a href={href} {...rest}>
            {children}
          </a>
        );
      },
      img({ src, alt }) {
        if (typeof src !== 'string') return null;
        const caption = typeof alt === 'string' ? alt : '';
        return (
          <figure className="not-prose mx-auto my-8" style={{ maxWidth: '560px' }}>
            <img
              src={src}
              alt={caption}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded border border-border/60"
            />
            {caption && (
              <figcaption className="mt-2 text-center font-serif text-[0.85rem] italic text-ink-muted">
                {caption}
              </figcaption>
            )}
          </figure>
        );
      },
      table({ children }) {
        return (
          <div className="mb-[1.3em] max-w-full overflow-x-auto">
            <table className="!mb-0">{children}</table>
          </div>
        );
      },
      p({ node, children }) {
        const hnode = node as unknown as HastNode;
        if (isLoneImageParagraph(hnode)) return <>{children}</>;
        return <p>{children}</p>;
      },
      pre({ node, children }) {
        const hnode = node as unknown as HastNode;
        const codeNode = hnode?.children?.find(
          (c) => c.type === 'element' && c.tagName === 'code',
        );
        const lang = fenceLanguage(codeNode);
        const text = hastText(codeNode);
        if (lang === 'read-aloud') return <ReadAloud text={text} />;
        if (lang === 'gm') return <GMCallout text={text} />;
        if (lang === 'adv-scene') {
          const scene = sceneMap.get(text.trim());
          if (!scene) return null;
          return <SceneCard scene={scene} scenes={sceneMap} nameById={nameById} />;
        }
        if (lang === 'adv-beat') {
          const nl = text.indexOf('\n');
          const tagLine = (nl >= 0 ? text.slice(0, nl) : text).trim();
          const tag = parseBeatTag(tagLine);
          if (!tag) return <pre>{children}</pre>;
          const beatBody = nl >= 0 ? text.slice(nl + 1) : '';
          return (
            <BangCard tag={tag}>
              <MarkdownContent content={beatBody} />
            </BangCard>
          );
        }
        return <pre>{children}</pre>;
      },
    }),
    [sceneMap, nameById],
  );

  return (
    <div className="max-w-prose">
      <div className="codex-prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {adventure.content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
