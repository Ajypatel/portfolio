import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "@/components/external-link";
import { Frame } from "@/components/frame";
import { ScreenStage, type StageKind } from "@/components/screen-stage";
import { Shot } from "@/components/shot";
import { getProject, projectIndex, projects, site } from "@/lib/content";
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
  const heroKind: StageKind = project.slug === "kamero-admin" ? "banner" : "wide";
  const primary = project.shots.filter((shot) => shot.group !== "Store" && shot.group !== "Partner app");
  const partner = project.shots.filter((shot) => shot.group === "Partner app");
  const heroShots =
    project.slug === "kamero-admin" && project.cover
      ? [project.cover, primary[0], primary[2]].filter((shot) => Boolean(shot))
      : project.slug === "bookforsport"
        ? [primary[0], partner[0], primary[2]].filter((shot) => Boolean(shot))
        : [primary[0], primary[2], primary[4]].filter((shot) => Boolean(shot));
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
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="case">
        <header className="case-hero" style={{ background: tone.bg, color: tone.fg }}>
          <div className="wrap case-head">
            <p className="section-index">
              <Link href="/#work">Work</Link>
              <span aria-hidden="true"> / </span>
              {String(index + 1).padStart(2, "0")}
              <span className="case-count"> / {String(projects.length).padStart(2, "0")}</span>
            </p>
            <h1 id="content" tabIndex={-1}>
              <em>{project.name}</em>
            </h1>
            <p className="case-summary">{project.summary}</p>
            <p className="case-context">{project.context}</p>
            <ul className="tags" role="list">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {heroShots.length > 1 ? (
            <div className="wrap case-hero-stage">
              <ScreenStage shots={heroShots} kind={heroKind} priority />
            </div>
          ) : null}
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

        {groups.map((group) => (
          <div key={group.label || "screens"} className="wrap case-gallery">
            {group.label ? <h2>{group.label}</h2> : <h2 className="sr-only">Screens</h2>}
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

        <div className="wrap case-body">
          <h2>Scope</h2>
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
