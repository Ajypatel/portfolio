import Link from "next/link";
import { projects, type Project, type Shot } from "@/lib/content";
import { ScreenStage, type StageKind } from "@/components/screen-stage";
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

const stageKind: Record<string, StageKind> = {
  kamero: "wide",
  "kamero-admin": "banner",
  "kamero-invites": "stack",
  lifesten: "stack",
  bookforsport: "stack",
  moti: "stack",
};

function pick(shots: Shot[], indexes: number[]) {
  return indexes.map((index) => shots[index]).filter((shot): shot is Shot => Boolean(shot));
}

function stageShots(project: Project): Shot[] {
  if (project.slug === "kamero-admin" && project.cover) {
    return [project.cover, ...pick(project.shots, [0, 2])];
  }
  if (project.slug === "kamero-invites") {
    const app = project.shots.filter((shot) => shot.group === "App");
    return pick(app, [0, 2, 5]);
  }
  if (project.slug === "bookforsport") {
    const app = project.shots.filter((shot) => shot.group === "App");
    const partner = project.shots.filter((shot) => shot.group === "Partner app");
    return [app[0], partner[0], app[2]].filter((shot): shot is Shot => Boolean(shot));
  }
  return pick(project.shots, [0, 2, 4]);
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
          const kind = stageKind[project.slug];
          const shots = kind ? stageShots(project) : [];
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
                  {shots.length > 0 ? (
                    <ScreenStage shots={shots} kind={kind} priority={index === 0} decorative />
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
