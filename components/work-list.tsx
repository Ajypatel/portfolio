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
                    background: tone.bg,
                    color: tone.fg,
                    ["--accent" as string]: tone.accent,
                    ["--card-bg" as string]: tone.bg,
                  }}
                >
                  {stage ? (
                    <ScreenStage shots={stage.shots} kind={stage.kind} priority={index === 0} decorative />
                  ) : (
                    <div className="stage stage-type" aria-hidden="true">
                      <span className="type-num">{numeral}</span>
                    </div>
                  )}
                  <div className="card-copy">
                    <p className="card-num">{numeral}</p>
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
