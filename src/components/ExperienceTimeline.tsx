import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCE, PROFILE } from "../data/portfolio";

export function ExperienceTimeline() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.45fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            03 — Career Timeline
          </p>
          <h2 id="experience-title" className="font-serif-display mt-1 text-3xl font-medium tracking-tight">
            4+ years building live products end to end
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
            {PROFILE.aboutParagraphs[0]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {PROFILE.aboutParagraphs[1]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {PROFILE.aboutParagraphs[2]}
          </p>
        </div>

        <ol className="relative space-y-5 border-l border-[var(--line)] pl-6">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className="relative">
              <span
                className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                  item.current
                    ? "border-[var(--emerald)] bg-[var(--emerald)]"
                    : "border-[var(--line-strong)] bg-[var(--surface)]"
                }`}
                aria-hidden="true"
              />
              <article className="surface-card rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs text-[var(--accent)]">{item.index}</span>
                      <h3 className="text-base font-semibold text-[var(--ink)]">{item.role}</h3>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-[var(--muted)]">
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

                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}

          {/* Origin Milestone */}
          <li className="relative">
            <span
              className="absolute -left-[31px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--surface)]"
              aria-hidden="true"
            />
            <article className="surface-raised rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    Started Android (Kotlin) — Tops Technologies, Rajkot
                  </h3>
                </div>
                <span className="font-mono-code text-xs text-[var(--muted)]">May 2022</span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--muted)]">
                Foundation course before jumping directly into shipping Flutter, Supabase, and native production apps at 1lint.
              </p>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
