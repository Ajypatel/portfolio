"use client";

import { AppIcon } from "@/components/os/app-icon";
import { certifications, projects, roles, site, skillGroups, spoken } from "@/lib/content";

function Bar({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="app-bar">
      <button id="app-back" type="button" className="back" onClick={onClose} autoFocus>
        <span className="sr-only">Back</span>
        <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">
          <path d="M9 2 L3 9 L9 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <p className="bar-title">{title}</p>
    </div>
  );
}

export function ExperienceApp({ onClose }: { onClose: () => void }) {
  return (
    <div className="app-scroll">
      <Bar title="Experience" onClose={onClose} />
      <h2 className="large-title">Experience</h2>
      <ol className="timeline">
        {roles.map((role) => (
          <li key={role.org}>
            <p className="when">{role.dates}</p>
            <article>
              <h3>
                {role.title}
              </h3>
              <p>
                {role.org} · {role.place}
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
      <p className="pad-link">
        <a href={site.resume}>Resume PDF</a>
      </p>
    </div>
  );
}

export function SkillsApp({ onClose }: { onClose: () => void }) {
  return (
    <div className="app-scroll">
      <Bar title="Skills" onClose={onClose} />
      <h2 className="large-title">Skills</h2>
      {skillGroups.map((group) => (
        <section key={group.title} className="inset">
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <section className="inset">
        <h3>Certifications</h3>
        <ul>
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="inset">
        <h3>Spoken</h3>
        <p>{spoken.join(", ")}</p>
      </section>
    </div>
  );
}

export function ContactApp({ onClose }: { onClose: () => void }) {
  return (
    <div className="app-scroll contact-app">
      <Bar title="Contact" onClose={onClose} />
      <div className="contact-card">
        <p className="avatar" aria-hidden="true">AP</p>
        <h2>{site.name}</h2>
        <p>{site.title}</p>
        <p className="store-sub">{site.availability}</p>
      </div>
      <div className="contact-actions">
        <a href={`mailto:${site.email}`}>Mail</a>
        <a href={site.phoneHref}>Call</a>
        <a href={site.linkedin}>LinkedIn</a>
        <a href={site.github}>GitHub</a>
        <a href={site.resume}>Resume</a>
      </div>
      <dl className="info">
        <div>
          <dt>Email</dt>
          <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd><a href={site.phoneHref}>{site.phone}</a></dd>
        </div>
        <div>
          <dt>LinkedIn</dt>
          <dd><a href={site.linkedin}>ajay-piparva</a></dd>
        </div>
        <div>
          <dt>GitHub</dt>
          <dd><a href={site.github}>Ajypatel</a></dd>
        </div>
        <div>
          <dt>Place</dt>
          <dd>{site.location}</dd>
        </div>
      </dl>
    </div>
  );
}

export function AboutApp({ onClose, onOpen }: { onClose: () => void; onOpen: (id: string, el: HTMLElement) => void }) {
  return (
    <div className="app-scroll about-app">
      <Bar title="Notes" onClose={onClose} />
      <p className="note-date">{site.placeLabel}</p>
      <h2>Hi, I’m Ajay</h2>
      <p>{site.pitch}</p>
      <p>{site.summary}</p>
      <p>{site.availabilityDetail}</p>
      <p>{site.location}</p>
      <h3>Selected work</h3>
      <ul className="note-links">
        {projects.map((project) => (
          <li key={project.slug}>
            <button type="button" onClick={(event) => onOpen(project.slug, event.currentTarget)}>
              {project.name}
            </button>
            <span> — {project.summary}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ListApp({ onClose, onOpen }: { onClose: () => void; onOpen: (id: string, el: HTMLElement) => void }) {
  return (
    <div className="app-scroll">
      <Bar title="List" onClose={onClose} />
      <h2 className="large-title">All work</h2>
      <ul className="inset list-rows">
        {projects.map((project) => (
          <li key={project.slug}>
            <button type="button" onClick={(event) => onOpen(project.slug, event.currentTarget)}>
              <AppIcon id={project.slug} label={project.name} />
              <span>
                <strong>{project.name}</strong>
                <em>{project.summary}</em>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="inset list-rows">
        {[
          ["experience", "Experience"],
          ["skills", "Skills"],
          ["contact", "Contact"],
          ["about", "About"],
        ].map(([id, label]) => (
          <li key={id}>
            <button type="button" onClick={(event) => onOpen(id, event.currentTarget)}>
              <AppIcon id={id} label={label} />
              <span>
                <strong>{label}</strong>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
