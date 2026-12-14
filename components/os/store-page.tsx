import { ExternalLink } from "@/components/external-link";
import { AppIcon } from "@/components/os/app-icon";
import type { Project } from "@/lib/content";
import { site } from "@/lib/content";
import { isStoreLink, platformList, primaryLink, splitContext, yearOf } from "@/lib/ios";
import { cardStage } from "@/lib/stage";

export function StorePage({ project, onClose }: { project: Project; onClose: () => void }) {
  const primary = primaryLink(project);
  const rest = project.links.filter((link) => link !== primary);
  const meta = splitContext(project.context);
  const platforms = platformList(project.stack);
  const stage = cardStage(project);
  const shots = stage?.shots ?? [];
  const builtWith = project.stack.find((item) => !platforms.includes(item)) ?? project.stack[0];

  const pills = [
    platforms.length ? { k: "Platforms", v: platforms.join(" · ") } : null,
    yearOf(project.context) ? { k: "Since", v: yearOf(project.context) } : null,
    builtWith ? { k: "Built with", v: builtWith } : null,
    meta.place ? { k: "Where", v: meta.place } : null,
  ].filter((pill): pill is { k: string; v: string } => Boolean(pill));

  return (
    <div className="app-scroll">
      <div className="app-bar">
        <button id="app-back" type="button" className="back" onClick={onClose} autoFocus>
          <span className="sr-only">Back</span>
          <Chevron />
        </button>
      </div>
      <header className="store-head">
        <AppIcon id={project.slug} label={project.name} />
        <div>
          <h2>{project.name}</h2>
          <p className="store-sub">{project.summary}</p>
          <p className="store-dev">{site.name}</p>
        </div>
        <div className="store-actions">
          {primary ? (
            <ExternalLink href={primary.href}>
              <span className={isStoreLink(primary.label) ? "get" : "get get-view"}>
                <span>{isStoreLink(primary.label) ? "GET" : "View"}</span>
                <small>{primary.label}</small>
              </span>
            </ExternalLink>
          ) : null}
          {rest.slice(0, 1).map((link) => (
            <ExternalLink key={link.href} href={link.href}>
              <span className="web-btn">{link.label}</span>
            </ExternalLink>
          ))}
        </div>
      </header>
      <ul className="metrics">
        {pills.map((pill) => (
          <li key={pill.k}>
            <small>{pill.k}</small>
            <strong>{pill.v}</strong>
          </li>
        ))}
      </ul>
      <section>
        <h3>What I built</h3>
        <p>{project.summary}</p>
      </section>
      <section>
        <h3>What’s New</h3>
        <p className="store-meta">{project.context}</p>
        <ul className="prose">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>
      {shots.length ? (
        <section id="preview">
          <h3>Preview</h3>
          <div className="carousel">
            {shots.map((shot) => (
              <figure key={shot.src}>
                <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
              </figure>
            ))}
          </div>
        </section>
      ) : null}
      <section>
        <h3>Information</h3>
        <dl className="info">
          <div>
            <dt>Developer</dt>
            <dd>{site.name}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>{meta.company}</dd>
          </div>
          {meta.timeframe ? (
            <div>
              <dt>Timeframe</dt>
              <dd>{meta.timeframe}</dd>
            </div>
          ) : null}
          {platforms.length ? (
            <div>
              <dt>Platforms</dt>
              <dd>{platforms.join(", ")}</dd>
            </div>
          ) : null}
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
        {project.links.length ? (
          <ul className="info-links">
            {project.links.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  );
}

function Chevron() {
  return (
    <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">
      <path d="M9 2 L3 9 L9 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
