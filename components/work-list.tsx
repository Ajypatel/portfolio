import Link from "next/link";
import { projects } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { Shot } from "@/components/shot";

export function WorkList() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap section-head">
        <p className="section-index">01</p>
        <h2 id="work-title">Selected work</h2>
      </div>
      <div className="wrap">
        <ol className="project-list" role="list">
          {projects.map((project, index) => {
            const preview = project.shots.filter((shot) => shot.group !== "Partner app").slice(0, 3);
            return (
              <li key={project.slug}>
                <Reveal delay={Math.min(index, 4) * 0.04}>
                  <article>
                    <Link href={`/work/${project.slug}`} className="project-link">
                      <div className="project-copy">
                        <p className="project-num">{String(index + 1).padStart(2, "0")}</p>
                        <h3>{project.name}</h3>
                        <p className="project-summary">{project.summary}</p>
                        <p className="project-stack">{project.stack.join(" · ")}</p>
                      </div>
                      {preview.length > 0 ? (
                        <div className="shots" aria-hidden="true">
                          {preview.map((shot) => (
                            <Shot
                              key={shot.src}
                              shot={{ ...shot, alt: "" }}
                              sizes="(min-width: 900px) 172px, 28vw"
                              className="shot"
                            />
                          ))}
                        </div>
                      ) : project.cover ? (
                        <div className="shots shots-cover" aria-hidden="true">
                          <Shot
                            shot={{ ...project.cover, alt: "" }}
                            sizes="(min-width: 900px) 520px, 100vw"
                            className="shot shot-wide"
                          />
                        </div>
                      ) : (
                        <p className="project-note">{project.note}</p>
                      )}
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
