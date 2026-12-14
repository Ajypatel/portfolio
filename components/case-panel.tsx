import { ExternalLink } from "@/components/external-link";
import { Glyph } from "@/components/os/glyph";
import { ScreenStage } from "@/components/screen-stage";
import type { Project } from "@/lib/content";
import { cardStage } from "@/lib/stage";
import { toneFor } from "@/lib/theme";

export function CasePanel({ project, titleId = "sheet-title" }: { project: Project; titleId?: string }) {
  const stage = cardStage(project);
  const tone = toneFor(project.slug);

  return (
    <article className="case-panel">
      <header className="case-top">
        <Glyph slug={project.slug} name={project.name} />
        <div>
          <p className="kicker">{project.context}</p>
          <h1 id={titleId}>{project.name}</h1>
          <p className="summary">{project.summary}</p>
        </div>
      </header>
      <ul className="chips">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {stage ? (
        <ScreenStage shots={stage.shots} kind={stage.kind} />
      ) : (
        <div className="type-hero" style={{ background: tone.bg, color: tone.fg }}>
          <span>{project.name.slice(0, 1)}</span>
        </div>
      )}
      <ul className="bullets">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {project.links.length > 0 ? (
        <ul className="store-links">
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
