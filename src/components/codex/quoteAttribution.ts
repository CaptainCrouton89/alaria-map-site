interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

/**
 * Rehype plugin: a blockquote whose last line starts with "— " gets that line moved out of the
 * quote's paragraph into a <footer>, so it can be styled as the attribution. The line is split as
 * nodes, not text, because attributions contain links and italics. The stylesheet draws the dash and
 * the quotation mark, so the authored ones are dropped.
 */
export function rehypeQuoteAttribution() {
  return (tree: unknown) => visit(tree as HastNode);
}

function visit(node: HastNode) {
  if (node.tagName === 'blockquote') splitAttribution(node);
  node.children?.forEach(visit);
}

function splitAttribution(quote: HastNode) {
  const paragraph = quote.children?.findLast((c) => c.type === 'element');
  if (paragraph?.tagName !== 'p' || !paragraph.children) return;

  const nodes = paragraph.children;
  const at = nodes.findLastIndex((c) => c.type === 'text' && /\n— /.test(c.value ?? ''));
  if (at === -1) return;

  const text = nodes[at].value ?? '';
  const breakAt = text.lastIndexOf('\n— ');
  const footer: HastNode = {
    type: 'element',
    tagName: 'footer',
    properties: {},
    children: [
      // One element, so the footer's flex layout sees the whole attribution as a single item.
      {
        type: 'element',
        tagName: 'span',
        properties: {},
        children: [{ type: 'text', value: text.slice(breakAt + 3) }, ...nodes.slice(at + 1)],
      },
    ],
  };
  const words = [...nodes.slice(0, at), { type: 'text', value: text.slice(0, breakAt) }].filter(
    (c) => c.type !== 'text' || c.value !== '',
  );
  // A quote written wholly in italics is not emphasis; unwrap it.
  paragraph.children = words.length === 1 && words[0].tagName === 'em' ? (words[0].children ?? []) : words;
  dropQuotationMarks(paragraph.children);
  quote.children?.splice(quote.children.indexOf(paragraph) + 1, 0, footer);
}

/** Drops a pair of quotation marks that encloses the whole quote. */
function dropQuotationMarks(nodes: HastNode[]) {
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (first?.type !== 'text' || last?.type !== 'text') return;
  if (!/^["“]/.test(first.value ?? '') || !/["”]$/.test(last.value ?? '')) return;
  first.value = first.value?.slice(1);
  last.value = last.value?.slice(0, -1);
}
