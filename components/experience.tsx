import { roles } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap section-head">
        <p className="section-index">02</p>
        <h2 id="experience-title">Experience</h2>
      </div>
      <div className="wrap">
        <ol className="timeline" role="list">
          {roles.map((role, index) => (
            <li key={role.org}>
              <Reveal delay={index * 0.05}>
                <article className="role">
                  <p className="role-dates">{role.dates}</p>
                  <h3>{role.title}</h3>
                  <p className="role-org">
                    {role.org} · {role.place}
                  </p>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
