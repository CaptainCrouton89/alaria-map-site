import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { AdventureScene, Lead, LeadType } from '@/types/adventure';
import { humanizeId, sceneLabel } from './sceneUtil';

// Movement-menu hues (craft §1). A clue is the load-bearing kind; the others tint cool.
const LEAD_TYPE_COLOR: Record<LeadType, string> = {
  clue: 'var(--gold)',
  geography: 'rgb(111,174,126)',
  temporal: 'rgb(210,168,120)',
  proactive: 'rgb(208,106,90)',
  trail: 'rgb(95,180,198)',
  player: 'rgb(169,136,214)',
};

function LeadTypeBadge({ type }: { type: LeadType }) {
  return (
    <span
      className="mt-0.5 inline-block shrink-0 rounded-sm border px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] font-display"
      style={{ color: LEAD_TYPE_COLOR[type], borderColor: 'color-mix(in srgb, currentColor 45%, transparent)' }}
    >
      {type}
    </span>
  );
}

function LeadRow({
  lead,
  dir,
  page,
  scenes,
  nameById,
}: {
  lead: Lead;
  dir: 'out' | 'in';
  /** The page the list is on; a scene on another chapter's page is linked by its full address. */
  page?: string;
  scenes: Map<string, AdventureScene>;
  nameById: Record<string, string>;
}) {
  // Out-leads point at lead.to; in-leads were inverted, so the *other* scene is lead.from.
  const targetScene = dir === 'out' ? lead.to : lead.from;
  const targetPage = scenes.get(targetScene)?.page;
  const Arrow = dir === 'out' ? ArrowRight : ArrowLeft;

  return (
    <li className="flex items-start gap-2 text-sm">
      <LeadTypeBadge type={lead.type} />
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1">
          <Arrow className="h-3 w-3 shrink-0 text-ink-muted" aria-hidden />
          <Link
            href={`${targetPage === page ? '' : targetPage}#scene-${targetScene}`}
            className="font-display text-ink transition-colors hover:text-gold"
          >
            {sceneLabel(targetScene, scenes, nameById)}
          </Link>
        </span>
        <span className="text-ink-muted"> — {lead.via}</span>
        {lead.reveals && (
          <>
            {' '}
            <span className="text-ink-muted" aria-hidden>·</span>{' '}
            <Link
              href={`/codex/${lead.reveals}`}
              className="text-gold underline decoration-gold-muted/50 underline-offset-2 hover:text-[#f3dd8a]"
            >
              {nameById[lead.reveals] ?? humanizeId(lead.reveals)}
            </Link>
          </>
        )}
      </div>
    </li>
  );
}

function LeadGroup({
  label,
  leads,
  dir,
  page,
  scenes,
  nameById,
}: {
  label: string;
  leads: Lead[];
  dir: 'out' | 'in';
  /** The page the list is on; a scene on another chapter's page is linked by its full address. */
  page?: string;
  scenes: Map<string, AdventureScene>;
  nameById: Record<string, string>;
}) {
  if (!leads.length) return null;
  return (
    <div className="flex flex-col gap-1.5">
      <h4 className="text-[10px] uppercase tracking-[0.14em] font-display text-ink-muted">{label}</h4>
      <ul className="flex flex-col gap-1.5">
        {leads.map((lead, i) => (
          <LeadRow
            key={`${dir}-${dir === 'out' ? lead.to : lead.from}-${i}`}
            lead={lead}
            dir={dir}
            page={page}
            scenes={scenes}
            nameById={nameById}
          />
        ))}
      </ul>
    </div>
  );
}

/**
 * The single-source "Leads out / Leads in" widget for a scene. Authored once in `<!-- lead -->`
 * sentinels (WS1), rendered here — never re-typed as prose. Each lead links its target scene to
 * the in-page `#scene-<id>` anchor and any `reveals` codex id to `/codex/<id>`.
 */
export function LeadList({
  scene,
  scenes,
  nameById,
}: {
  scene: AdventureScene;
  scenes: Map<string, AdventureScene>;
  nameById: Record<string, string>;
}) {
  const out = scene.leadsOut ?? [];
  const inb = scene.leadsIn ?? [];
  if (!out.length && !inb.length) {
    return <p className="text-sm text-ink-muted">No leads recorded for this scene.</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      <LeadGroup label="Leads out" leads={out} dir="out" page={scene.page} scenes={scenes} nameById={nameById} />
      <LeadGroup label="Leads in" leads={inb} dir="in" page={scene.page} scenes={scenes} nameById={nameById} />
    </div>
  );
}
