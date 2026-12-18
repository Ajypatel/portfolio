import { certifications, disciplines, skillGroups, spoken } from "@/lib/content";
import { Marquee } from "@/components/marquee";

const ticker = [
  ...disciplines,
  ...skillGroups.flatMap((group) => group.items.filter((item) => item.length < 28)),
];

const skillTileClass = [
  "skill-card skill-card--hero",
  "skill-card skill-card--langs",
  "skill-card skill-card--state",
  "skill-card skill-card--backend",
  "skill-card skill-card--arch",
] as const;

export function Skills() {
  return (
    <section id="skills" className="band band-paper" aria-labelledby="skills-title">
      <Marquee items={ticker} />
      <div className="wrap section-head work-head">
        <div>
          <p className="section-index">03 — Technical Capabilities</p>
          <h2 id="skills-title">
            Skills &amp; <em>stack</em>
          </h2>
        </div>
        <p className="work-domain-note">
          Mobile, desktop, native platform layers, and real-time backends shipped across 9 production apps.
        </p>
      </div>

      <div className="wrap skill-bento">
        {skillGroups.map((group, index) => {
          const id = `skill-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          const numeral = String(index + 1).padStart(2, "0");
          return (
            <section key={group.title} className={skillTileClass[index] ?? "skill-card"} aria-labelledby={id}>
              <div className="skill-card-top">
                <h3 id={id}>
                  <span>{numeral}</span> · {group.title}
                </h3>
                <span className="skill-card-badge">
                  {index === 0 ? "Primary Stack" : `${group.items.length} tools`}
                </span>
              </div>
              <p className="skill-card-summary">{group.summary}</p>
              <ul className="skill-chips" role="list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="wrap credentials-row">
        <section className="credential-card" aria-labelledby="skill-certifications">
          <div className="skill-card-top">
            <h3 id="skill-certifications">Certifications</h3>
            <span className="skill-card-badge">{certifications.length} verified</span>
          </div>
          <ul className="cert-list" role="list">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="credential-card credential-card--spoken" aria-labelledby="skill-spoken">
          <div className="skill-card-top">
            <h3 id="skill-spoken">Spoken Languages</h3>
            <span className="skill-card-badge">{spoken.length} languages</span>
          </div>
          <ul className="skill-chips spoken-chips" role="list">
            {spoken.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
