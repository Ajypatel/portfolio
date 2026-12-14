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
        {roles.map((role) => (
          <li key={role.org}>
            <article className="role">
              <p className="role-dates">{role.dates}</p>
              <div>
                <h3>{role.title}</h3>
                <p className="role-org">
                  {role.org} · {role.place}
                </p>
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
