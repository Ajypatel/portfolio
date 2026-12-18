import Link from "next/link";
import { projects } from "@/lib/content";
import { cardStage } from "@/lib/stage";
import { ScreenStage } from "@/components/screen-stage";
import { toneFor } from "@/lib/theme";

const tileClass: Record<string, string> = {
  kamero: "tile-kamero tile-side",
  "kamero-invites": "tile-invites",
  "kamero-admin": "tile-admin tile-side",
  lifesten: "tile-lifesten",
  bookforsport: "tile-book",
  moti: "tile-moti",
  sevenstarfx: "tile-seven tile-text",
  colleague: "tile-colleague tile-text",
  shyama: "tile-shyama tile-text",
};

function TextTileMotif({ slug }: { slug: string }) {
  if (slug === "sevenstarfx") {
    return (
      <svg className="type-motif" viewBox="0 0 180 48" aria-hidden="true">
        <path
          d="M6 38 L32 30 L56 34 L84 18 L112 22 L140 10 L174 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="174" cy="6" r="3.5" fill="currentColor" />
      </svg>
    );
  }
  if (slug === "colleague") {
    return (
      <svg className="type-motif" viewBox="0 0 180 48" aria-hidden="true">
        <path
          d="M14 36 C56 36, 68 12, 102 20 C128 26, 144 10, 168 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        <circle cx="14" cy="36" r="4" fill="currentColor" />
        <circle cx="102" cy="20" r="3" fill="currentColor" />
        <circle cx="168" cy="12" r="4" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="type-motif" viewBox="0 0 180 48" aria-hidden="true">
      <rect x="14" y="10" width="42" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="68" y="6" width="44" height="36" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="124" y="10" width="42" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function WorkList() {
  return (
    <section id="work" className="band band-paper" aria-labelledby="work-title">
      <div className="wrap section-head">
        <p className="section-index">01 — Work</p>
        <h2 id="work-title">
          Selected <em>work</em>
        </h2>
      </div>
      <ol className="wrap cards" role="list">
        {projects.map((project, index) => {
          const tone = toneFor(project.slug);
          const stage = cardStage(project);
          const numeral = String(index + 1).padStart(2, "0");
          return (
            <li key={project.slug} className={tileClass[project.slug] ?? "tile-book"}>
              <article>
                <Link
                  href={`/work/${project.slug}`}
                  className="card"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${tone.soft} 0%, ${tone.bg} 72%)`,
                    color: tone.fg,
                    ["--accent" as string]: tone.accent,
                    ["--card-bg" as string]: tone.bg,
                    ["--card-soft" as string]: tone.soft,
                  }}
                >
                  {stage ? (
                    <ScreenStage shots={stage.shots} kind={stage.kind} priority={index === 0} decorative />
                  ) : (
                    <div className="stage stage-type" aria-hidden="true">
                      <span className="type-num">{numeral}</span>
                      <TextTileMotif slug={project.slug} />
                    </div>
                  )}
                  <div className="card-copy">
                    <div className="card-meta">
                      <p className="card-num">
                        {numeral} · {project.industry}
                      </p>
                      {project.metric ? <span className="card-metric">{project.metric}</span> : null}
                    </div>
                    <h3>{project.name}</h3>
                    <p className="card-summary">{project.summary}</p>
                    <ul className="tags" role="list">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
