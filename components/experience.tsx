import { roles, site } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="band band-ink" aria-labelledby="experience-title">
      <div className="wrap section-head">
        <p className="section-index">02 — Experience</p>
        <h2 id="experience-title">
          <em>Experience</em>
        </h2>
        <p className="lede">{site.summary}</p>
      </div>
      <ol className="wrap timeline" role="list">
        {roles.map((role, index) => (
          <li key={role.org}>
            <article className="role-card">
              <span className="role-node" aria-hidden="true" />
              <div className="role-top">
                <p className="role-kicker">{String(index + 1).padStart(2, "0")}</p>
                <p className="role-dates">{role.dates}</p>
              </div>
              <h3>{role.title}</h3>
              <p className="role-org">
                {role.org}
                <span aria-hidden="true"> · </span>
                {role.place}
              </p>
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
