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
    <section aria-labelledby="proof-title" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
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

      {/* Personal Ethos & Versatility Bento Row */}
      <div className="mb-4 grid gap-4 md:grid-cols-3">
        {mindset.pillars.map((item) => {
          const Icon = PILLAR_ICONS[item.id];
          return (
            <article
              key={item.id}
              className="surface-card card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-base font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quantitative Product Proof */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="surface-raised card-hover relative overflow-hidden rounded-2xl p-5"
          >
            <div
              className="pointer-events-none absolute top-0 right-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full opacity-20 blur-xl"
              style={{ background: pillar.accent }}
              aria-hidden="true"
            />
            <p
              className="font-serif-display text-3xl font-semibold tracking-tight"
              style={{ color: pillar.accent }}
            >
              {pillar.metric}
            </p>
            <h3 className="mt-2 text-sm font-semibold text-[var(--ink)]">{pillar.label}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{pillar.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
