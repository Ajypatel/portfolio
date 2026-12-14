import { certifications, disciplines, skillGroups, spoken } from "@/lib/content";
import { Marquee } from "@/components/marquee";

const ticker = [
  ...disciplines,
  ...skillGroups.flatMap((group) => group.items.filter((item) => item.length < 28)),
];

export function Skills() {
  return (
    <section id="skills" className="band band-paper" aria-labelledby="skills-title">
      <Marquee items={ticker} />
      <div className="wrap section-head">
        <p className="section-index">03 — Skills</p>
        <h2 id="skills-title">
          <em>Skills</em>
        </h2>
      </div>
      <div className="wrap skill-grid">
        {skillGroups.map((group) => {
          const id = `skill-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <section key={group.title} aria-labelledby={id}>
              <h3 id={id}>{group.title}</h3>
              <ul className="skill-names" role="list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          );
        })}
        <section aria-labelledby="skill-certifications">
          <h3 id="skill-certifications">Certifications</h3>
          <ul className="skill-names" role="list">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
      <div className="wrap spoken">
        <h3>Spoken</h3>
        <p>{spoken.join(" · ")}</p>
      </div>
    </section>
  );
}
