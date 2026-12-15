import { Award, CheckCircle2 } from "lucide-react";
import { EDUCATION, PROJECTS, SKILL_GROUPS } from "../data/portfolio";

interface SkillsAndCredentialsProps {
  activeSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function SkillsAndCredentials({ activeSkill, onSelectSkill }: SkillsAndCredentialsProps) {
  const handleToggleSkill = (skill: string) => {
    const next = activeSkill === skill ? null : skill;
    onSelectSkill(next);
    if (next) {
      document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            04 — Stack &amp; Credentials
          </p>
          <h2 id="skills-title" className="font-serif-display mt-1 text-3xl font-medium tracking-tight">
            Technical Matrix
          </h2>
        </div>
        <p className="text-xs text-[var(--muted)]">
          Click any skill tag to filter matching projects above.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`skill-group-${group.id}`}
            className="surface-card rounded-2xl p-5"
          >
            <h3
              id={`skill-group-${group.id}`}
              className="font-mono-code text-xs uppercase tracking-wider text-[var(--muted)]"
            >
              {group.title}
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const matchCount = PROJECTS.filter((p) => p.tags.includes(item)).length;
                const isClickable = matchCount > 0;
                const selected = activeSkill === item;

                if (!isClickable) {
                  return (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  );
                }

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleToggleSkill(item)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--line)] bg-[var(--surface-raised)] text-[var(--ink)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span>{item}</span>
                    <span
                      className={`font-mono-code text-[10px] ${
                        selected ? "opacity-90" : "text-[var(--muted)]"
                      }`}
                    >
                      {matchCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Education & Certifications */}
      <div className="mt-10">
        <p className="font-mono-code mb-3 text-xs uppercase tracking-widest text-[var(--muted)]">
          05 — Education &amp; Certifications
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {EDUCATION.map((edu) => (
            <article key={edu.title} className="surface-raised rounded-2xl p-4">
              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink)] leading-snug">
                    {edu.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">{edu.issuer}</p>
                  <p className="mt-2 inline-flex items-center gap-1 font-mono-code text-[11px] text-[var(--emerald)]">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    <span>{edu.date}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
