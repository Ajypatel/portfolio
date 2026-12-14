import Link from "next/link";
import { projects } from "@/lib/content";
import { Shot } from "@/components/shot";
import { toneFor } from "@/lib/theme";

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
          const preview = project.shots.filter((shot) => shot.group !== "Partner app").slice(0, 3);
          const featured = index === 0;
          return (
            <li key={project.slug} className={featured ? "card-span" : undefined}>
              <article>
                <Link
                  href={`/work/${project.slug}`}
                  className={featured ? "card card-feature" : "card"}
                  data-parallax-card
                  style={{ background: tone.bg, color: tone.fg, ["--accent" as string]: tone.accent }}
                >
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
                  {preview.length > 0 ? (
                    <div className="card-shots" data-parallax aria-hidden="true">
                      {preview.map((shot) => (
                        <Shot
                          key={shot.src}
                          shot={{ ...shot, alt: "" }}
                          sizes={featured ? "(min-width: 900px) 220px, 30vw" : "(min-width: 900px) 140px, 28vw"}
                          className="card-shot"
                        />
                      ))}
                    </div>
                  ) : project.cover ? (
                    <div className="card-shots" data-parallax aria-hidden="true">
                      <Shot
                        shot={{ ...project.cover, alt: "" }}
                        sizes="(min-width: 900px) 460px, 100vw"
                        className="card-shot card-cover"
                      />
                    </div>
                  ) : (
                    <p className="card-watermark" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  )}
                </Link>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
