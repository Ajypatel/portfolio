import { useEffect, useState } from "react";
import type { Project } from "./data/portfolio";
import { syncColorSchemeFromStorage } from "./utils/theme";
import { TopBar } from "./components/TopBar";
import { HeroStage } from "./components/HeroStage";
import { BentoProof } from "./components/BentoProof";
import { WorkFoundry } from "./components/WorkFoundry";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { SkillsAndCredentials } from "./components/SkillsAndCredentials";
import { ContactFooter } from "./components/ContactFooter";
import { ProjectModal } from "./components/ProjectModal";
import { CommandModal } from "./components/CommandModal";

export function App() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [inspected, setInspected] = useState<{ project: Project; screenIndex: number } | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const unsync = syncColorSchemeFromStorage();
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unsync();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleInspectProject = (project: Project, initialScreen = 0) => {
    setInspected({ project, screenIndex: initialScreen });
  };

  return (
    <div className="min-h-screen">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
      >
        Skip to work
      </a>

      <TopBar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <HeroStage onInspectProject={(p) => handleInspectProject(p, 0)} />
        <BentoProof />
        <WorkFoundry
          activeSkill={activeSkill}
          onClearSkill={() => setActiveSkill(null)}
          onInspectProject={handleInspectProject}
        />
        <ExperienceTimeline />
        <SkillsAndCredentials
          activeSkill={activeSkill}
          onSelectSkill={setActiveSkill}
        />
      </main>

      <ContactFooter />

      <ProjectModal
        project={inspected?.project ?? null}
        initialScreenIndex={inspected?.screenIndex ?? 0}
        onClose={() => setInspected(null)}
      />

      <CommandModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(p) => handleInspectProject(p, 0)}
      />
    </div>
  );
}
