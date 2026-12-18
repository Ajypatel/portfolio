import { useCallback, useEffect, useState } from "react";
import { PROFILE, PROJECTS, type IndustryId, type Project } from "./data/portfolio";
import { syncColorSchemeFromStorage } from "./utils/theme";
import { TopBar } from "./components/TopBar";
import { HeroStage } from "./components/HeroStage";
import { BentoProof } from "./components/BentoProof";
import { WorkFoundry } from "./components/WorkFoundry";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { SkillsAndCredentials } from "./components/SkillsAndCredentials";
import { ContactFooter } from "./components/ContactFooter";
import { CommandModal } from "./components/CommandModal";
import { ProjectDetailsPage } from "./components/ProjectDetailsPage";

function getProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export function App() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [activeIndustry, setActiveIndustry] = useState<IndustryId | null>(null);
  const [routeSlug, setRouteSlug] = useState<string | null>(() =>
    getProjectSlugFromPath(window.location.pathname)
  );
  const [initialScreenIndex, setInitialScreenIndex] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);

  const activeProject = routeSlug ? PROJECTS.find((p) => p.id === routeSlug) ?? null : null;

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.name} — ${PROFILE.name}`;
    } else {
      document.title = `${PROFILE.name} — Flutter & Cross-Platform Engineer`;
    }
  }, [activeProject]);

  useEffect(() => {
    const unsync = syncColorSchemeFromStorage();
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    const onPopState = () => {
      setRouteSlug(getProjectSlugFromPath(window.location.pathname));
      setInitialScreenIndex(0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      unsync();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const openProjectPage = useCallback((project: Project, screenIdx = 0) => {
    setInitialScreenIndex(screenIdx);
    setRouteSlug(project.id);
    const nextPath = `/work/${project.id}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ projectId: project.id }, "", nextPath);
    }
  }, []);

  const navigateHomeSection = useCallback((hash?: string) => {
    const wasOnProject = window.location.pathname !== "/";
    if (wasOnProject) {
      setRouteSlug(null);
      window.history.pushState({}, "", hash ? `/${hash}` : "/");
    }
    requestAnimationFrame(() => {
      if (hash) {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, []);

  return (
    <div className="min-h-screen">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
      >
        Skip to work
      </a>

      <TopBar
        isProjectRoute={Boolean(activeProject)}
        onNavigateHomeSection={navigateHomeSection}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {activeProject ? (
        <ProjectDetailsPage
          project={activeProject}
          initialScreenIndex={initialScreenIndex}
          onBackHome={() => navigateHomeSection("#work")}
          onSelectProject={openProjectPage}
        />
      ) : (
        <main>
          <HeroStage onOpenProject={(p) => openProjectPage(p, 0)} />
          <BentoProof />
          <WorkFoundry
            activeSkill={activeSkill}
            activeIndustry={activeIndustry}
            onClearSkill={() => setActiveSkill(null)}
            onSelectIndustry={setActiveIndustry}
            onOpenProject={openProjectPage}
          />
          <ExperienceTimeline onOpenProject={(p) => openProjectPage(p, 0)} />
          <SkillsAndCredentials
            activeSkill={activeSkill}
            onSelectSkill={setActiveSkill}
          />
        </main>
      )}

      <ContactFooter />

      <CommandModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(p) => openProjectPage(p, 0)}
        onNavigateSection={navigateHomeSection}
      />
    </div>
  );
}
