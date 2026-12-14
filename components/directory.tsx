import Link from "next/link";
import { HomeButton } from "@/components/os/home-button";
import { certifications, projects, roles, site, skillGroups, spoken, stats } from "@/lib/content";

export function Directory() {
  return (
    <div id="directory" className="directory" tabIndex={-1}>
      <HomeButton />
      <header className="dir-head">
        <p className="kicker">Ajay Piparva</p>
        <h1>{site.title}</h1>
        <p>{site.summary}</p>
        <p>{site.availability}</p>
        <ul className="dir-stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong> {stat.label}
            </li>
          ))}
        </ul>
      </header>

      <section id="work" aria-labelledby="dir-work">
        <h2 id="dir-work">Work</h2>
        <ol className="dir-projects">
          {projects.map((project) => (
            <li key={project.slug}>
              <h3>
                <Link href={`/work/${project.slug}`}>{project.name}</Link>
              </h3>
              <p>{project.summary}</p>
              <p>{project.context}</p>
              <p>{project.stack.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="experience" aria-labelledby="dir-experience">
        <h2 id="dir-experience">Experience</h2>
        <ol className="dir-roles">
          {roles.map((role) => (
            <li key={role.org}>
              <h3>
                {role.title}, {role.org}
              </h3>
              <p>
                {role.place} · {role.dates}
              </p>
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" aria-labelledby="dir-skills">
        <h2 id="dir-skills">Skills</h2>
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <h3>Certifications</h3>
        <ul>
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>Spoken</h3>
        <p>{spoken.join(", ")}</p>
      </section>

      <section id="contact" aria-labelledby="dir-contact">
        <h2 id="dir-contact">Contact</h2>
        <ul className="dir-contact">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.phoneHref}>{site.phone}</a>
          </li>
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          <li>
            <a href={site.resume}>Resume PDF</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
        </ul>
        <p>
          {site.location}. {site.availabilityDetail}
        </p>
      </section>
    </div>
  );
}
