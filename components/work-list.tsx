"use client";

import Link from "next/link";
import { useState } from "react";
import { SevenStarBentoStage, ShyamaBentoStage } from "@/components/product-stages";
import { ScreenStage } from "@/components/screen-stage";
import { industries, projects } from "@/lib/content";
import { cardStage } from "@/lib/stage";
import { toneFor } from "@/lib/theme";

const tileClass: Record<string, string> = {
  kamero: "tile-kamero tile-side",
  "kamero-invites": "tile-invites",
  "kamero-admin": "tile-admin tile-side",
  lifesten: "tile-lifesten",
  bookforsport: "tile-book",
  moti: "tile-moti",
  sevenstarfx: "tile-seven",
  colleague: "tile-colleague tile-side",
  shyama: "tile-shyama",
};

function CardStage({ project, priority }: { project: (typeof projects)[number]; priority: boolean }) {
  const stage = cardStage(project);
  if (stage) {
    return <ScreenStage shots={stage.shots} kind={stage.kind} priority={priority} decorative />;
  }
  if (project.slug === "sevenstarfx") {
    return <SevenStarBentoStage />;
  }
  return <ShyamaBentoStage />;
}

export function WorkList() {
  const [activeIndustry, setActiveIndustry] = useState<string>("All");
  const isFiltered = activeIndustry !== "All";
  const visibleProjects = isFiltered
    ? projects.filter((project) => project.industry === activeIndustry)
    : projects;
  const activeMeta = industries.find((item) => item.name === activeIndustry);

  return (
    <section id="work" className="band band-paper" aria-labelledby="work-title">
      <div className="wrap section-head work-head">
        <div>
          <p className="section-index">01 — Work by Industry</p>
          <h2 id="work-title">
            Selected <em>work</em>
          </h2>
        </div>
        <p className="work-domain-note">
          {activeMeta
            ? activeMeta.tagline
            : `${projects.length} production products built across ${industries.length} industries — filter by domain or browse the full grid.`}
        </p>
      </div>

      <div className="wrap industry-bar" role="tablist" aria-label="Filter projects by industry">
        <button
          type="button"
          role="tab"
          aria-selected={activeIndustry === "All"}
          onClick={() => setActiveIndustry("All")}
          className={`industry-pill ${activeIndustry === "All" ? "is-active" : ""}`}
        >
          <span>All Industries</span>
          <span className="industry-count">{projects.length}</span>
        </button>
        {industries.map((ind) => {
          const count = projects.filter((item) => item.industry === ind.name).length;
          const selected = activeIndustry === ind.name;
          return (
            <button
              key={ind.name}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIndustry(ind.name)}
              className={`industry-pill ${selected ? "is-active" : ""}`}
            >
              <span>{ind.name}</span>
              <span className="industry-count">{count}</span>
            </button>
          );
        })}
      </div>

      <ol className={`wrap cards ${isFiltered ? "cards--filtered" : ""}`} role="list">
        {visibleProjects.map((project, index) => {
          const tone = toneFor(project.slug);
          const originalIndex = projects.findIndex((item) => item.slug === project.slug);
          const numeral = String(originalIndex + 1).padStart(2, "0");
          const itemClass = isFiltered ? "tile-filtered" : (tileClass[project.slug] ?? "tile-book");
          return (
            <li key={project.slug} className={itemClass}>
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
                  <CardStage project={project} priority={index === 0} />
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
