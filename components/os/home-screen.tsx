"use client";

import { useRef } from "react";
import { AppIcon } from "@/components/os/app-icon";
import { StatusBar } from "@/components/os/chrome";
import { projects, roles, site, stats } from "@/lib/content";

const dock = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
  { id: "about", label: "About" },
  { id: "list", label: "List" },
];

export function HomeScreen({
  page,
  setPage,
  onOpen,
}: {
  page: number;
  setPage: (page: number) => void;
  onOpen: (id: string, el: HTMLElement) => void;
}) {
  const touch = useRef({ x: 0, y: 0 });
  return (
    <div
      className="home"
      onTouchStart={(event) => {
        touch.current = { x: event.touches[0]?.clientX ?? 0, y: event.touches[0]?.clientY ?? 0 };
      }}
      onTouchEnd={(event) => {
        const x = (event.changedTouches[0]?.clientX ?? 0) - touch.current.x;
        const y = (event.changedTouches[0]?.clientY ?? 0) - touch.current.y;
        if (Math.abs(x) < 48 || Math.abs(x) < Math.abs(y)) return;
        setPage(x < 0 ? Math.min(1, page + 1) : Math.max(0, page - 1));
      }}
    >
      <StatusBar variant="home" />
      <div className="pager" style={{ transform: `translateX(${-page * 100}%)` }}>
        <section className="home-page" aria-label="Home">
          <div className="widgets">
            <button type="button" className="widget w-open" onClick={(event) => onOpen("contact", event.currentTarget)}>
              <p className="w-kicker">Open to work</p>
              <p className="w-title">Remote, from Jan 2027</p>
              <p className="w-sub">{site.location}</p>
            </button>
            <button type="button" className="widget w-notes" onClick={(event) => onOpen("about", event.currentTarget)}>
              <p className="w-kicker">
                <i className="notes-dot" aria-hidden="true" /> Notes
              </p>
              <p className="w-title">Hi, I’m Ajay</p>
              <p className="w-body">{site.pitch}</p>
              <p className="w-foot">Today</p>
            </button>
            <button type="button" className="widget w-stats" onClick={(event) => onOpen("about", event.currentTarget)}>
              <p className="w-kicker">Portfolio</p>
              <ul className="stat-grid">
                {stats.map((stat) => (
                  <li key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </button>
          </div>
          <div className="icon-grid">
            {projects.map((project, index) => (
              <button
                key={project.slug}
                id={index === 0 ? "first-app" : undefined}
                type="button"
                className="icon-btn"
                onClick={(event) => onOpen(project.slug, event.currentTarget)}
              >
                <AppIcon id={project.slug} label={project.name} />
                <span>{project.name}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="home-page page-two" aria-label="Experience widgets">
          <button type="button" className="widget w-timeline" onClick={(event) => onOpen("experience", event.currentTarget)}>
            <p className="w-kicker">Experience</p>
            <ol>
              {roles.map((role) => (
                <li key={role.org}>
                  <strong>{role.org}</strong>
                  <span>{role.dates}</span>
                  <em>{role.title}</em>
                </li>
              ))}
            </ol>
          </button>
          <button type="button" className="widget w-notes" onClick={(event) => onOpen("skills", event.currentTarget)}>
            <p className="w-kicker">Skills</p>
            <p className="w-body">Flutter, Dart, Kotlin, Swift, Rust, Jetpack Compose, Supabase, Firebase.</p>
          </button>
        </section>
      </div>
      <div className="dots" role="tablist" aria-label="Home pages">
        {[0, 1].map((index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={page === index}
            aria-label={`Page ${index + 1}`}
            className={page === index ? "dot is-on" : "dot"}
            onClick={() => setPage(index)}
          />
        ))}
      </div>
      <div className="dock">
        {dock.map((item) => (
          <button key={item.id} type="button" className="icon-btn dock-btn" onClick={(event) => onOpen(item.id, event.currentTarget)}>
            <AppIcon id={item.id} label={item.label} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
