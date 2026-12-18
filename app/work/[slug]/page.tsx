import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "@/components/external-link";
import { Frame } from "@/components/frame";
import { SevenStarBentoStage, ShyamaBentoStage } from "@/components/product-stages";
import { SevenStarCopyTradingShowcase } from "@/components/sevenstar-ui";
import { Shot } from "@/components/shot";
import { getProject, projectIndex, projects, site } from "@/lib/content";
import { caseShowcaseShots } from "@/lib/stage";
import { toneFor } from "@/lib/theme";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = `${project.summary} ${project.stack.join(", ")}.`;
  const image = project.shots[0]?.src ?? project.cover?.src ?? "/og.png";
  return {
    title: project.name,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${site.name}`,
      description,
      url: `/work/${project.slug}`,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projectIndex(slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const tone = toneFor(project.slug);
  const nextTone = toneFor(next.slug);
  const showcaseShots = caseShowcaseShots(project);
  const groups: { label: string; shots: typeof project.shots }[] = [];
  for (const shot of project.shots) {
    const label = shot.group ?? "";
    const existing = groups.find((group) => group.label === label);
    if (existing) existing.shots.push(shot);
    else groups.push({ label, shots: [shot] });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.overview,
    url: `${site.url}/work/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article
        className={`case case-${project.slug}`}
        style={{
          ["--accent" as string]: tone.accent,
          ["--case-bg" as string]: tone.bg,
        }}
      >
        <header
          className="case-hero"
          style={{
            background: `radial-gradient(ellipse at 75% 10%, ${tone.soft} 0%, ${tone.bg} 70%)`,
            color: tone.fg,
          }}
        >
          <div className="wrap case-hero-grid">
            <div className="case-head">
              <div className="case-crumbs">
                <p className="section-index">
                  <Link href="/#work">Work</Link>
                  <span aria-hidden="true"> / </span>
                  {String(index + 1).padStart(2, "0")}
                  <span className="case-count"> / {String(projects.length).padStart(2, "0")}</span>
                </p>
                <div className="case-badges">
                  <span className="case-badge-industry">{project.industry}</span>
                  {project.metric ? <span className="case-badge-metric">{project.metric}</span> : null}
                </div>
              </div>

              <h1 id="content" tabIndex={-1}>
                <em>{project.name}</em>
              </h1>
              <p className="case-summary">{project.summary}</p>
              <p className="case-context">
                {project.context}
                <span aria-hidden="true"> · </span>
                {project.surfaces.join(" / ")}
              </p>
              <ul className="tags" role="list">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {project.links.length > 0 ? (
                <div className="case-hero-links">
                  {project.links.map((link) => (
                    <ExternalLink key={link.href} href={link.href} className="case-link-pill">
                      {link.label} ↗
                    </ExternalLink>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="case-hero-showcase">
              {showcaseShots.length > 0 ? (
                <ul
                  className={`case-showcase-grid ${showcaseShots.length === 5 ? "case-showcase-grid--5" : ""}`}
                  role="list"
                  aria-label={`${project.name} product screen highlights`}
                >
                  {showcaseShots.map((shot, shotIndex) => (
                    <li key={shot.src} className="case-showcase-item">
                      <div className="case-showcase-frame">
                        <Shot
                          shot={shot}
                          sizes="(min-width: 1024px) 180px, 140px"
                          priority={shotIndex < 2}
                          eager
                          className="case-showcase-shot"
                        />
                      </div>
                      <span className="case-showcase-cap">
                        {shot.group ? `${shot.group} · ` : ""}
                        {String(shotIndex + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : project.slug === "sevenstarfx" ? (
                <SevenStarBentoStage detailed />
              ) : (
                <ShyamaBentoStage detailed />
              )}
            </div>
          </div>
        </header>

        {project.cover ? (
          <figure className="wrap case-cover">
            <Shot
              shot={project.cover}
              sizes="(min-width: 900px) 960px, 100vw"
              priority
              className="shot shot-wide"
            />
            {project.coverCaption ? <figcaption>{project.coverCaption}</figcaption> : null}
          </figure>
        ) : null}

        <section className="wrap case-overview" aria-labelledby="overview-title">
          <h2 id="overview-title">Product overview</h2>
          <p className="case-overview-text">{project.overview}</p>
        </section>

        {project.features.length > 0 ? (
          <section className="wrap case-features" aria-labelledby="features-title">
            <h2 id="features-title">Product capabilities</h2>
            <div className="feature-grid">
              {project.features.map((feat) => (
                <article key={feat.title} className="feature-card">
                  <h3>{feat.title}</h3>
                  <p>{feat.detail}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {project.slug === "sevenstarfx" ? <SevenStarCopyTradingShowcase /> : null}

        {groups.map((group, groupIndex) => (
          <div key={group.label || "screens"} className="wrap case-gallery">
            {group.label ? <h2>{group.label}</h2> : <h2 className="sr-only">Screens</h2>}
            {groupIndex === 0 && project.galleryNote ? (
              <p className="case-gallery-note">{project.galleryNote}</p>
            ) : null}
            <ul className="gallery" role="list">
              {group.shots.map((shot, shotIndex) => (
                <li key={shot.src}>
                  <Shot
                    shot={shot}
                    sizes="(min-width: 900px) 240px, 46vw"
                    priority={shotIndex === 0 && !project.cover}
                    eager={shotIndex < 2}
                    className="shot"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}

        <section className="wrap case-arch" aria-labelledby="arch-title">
          <h2 id="arch-title">Engineering architecture</h2>
          <div className="arch-grid">
            <article className="arch-card">
              <p className="arch-label">Challenge</p>
              <p>{project.architecture.challenge}</p>
            </article>
            <article className="arch-card">
              <p className="arch-label">Solution</p>
              <p>{project.architecture.solution}</p>
            </article>
            <article className="arch-card arch-card-outcome">
              <p className="arch-label">Outcome</p>
              <p>{project.architecture.outcome}</p>
            </article>
          </div>
        </section>

        <div className="wrap case-body">
          <h2>Scope &amp; ownership</h2>
          <ul className="scope">
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {project.links.length > 0 ? (
            <>
              <h2>Links</h2>
              <ul className="contact-links" role="list">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <ExternalLink href={link.href}>{link.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        <nav className="wrap case-pager" aria-label="Projects">
          <Link href={`/work/${previous.slug}`} className="pager-link">
            <span className="nav-num">Previous</span>
            {previous.name}
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="pager-link pager-next"
            style={{ background: nextTone.bg, color: nextTone.fg }}
          >
            <span className="nav-num">Next project</span>
            {next.name}
          </Link>
        </nav>
      </article>
    </Frame>
  );
}
