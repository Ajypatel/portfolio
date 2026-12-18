import Link from "next/link";
import { getProject, productPillars, roles, site } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="band band-ink" aria-labelledby="experience-title">
      <div className="wrap section-head">
        <p className="section-index">02 — Product Experience</p>
        <h2 id="experience-title">
          Product-based <em>experience</em>
        </h2>
        <p className="lede">{site.summary}</p>
      </div>

      <div className="wrap pillars-grid" role="list" aria-label="Product engineering strengths">
        {productPillars.map((pillar) => (
          <article key={pillar.title} className="pillar-card" role="listitem">
            <p className="pillar-kicker">{pillar.kicker}</p>
            <h3>{pillar.title}</h3>
            <p>{pillar.detail}</p>
          </article>
        ))}
      </div>

      <ol className="wrap timeline" role="list">
        {roles.map((role, index) => {
          const shipped = role.shippedSlugs
            .map((slug) => getProject(slug))
            .filter((item): item is NonNullable<typeof item> => Boolean(item));
          return (
            <li key={role.org}>
              <article className="role-card">
                <span className="role-node" aria-hidden="true" />
                <div className="role-top">
                  <div className="role-heading-badges">
                    <p className="role-kicker">{String(index + 1).padStart(2, "0")}</p>
                    <span className="role-focus">{role.focus}</span>
                  </div>
                  <p className="role-dates">{role.dates}</p>
                </div>
                <h3>{role.title}</h3>
                <p className="role-org">
                  {role.org}
                  <span aria-hidden="true"> · </span>
                  {role.place}
                </p>
                {shipped.length > 0 ? (
                  <div className="role-products" aria-label={`Products shipped at ${role.org}`}>
                    <span className="role-products-label">Shipped:</span>
                    <ul className="role-product-links" role="list">
                      {shipped.map((project) => (
                        <li key={project.slug}>
                          <Link href={`/work/${project.slug}`}>{project.name} →</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
