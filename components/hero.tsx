import Link from "next/link";
import { projects, site, stats, type Shot as ShotData } from "@/lib/content";
import { SevenStarTilePreview } from "@/components/product-stages";
import { Shot } from "@/components/shot";
import { toneFor } from "@/lib/theme";

type HeroTile = {
  slug: string;
  label: string;
  shot?: ShotData;
};

const heroTiles: HeroTile[] = [
  {
    slug: "kamero",
    label: "Kamero",
    shot: {
      src: "/projects/kamero/phones/01.webp",
      width: 197,
      height: 401,
      alt: "Kamero white-label event photo sharing app.",
    },
  },
  {
    slug: "kamero-admin",
    label: "Kamero Studio",
    shot: {
      src: "/projects/kamero-admin/phones/01.webp",
      width: 520,
      height: 1073,
      alt: "Kamero Studio photographer events manager app.",
    },
  },
  {
    slug: "kamero-invites",
    label: "Invites",
    shot: {
      src: "/projects/kamero-invites/raw/03.webp",
      width: 780,
      height: 1691,
      alt: "Kamero Invites Royal Rajwada animated wedding card.",
    },
  },
  {
    slug: "lifesten",
    label: "Lifesten",
    shot: {
      src: "/projects/lifesten/screens/app/01.jpg",
      width: 675,
      height: 1200,
      alt: "Lifesten Health daily wellness and community challenges screen.",
    },
  },
  {
    slug: "bookforsport",
    label: "BookForSport",
    shot: {
      src: "/projects/bookforsport/phones/a04.webp",
      width: 232,
      height: 404,
      alt: "BookForSport sports venue booking details screen.",
    },
  },
  {
    slug: "moti",
    label: "Moti",
    shot: {
      src: "/projects/moti/phones/02.webp",
      width: 176,
      height: 385,
      alt: "Moti multi-service rides, food, grocery and parcel app.",
    },
  },
  {
    slug: "colleague",
    label: "Colleague",
    shot: {
      src: "/projects/colleague/gallery/02.jpg",
      width: 738,
      height: 1600,
      alt: "Colleague ride-hailing vehicle selection and live pickup map.",
    },
  },
  {
    slug: "sevenstarfx",
    label: "SevenStarFx",
  },
];

export function Hero() {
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
            <a className="btn btn-lime" href={`mailto:${site.email}`}>
              Email Ajay
            </a>
            <a className="btn btn-ghost" href={site.resume} download>
              Resume
            </a>
          </div>
        </div>
        <div className="collage">
          <div className="collage-bar">
            <span className="collage-kicker">
              <span className="status-dot" aria-hidden="true" />
              8 shipped products · 6 industries
            </span>
            <Link href="/#work" className="collage-more">
              All {projects.length} projects ↓
            </Link>
          </div>
          <div className="hero-mosaic">
            {heroTiles.map((tile, index) => {
              const project = projects.find((item) => item.slug === tile.slug);
              const tone = toneFor(tile.slug);
              return (
                <Link
                  key={tile.slug}
                  href={`/work/${tile.slug}`}
                  className={`hero-tile hero-tile-${index + 1}`}
                  aria-label={`${project?.name ?? tile.label}${project?.summary ? ` — ${project.summary}` : ""}`}
                  style={{
                    ["--tile-bg" as string]: tone.bg,
                    ["--tile-soft" as string]: tone.soft,
                    ["--tile-accent" as string]: tone.accent,
                  }}
                >
                  <span className="hero-tile-screen">
                    {tile.shot ? (
                      <Shot
                        shot={tile.shot}
                        sizes="(min-width: 1024px) 130px, 120px"
                        priority={index < 2}
                        eager
                        className="hero-tile-shot"
                      />
                    ) : (
                      <SevenStarTilePreview />
                    )}
                  </span>
                  <span className="hero-tile-label">
                    <span className="hero-tile-dot" aria-hidden="true" />
                    <span>{tile.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>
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
