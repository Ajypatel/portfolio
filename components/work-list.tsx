import Link from "next/link";
import { projects } from "@/lib/content";
import { Shot } from "@/components/shot";
import { toneFor } from "@/lib/theme";

const tileClass: Record<string, string> = {
  kamero: "tile-kamero",
  "kamero-invites": "tile-invites",
  "kamero-admin": "tile-admin",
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
          const shot = project.shots.find((item) => item.group !== "Partner app") ?? project.shots[0];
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
                  {shot ? (
                    <div className="card-media" aria-hidden="true">
                      <Shot
                        shot={{ ...shot, alt: "" }}
                        sizes="(min-width: 1024px) 42vw, (min-width: 768px) 46vw, 92vw"
                        className="card-shot"
                      />
                    </div>
                  ) : (
                    <p className="card-watermark" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  )}
                  <div className="card-copy">
                    <p className="card-num">{String(index + 1).padStart(2, "0")}</p>
                    <h3>{project.name}</h3>
                    <p className="card-summary">{project.summary}</p>
                    <ul className="tags" role="list">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {project.note ? <p className="card-note">{project.note}</p> : null}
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
