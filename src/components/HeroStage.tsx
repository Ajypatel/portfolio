import { useState } from "react";
import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { INDUSTRIES, PROFILE, PROJECTS, type Project } from "../data/portfolio";

interface HeroStageProps {
  onOpenProject: (project: Project) => void;
}

const STAGE_PROJECTS = PROJECTS.filter((p) => p.categories.includes("mobile") && p.screens.length > 0);

const SHORT_STAGE_LABELS: Record<string, string> = {
  kamero: "Kamero",
  "kamero-invites": "Invites",
  "kamero-admin": "Studio",
  lifesten: "Lifesten",
  bookforsport: "Sports",
  moti: "Moti",
};

export function HeroStage({ onOpenProject }: HeroStageProps) {
  const [activeAppId, setActiveAppId] = useState<string>(STAGE_PROJECTS[0].id);
  const [screenIndex, setScreenIndex] = useState<number>(0);

  const activeProject = STAGE_PROJECTS.find((p) => p.id === activeAppId) ?? STAGE_PROJECTS[0];
  const currentScreen = activeProject.screens[screenIndex] ?? activeProject.screens[0];
  const isInitialLcpImage = activeProject.id === STAGE_PROJECTS[0].id && screenIndex === 0;

  const selectApp = (id: string) => {
    setActiveAppId(id);
    setScreenIndex(0);
  };

  const stepScreen = (delta: number) => {
    const total = activeProject.screens.length;
    setScreenIndex((prev) => (prev + delta + total) % total);
  };

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pt-9 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <div>
          <div className="mb-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--muted)] sm:rounded-full">
            <span className="font-mono-code font-medium text-[var(--accent)]">
              {PROFILE.shortRole}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="font-serif-display text-4xl font-medium tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            {PROFILE.headline}
          </h1>

          <p className="mt-4 max-w-xl text-base text-[var(--muted)] sm:text-[1.08rem] leading-relaxed">
            {PROFILE.subheadline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90 no-underline"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] no-underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email me</span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)] no-underline"
            >
              <span>Browse {PROJECTS.length} products</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Product Experience
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                4+ yrs · Product Teams
              </dd>
            </div>
            <div>
              <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Domain Breadth
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                {INDUSTRIES.length} Industries · {PROJECTS.length} Products
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Open To
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--emerald)]">
                Remote first · India · Jan 2027
              </dd>
            </div>
          </dl>
        </div>

        {/* Interactive Brand-Themed Mobile Device Stage */}
        <div className="relative mx-auto w-full max-w-md">
          <div
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] opacity-40 blur-2xl transition-colors duration-300"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${activeProject.accent}, transparent 62%), radial-gradient(circle at 75% 70%, ${activeProject.accentSecondary}, transparent 65%)`,
            }}
            aria-hidden="true"
          />

          <div
            className="surface-card relative overflow-hidden rounded-[2rem] p-4 sm:p-5"
            style={{
              borderColor: `color-mix(in srgb, ${activeProject.accent} 32%, var(--line))`,
            }}
          >
            {/* Brand gradient hairline */}
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                background: `linear-gradient(90deg, ${activeProject.accent}, ${activeProject.accentSecondary})`,
              }}
              aria-hidden="true"
            />

            <div className="mb-3 flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" style={{ color: activeProject.accent }} aria-hidden="true" />
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {activeProject.industryLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenProject(activeProject)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
                style={{ background: activeProject.accent }}
              >
                <span>Full Details</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            {/* 6-App Switcher Pills */}
            <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 sm:grid-cols-6">
              {STAGE_PROJECTS.map((project) => {
                const selected = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => selectApp(project.id)}
                    aria-pressed={selected}
                    style={
                      selected
                        ? {
                            background: `color-mix(in srgb, ${project.accent} 16%, var(--surface))`,
                            borderColor: `color-mix(in srgb, ${project.accent} 45%, transparent)`,
                            color: "var(--ink)",
                          }
                        : undefined
                    }
                    className={`truncate rounded-lg border border-transparent px-1.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      selected
                        ? "shadow-xs"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {SHORT_STAGE_LABELS[project.id] ?? project.name}
                  </button>
                );
              })}
            </div>

            {/* Phone Bezel Stage — uncropped object-contain inside fixed frame */}
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => stepScreen(-1)}
                aria-label={`Previous ${activeProject.name} screenshot`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className="relative w-[228px] sm:w-[252px] rounded-[2.25rem] border-[5px] border-zinc-800 bg-zinc-950 px-1.5 pt-4 pb-2"
                style={{ boxShadow: "var(--shadow-phone)" }}
              >
                <div
                  className="mx-auto mb-2 h-1 w-12 rounded-full bg-zinc-700/80"
                  aria-hidden="true"
                />
                <div className="flex h-[392px] sm:h-[428px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-zinc-950">
                  <img
                    src={currentScreen.src}
                    alt={currentScreen.alt}
                    width={currentScreen.width}
                    height={currentScreen.height}
                    fetchPriority={isInitialLcpImage ? "high" : undefined}
                    decoding={isInitialLcpImage ? "sync" : "async"}
                    className="max-h-full max-w-full rounded-[1.15rem] object-contain"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => stepScreen(1)}
                aria-label={`Next ${activeProject.name} screenshot`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--ink)]">{activeProject.name}</p>
                <p className="truncate text-xs text-[var(--muted)]">
                  {activeProject.badge ?? activeProject.subtitle}
                </p>
              </div>
              <span className="font-mono-code shrink-0 rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]">
                {String(screenIndex + 1).padStart(2, "0")} / {String(activeProject.screens.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
