import { projects, roles, site, skillGroups } from "@/lib/content";
import Link from "next/link";

export function Directory() {
  return (
    <div id="directory" className="directory" tabIndex={-1}>
      <p className="store-dev">{site.location}</p>
      <h1>{site.name}</h1>
      <p>{site.summary}</p>
      <p>{site.availability}</p>
      <h2>Work</h2>
      <ul className="dir-block">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`}>{project.name}</Link>
            <div>{project.summary}</div>
          </li>
        ))}
      </ul>
      <h2>Experience</h2>
      <ul className="dir-block">
        {roles.map((role) => (
          <li key={role.org}>
            <strong>
              {role.title}, {role.org}
            </strong>
            <div>
              {role.place} · {role.dates}
            </div>
          </li>
        ))}
      </ul>
      <h2>Skills</h2>
      <ul className="dir-block">
        {skillGroups.map((group) => (
          <li key={group.title}>
            <strong>{group.title}</strong>
            <div>{group.items.join(", ")}</div>
          </li>
        ))}
      </ul>
      <h2>Contact</h2>
      <ul className="dir-block">
        <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><a href={site.phoneHref}>{site.phone}</a></li>
        <li><a href={site.linkedin}>LinkedIn</a></li>
        <li><a href={site.github}>GitHub</a></li>
        <li><a href={site.resume}>Resume PDF</a></li>
      </ul>
    </div>
  );
}
