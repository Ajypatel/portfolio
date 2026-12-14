import Link from "next/link";
import { projects, site, stats } from "@/lib/content";
import { Shot } from "@/components/shot";

const collageSlugs = ["lifesten", "kamero", "bookforsport"] as const;

export function Hero() {
  const collage = collageSlugs.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    const shot = project?.shots.find((item) => item.group !== "Partner app") ?? project?.shots[0];
    return project && shot ? { project, shot } : null;
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="hero" aria-labelledby="content">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </p>
          <h1 id="content" tabIndex={-1}>
            <span className="h-line">Flutter &amp;</span>
            <span className="h-line h-serif">cross-platform</span>
            <span className="h-line h-stroke">developer</span>
          </h1>
          <p className="end-mark">built end to end.</p>
          <p className="pitch">{site.pitch}</p>
          <div className="hero-actions">
            <a className="btn btn-lime" data-magnetic href={`mailto:${site.email}`}>
              Email Ajay
            </a>
            <a className="btn btn-ghost" data-magnetic href={site.resume} download>
              Resume
            </a>
          </div>
        </div>
        <div className="collage">
          {collage.map(({ project, shot }, index) => (
            <Link key={project.slug} href={`/work/${project.slug}`} className={`float float-${index + 1}`}>
              <Shot
                shot={{ ...shot, alt: `${project.name}. ${shot.alt}` }}
                sizes="(min-width: 980px) 280px, 42vw"
                priority={index === 1}
                eager={index === 0}
                className="float-shot"
              />
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap">
        <dl className="bento">
          {stats.map((stat, index) => (
            <div key={stat.label} className={index === 2 ? "bento-cell bento-wide" : "bento-cell"}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
