import { PROOF_PILLARS, PROFILE } from "../data/portfolio";

export function BentoProof() {
  return (
    <section aria-labelledby="proof-title" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            01 — Engineering Proof
          </p>
          <h2 id="proof-title" className="font-serif-display mt-1 text-2xl font-medium tracking-tight sm:text-3xl">
            Built on live products
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--muted)]">
          {PROFILE.aboutParagraphs[0]}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="surface-card card-hover relative overflow-hidden rounded-2xl p-5"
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
