"use client";

import { useEffect } from "react";
import { StorePage } from "@/components/os/store-page";
import { AboutApp, ContactApp, ExperienceApp, ListApp, SkillsApp } from "@/components/os/system-apps";
import { getProject } from "@/lib/content";

export function AppView({
  id,
  onClose,
  onOpen,
}: {
  id: string;
  onClose: () => void;
  onOpen: (id: string, el: HTMLElement) => void;
}) {
  useEffect(() => {
    document.getElementById("app-back")?.focus();
  }, [id]);

  const project = getProject(id);
  return (
    <div className="app-surface">
      {project ? <StorePage project={project} onClose={onClose} /> : null}
      {id === "experience" ? <ExperienceApp onClose={onClose} /> : null}
      {id === "skills" ? <SkillsApp onClose={onClose} /> : null}
      {id === "contact" ? <ContactApp onClose={onClose} /> : null}
      {id === "about" ? <AboutApp onClose={onClose} onOpen={onOpen} /> : null}
      {id === "list" ? <ListApp onClose={onClose} onOpen={onOpen} /> : null}
    </div>
  );
}
