import { ArrowRight, Briefcase, GraduationCap, Layers } from "lucide-react";
import { EXPERIENCE, PROJECTS, type Project } from "../data/portfolio";

interface ExperienceTimelineProps {
  onOpenProject: (project: Project) => void;
}

export function ExperienceTimeline({ onOpenProject }: ExperienceTimelineProps) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.48fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            03 — Product-Based Experience
          </p>
          <h2 id="experience-title" className="font-serif-display mt-1 text-3xl font-medium tracking-tight">
            Built inside product teams
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            Every role has been long-horizon product engineering — owning database schemas, native bridges, CI/CD pipelines, and live store releases across 6 industries.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <div className="surface-raised rounded-xl p-3">
              <p className="font-serif-display text-xl font-semibold text-[var(--ink)]">4+ yrs</p>
              <p className="text-[11px] text-[var(--muted)]">Product Engineering</p>
            </div>
            <div className="surface-raised rounded-xl p-3">
              <p className="font-serif-display text-xl font-semibold text-[var(--ink)]">10</p>
              <p className="text-[11px] text-[var(--muted)]">Shipped Products</p>
            </div>
          </div>
        </div>

        <ol className="relative space-y-4 border-l border-[var(--line)] pl-6">
          {EXPERIENCE.map((item) => {
            const shipped = item.shippedProjectIds
              .map((id) => PROJECTS.find((p) => p.id === id))
              .filter((p): p is Project => Boolean(p));

            return (
              <li key={item.id} className="relative">
                <span
                  className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                    item.current
                      ? "border-[var(--emerald)] bg-[var(--emerald)]"
                      : "border-[var(--line-strong)] bg-[var(--surface)]"
                  }`}
                  aria-hidden="true"
                />
                <article className="surface-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-code text-xs text-[var(--accent)]">{item.index}</span>
                        <h3 className="text-base font-semibold text-[var(--ink)]">{item.role}</h3>
                        <span className="rounded-full border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted)]">
                          {item.companyType}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--muted)]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {item.company} · {item.location}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono-code rounded-lg border border-[var(--line)] bg-[var(--surface-raised)] px-2.5 py-1 text-xs text-[var(--muted)]">
                      {item.period}
                    </span>
                  </div>

                  {/* Product Impact Callout */}
                  <p className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-3.5 py-2 text-xs leading-relaxed text-[var(--ink)]">
                    <strong className="font-semibold text-[var(--accent)]">Product Scope: </strong>
                    {item.productImpact}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[var(--muted)]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Clickable Products Shipped */}
                  {shipped.length > 0 && (
                    <div className="mt-4 border-t border-[var(--line)] pt-3">
                      <p className="font-mono-code mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        <span>Products Owned &amp; Shipped (click for details)</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {shipped.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => onOpenProject(proj)}
                            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors hover:opacity-90 cursor-pointer"
                            style={{
                              borderColor: `color-mix(in srgb, ${proj.accent} 40%, var(--line))`,
                              backgroundColor: `color-mix(in srgb, ${proj.accent} 10%, var(--surface-raised))`,
                              color: "var(--ink)",
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: proj.accent }}
                              aria-hidden="true"
                            />
                            <span>{proj.name}</span>
                            <ArrowRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </li>
            );
          })}

          {/* Origin Milestone */}
          <li className="relative">
            <span
              className="absolute -left-[31px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--surface)]"
              aria-hidden="true"
            />
            <article className="surface-raised rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    Started Android (Kotlin) — Tops Technologies, Rajkot
                  </h3>
                </div>
                <span className="font-mono-code text-xs text-[var(--muted)]">May 2022</span>
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Foundation course before moving straight into shipping live commercial products at 1lint.
              </p>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
