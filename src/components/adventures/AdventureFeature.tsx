import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AtmosphereType } from "@/types/codex";
import type { AdventureSearchEntry } from "@/types/adventure";
import { atmosRgba, getAtmosphereVisual } from "@/lib/atmosphere";
import { AdventureSigil } from "./AdventureSigil";
import { humanizeId } from "./sceneUtil";

const LENGTH_LABEL: Record<AdventureSearchEntry["length"], string> = {
  "one-shot": "One-shot",
  short: "Short",
  campaign: "Campaign",
};

/** The lead adventure on the index: seal panel, full synopsis, metadata and a call to open it. */
export function AdventureFeature({
  adventure,
}: {
  adventure: AdventureSearchEntry;
}) {
  const visual = getAtmosphereVisual(
    (adventure.atmosphere ?? "default") as AtmosphereType,
  );
  const accent = atmosRgba(visual, 1);
  const chips = [...(adventure.themes ?? []), ...(adventure.tags ?? [])];
  const meta = [
    { label: "Length", value: LENGTH_LABEL[adventure.length] },
    ...(adventure.playtime
      ? [{ label: "Playtime", value: adventure.playtime }]
      : []),
    { label: "Setting", value: visual.label || "Alaria" },
    { label: "Status", value: humanizeId(adventure.status) },
  ];

  return (
    <Link
      href={`/adventures/${adventure.slug}`}
      className="entity-card group"
      style={{ "--ec-accent": visual.rgb.join(", ") } as React.CSSProperties}
    >
      <div className="flex flex-1 flex-col md:flex-row">
        <div
          className="relative flex shrink-0 items-center justify-center border-b border-border p-8 md:w-[300px] md:border-b-0 md:border-r lg:w-[340px]"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${atmosRgba(visual, 0.2)}, rgba(15,13,10,0.55) 75%)`,
          }}
        >
          <AdventureSigil
            title={adventure.title}
            accent={accent}
            className="h-auto w-[180px] md:w-full md:max-w-[240px]"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5 p-6 md:p-8">
          <div>
            <div
              className="mb-2 text-xs uppercase tracking-[0.18em] font-display"
              style={{ color: accent }}
            >
              Featured adventure
            </div>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink transition-colors group-hover:text-gold sm:text-4xl">
              {adventure.title}
            </h2>
          </div>

          <p className="max-w-[42rem] font-serif text-lg leading-relaxed text-ink-muted">
            {adventure.summary || adventure.blurb}
          </p>

          <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4">
            {meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-0.5">
                <dt className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                  {m.label}
                </dt>
                <dd className="font-display text-base text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {chips.slice(0, 8).map((c) => (
                <span
                  key={c}
                  className="rounded-sm border border-border bg-parchment px-2 py-0.5 text-[13px] text-ink-muted"
                >
                  {c}
                </span>
              ))}
            </div>
          )}

          <span
            className="mt-auto inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] font-display"
            style={{ color: accent }}
          >
            Open adventure
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
