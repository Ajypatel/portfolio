import { Compass, Flame, Layers3 } from "lucide-react";
import { PROOF_PILLARS, PROFILE } from "../data/portfolio";

const PILLAR_ICONS = {
  "self-taught": Flame,
  versatile: Compass,
  "product-depth": Layers3,
} as const;

export function BentoProof() {
  const { mindset } = PROFILE;

  return (
    <section aria-labelledby="proof-title" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            {mindset.eyebrow}
          </p>
          <h2 id="proof-title" className="font-serif-display mt-1 text-2xl font-medium tracking-tight sm:text-3xl">
            {mindset.title}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--muted)]">{mindset.lead}</p>
      </div>

      {/* 3 Scannable Mindset Pillars */}
      <div className="mb-4 grid gap-3.5 md:grid-cols-3">
        {mindset.pillars.map((item) => {
          const Icon = PILLAR_ICONS[item.id];
          return (
            <article key={item.id} className="surface-card card-hover rounded-2xl p-4">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
            </article>
          );
        })}
      </div>

      {/* 4 High-Signal Product Metric Tiles */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="surface-raised card-hover relative overflow-hidden rounded-2xl p-4"
            style={{
              borderColor: `color-mix(in srgb, ${pillar.accent} 24%, var(--line))`,
            }}
          >
            <div
              className="pointer-events-none absolute top-0 right-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full opacity-25 blur-xl"
              style={{ background: pillar.accent }}
              aria-hidden="true"
            />
            <p
              className="font-serif-display text-3xl font-semibold tracking-tight"
              style={{ color: pillar.accent }}
            >
              {pillar.metric}
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--ink)]">{pillar.label}</h3>
            <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{pillar.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
