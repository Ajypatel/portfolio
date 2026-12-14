"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CasePanel } from "@/components/case-panel";
import { Clock } from "@/components/os/clock";
import { Glyph } from "@/components/os/glyph";
import { certifications, projects, roles, site, skillGroups, spoken, stats } from "@/lib/content";

type Panel =
  | { kind: "project"; slug: string }
  | { kind: "experience" }
  | { kind: "skills" }
  | { kind: "contact" };

type Mode = "lock" | "home" | "list";

function moveFocus(current: HTMLElement, key: string) {
  const all = [...document.querySelectorAll<HTMLButtonElement>(".apps button, .dock button")];
  const rect = current.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let best: HTMLButtonElement | null = null;
  let bestDist = Infinity;
  for (const button of all) {
    if (button === current) continue;
    const next = button.getBoundingClientRect();
    const dx = next.left + next.width / 2 - cx;
    const dy = next.top + next.height / 2 - cy;
    const horizontal = Math.abs(dy) < rect.height * 0.7;
    const vertical = Math.abs(dx) < rect.width * 1.4;
    const ok =
      (key === "ArrowRight" && dx > 8 && horizontal) ||
      (key === "ArrowLeft" && dx < -8 && horizontal) ||
      (key === "ArrowDown" && dy > 8 && vertical) ||
      (key === "ArrowUp" && dy < -8 && vertical);
    if (!ok) continue;
    const dist = dx * dx + dy * dy;
    if (dist < bestDist) {
      bestDist = dist;
      best = button;
    }
  }
  if (best) {
    best.focus();
    return true;
  }
  return false;
}

export function Device() {
  const [mode, setMode] = useState<Mode>("lock");
  const [panel, setPanel] = useState<Panel | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const focusGrid = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute("closedby", "any");
    if ("closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const outside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    };
    const down = (event: PointerEvent) => {
      pressedOutside = outside(event);
    };
    const up = (event: PointerEvent) => {
      if (pressedOutside && outside(event)) dialog.close();
    };
    dialog.addEventListener("pointerdown", down);
    dialog.addEventListener("pointerup", up);
    return () => {
      dialog.removeEventListener("pointerdown", down);
      dialog.removeEventListener("pointerup", up);
    };
  }, []);

  useEffect(() => {
    if (mode !== "lock") return;
    let startY = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 8) {
        focusGrid.current = true;
        setMode("home");
      }
    };
    const onTouchStart = (event: TouchEvent) => {
      startY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const endY = event.changedTouches[0]?.clientY ?? startY;
      if (startY - endY > 28) {
        focusGrid.current = true;
        setMode("home");
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [mode]);

  useEffect(() => {
    document.documentElement.classList.toggle("list-mode", mode === "list");
    if (mode === "list") document.getElementById("directory")?.focus();
  }, [mode]);

  useEffect(() => {
    const back = () => {
      focusGrid.current = true;
      setMode("home");
    };
    window.addEventListener("ap-home", back);
    return () => window.removeEventListener("ap-home", back);
  }, []);

  useEffect(() => {
    if (location.hash === "#directory" || location.hash === "#work") setMode("list");
  }, []);

  useEffect(() => {
    if (mode !== "home") return;
    if (panel) {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
      return;
    }
    if (focusGrid.current) {
      document.getElementById("first-app")?.focus();
      focusGrid.current = false;
    }
  }, [mode, panel]);

  function unlock(next?: Panel) {
    if (next) setPanel(next);
    else focusGrid.current = true;
    setMode("home");
  }

  function openPanel(next: Panel) {
    setPanel(next);
    if (mode !== "home") setMode("home");
  }

  function onGridKey(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
    const current = event.target;
    if (!(current instanceof HTMLButtonElement)) return;
    if (moveFocus(current, event.key)) event.preventDefault();
  }

  const project = panel?.kind === "project" ? projects.find((item) => item.slug === panel.slug) : undefined;

  return (
    <div className="os-root">
      <h1 className="sr-only">{site.name}, {site.title}</h1>
      <div className={`slab ${mode === "home" ? "is-home" : "is-lock"}`}>
        <div className="bezel">
          <div className="screen">
            <div className="wallpaper" aria-hidden="true">
              <span className="mark">AP</span>
            </div>
            <span className="cam" aria-hidden="true" />

            <div className="screen-lock" inert={mode !== "lock"}>
              <div className="status">
                <Clock variant="status" />
                <a
                  className="skip-work"
                  href="#directory"
                  onClick={(event) => {
                    event.preventDefault();
                    unlock();
                  }}
                >
                  Skip to work
                </a>
              </div>
              <Clock />
              <div className="notes">
                <button type="button" className="note" onClick={() => unlock({ kind: "contact" })}>
                  <Glyph slug="contact" name="Ajay Piparva" />
                  <span>
                    <strong>Open to work</strong>
                    <em>Remote, from January 2027.</em>
                  </span>
                  <time>Now</time>
                </button>
                <button type="button" className="note" onClick={() => unlock({ kind: "project", slug: "kamero-invites" })}>
                  <Glyph slug="kamero-invites" name="Kamero Invites" />
                  <span>
                    <strong>Kamero Invites</strong>
                    <em>Live on Google Play.</em>
                  </span>
                  <time>Now</time>
                </button>
                <button type="button" className="note" onClick={() => unlock()}>
                  <Glyph slug="kamero" name="Kamero" />
                  <span>
                    <strong>70+ apps shipped</strong>
                    <em>900K+ installs on Google Play and the App Store.</em>
                  </span>
                  <time>Now</time>
                </button>
              </div>
              <button type="button" className="unlock" onClick={() => unlock()}>
                Swipe up to unlock
              </button>
            </div>

            <div className="screen-home" inert={mode !== "home"} onKeyDown={onGridKey}>
              <header className="home-head">
                <div>
                  <p className="eyebrow">{site.location}</p>
                  <p className="home-name">{site.name}</p>
                  <p className="home-role">{site.pitch}</p>
                </div>
                <Clock variant="status" />
              </header>
              <p className="banner">{site.availability}</p>
              <div className="widgets">
                {stats.map((stat) => (
                  <div key={stat.label} className="widget">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
              <div className="apps">
                {projects.map((item, index) => (
                  <button
                    id={index === 0 ? "first-app" : undefined}
                    key={item.slug}
                    type="button"
                    className="app-btn"
                    aria-haspopup="dialog"
                    onClick={() => openPanel({ kind: "project", slug: item.slug })}
                  >
                    <Glyph slug={item.slug} name={item.name} />
                    <span className="label">{item.name}</span>
                  </button>
                ))}
              </div>
              <div className="dock">
                <button type="button" className="dock-btn" aria-haspopup="dialog" onClick={() => openPanel({ kind: "experience" })}>
                  <DockIcon kind="experience" />
                  <span>Experience</span>
                </button>
                <button type="button" className="dock-btn" aria-haspopup="dialog" onClick={() => openPanel({ kind: "skills" })}>
                  <DockIcon kind="skills" />
                  <span>Skills</span>
                </button>
                <button type="button" className="dock-btn" aria-haspopup="dialog" onClick={() => openPanel({ kind: "contact" })}>
                  <DockIcon kind="contact" />
                  <span>Contact</span>
                </button>
                <button type="button" className="dock-btn" onClick={() => setMode("list")}>
                  <DockIcon kind="list" />
                  <span>List</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby={titleId}
        onClose={() => setPanel(null)}
      >
        <div className="sheet-bar">
          <span className="grabber" aria-hidden="true" />
          <form method="dialog">
            <button type="submit" autoFocus>
              Close
            </button>
          </form>
        </div>
        <div className="sheet-body">
          {project ? <CasePanel project={project} titleId={titleId} /> : null}
          {panel?.kind === "experience" ? (
            <ExperiencePanel
              titleId={titleId}
              onList={() => {
                dialogRef.current?.close();
                setMode("list");
                history.replaceState(null, "", "#experience");
              }}
            />
          ) : null}
          {panel?.kind === "skills" ? <SkillsPanel titleId={titleId} /> : null}
          {panel?.kind === "contact" ? <ContactPanel titleId={titleId} /> : null}
        </div>
      </dialog>
    </div>
  );
}

function ExperiencePanel({ titleId, onList }: { titleId: string; onList: () => void }) {
  return (
    <article className="case-panel">
      <h1 id={titleId}>Experience</h1>
      <ol className="role-list">
        {roles.map((role) => (
          <li key={role.org}>
            <p className="kicker">
              {role.place} · {role.dates}
            </p>
            <h2>
              {role.title}, {role.org}
            </h2>
            <ul className="bullets">
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="store-links">
        <a href={site.resume}>Resume PDF</a>
        <button type="button" onClick={onList}>
          Experience list
        </button>
      </p>
    </article>
  );
}

function SkillsPanel({ titleId }: { titleId: string }) {
  return (
    <article className="case-panel">
      <h1 id={titleId}>Skills</h1>
      <div className="skill-cols">
        {skillGroups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h2>Certifications</h2>
          <ul>
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Spoken</h2>
          <p>{spoken.join(", ")}</p>
        </section>
      </div>
    </article>
  );
}

function ContactPanel({ titleId }: { titleId: string }) {
  return (
    <article className="case-panel">
      <h1 id={titleId}>Contact</h1>
      <p className="summary">{site.availabilityDetail}</p>
      <ul className="store-links">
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
      </ul>
      <p>{site.location}</p>
    </article>
  );
}

function DockIcon({ kind }: { kind: "experience" | "skills" | "contact" | "list" }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true as const };
  if (kind === "experience") {
    return (
      <svg {...common}>
        <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (kind === "skills") {
    return (
      <svg {...common}>
        <path d="M12 3.5 14.2 8l5 .6-3.7 3.4.9 4.9L12 14.6 7.6 16.9l.9-4.9L4.8 8.6 9.8 8 12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "contact") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 7h14M5 12h14M5 17h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
