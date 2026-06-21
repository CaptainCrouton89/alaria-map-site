import type { AdventureScene } from '@/types/adventure';
import { LeadList } from './LeadList';
import { SCENE_TYPE_LABEL } from './sceneUtil';

/**
 * A scene's runnable "control panel," rendered in place of the `adv-scene` fence WS1 emits
 * directly under the scene's `###` heading. Carries the `id="scene-<id>"` anchor that leads
 * link to, the scene's type / core·optional / must-reach badges, and the {@link LeadList}.
 *
 * It does NOT re-print the scene's prose — that follows in the markdown. Stat slots render
 * nothing: the rules-agnostic seam is invisible in the MVP (§4.3).
 */
export function SceneCard({
  scene,
  scenes,
  nameById,
}: {
  scene: AdventureScene;
  scenes: Map<string, AdventureScene>;
  nameById: Record<string, string>;
}) {
  return (
    <div
      id={`scene-${scene.id}`}
      className="not-prose my-5 scroll-mt-24 overflow-hidden rounded-md border border-border bg-parchment-light/40"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-2.5">
        <span className="text-[10px] uppercase tracking-[0.14em] font-display text-ink-muted">
          {SCENE_TYPE_LABEL[scene.type]}
        </span>
        <span aria-hidden className="text-ink-muted/50">·</span>
        <span
          className={`rounded-sm border px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] font-display ${
            scene.tag === 'core'
              ? 'border-gold-muted/60 text-gold-muted'
              : 'border-border text-ink-muted'
          }`}
        >
          {scene.tag}
        </span>
        {scene.mustReach && (
          <span
            className="rounded-sm border px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] font-display"
            style={{ color: 'rgb(208,106,90)', borderColor: 'rgba(208,106,90,0.5)' }}
          >
            Must reach
          </span>
        )}
      </div>
      <div className="px-4 py-3">
        <LeadList scene={scene} scenes={scenes} nameById={nameById} />
      </div>
    </div>
  );
}
