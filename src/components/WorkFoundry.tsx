import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  FolderUp,
  LayoutGrid,
  Lock,
  Monitor,
  Rows3,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { INDUSTRIES, PROJECTS, type IndustryId, type Project, type ProjectCategory } from "../data/portfolio";

interface WorkFoundryProps {
  activeSkill: string | null;
  activeIndustry: IndustryId | null;
  onClearSkill: () => void;
  onSelectIndustry: (industry: IndustryId | null) => void;
  onOpenProject: (project: Project, initialScreen?: number) => void;
}

type FilterTab = "all" | ProjectCategory;

const FILTER_TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: "all", label: "All", count: PROJECTS.length },
  { id: "mobile", label: "Mobile", count: PROJECTS.filter((p) => p.categories.includes("mobile")).length },
  { id: "desktop", label: "Desktop & macOS", count: PROJECTS.filter((p) => p.categories.includes("desktop")).length },
  { id: "rd", label: "Private R&D", count: PROJECTS.filter((p) => p.categories.includes("rd")).length },
];

const PIPELINE_STEPS = [
  { id: "folder", icon: FolderUp, title: "Folder & Files Ingest", detail: "Desktop subfolders map to albums; mobile picks bulk photos or iOS Files." },
  { id: "sqlite", icon: Database, title: "SQLite / R2 Queue", detail: "Pause/resume queue, Android foreground service, iOS Live Activity & R2 multipart (>20 MB)." },
  { id: "rust", icon: Cpu, title: "Rust FFI Pipeline", detail: "Native Rust image processing via flutter_rust_bridge for watermarks & EXIF." },
  { id: "eddsa", icon: ShieldCheck, title: "EdDSA OTA & Sharing", detail: "Signed desktop updates, QR/app/web links, CSV analytics & 42 test files." },
];

function BrandCardShell({
  project,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  return (
    <article
      className="surface-card card-hover relative overflow-hidden rounded-3xl p-5 sm:p-6"
      style={{
        borderColor: `color-mix(in srgb, ${project.accent} 26%, var(--line))`,
      }}
    >
      {/* Top Brand Color Accent Line */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${project.accent}, ${project.accentSecondary})`,
        }}
        aria-hidden="true"
      />
      {/* Subtle Brand Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full opacity-[0.12] blur-2xl"
        style={{ background: project.accent }}
        aria-hidden="true"
      />
      {children}
    </article>
  );
}

function CardHeader({
  project,
  onOpenProject,
  extraControls,
}: {
  project: Project;
  onOpenProject: (project: Project) => void;
  extraControls?: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-wrap items-start justify-between gap-3 pt-0.5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-code text-xs font-semibold" style={{ color: project.accent }}>
            {project.index}
          </span>
          <h3 className="font-serif-display text-2xl font-medium tracking-tight text-[var(--ink)]">
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="text-left hover:underline cursor-pointer"
            >
              {project.name}
            </button>
          </h3>
          <span
            className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
            style={{
              borderColor: `color-mix(in srgb, ${project.accent} 35%, transparent)`,
              backgroundColor: `color-mix(in srgb, ${project.accent} 10%, transparent)`,
              color: project.accent,
            }}
          >
            {project.industryLabel}
          </span>
          {project.badge && (
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface-raised)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink)]">
              {project.badge}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm text-[var(--muted)]">{project.tagline}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {extraControls}
        <button
          type="button"
          onClick={() => onOpenProject(project)}
          className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
          style={{ background: project.accent }}
        >
          <span>Full Details</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function CardFooter({ project }: { project: Project }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3.5">
      <div className="flex flex-wrap gap-1.5">
        {project.tags.slice(0, 5).map((tag) => (
          <span
            key={tag}
            className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.links.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] no-underline"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3 w-3 text-[var(--muted)]" aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileProjectCard({
  project,
  onOpenProject,
}: {
  project: Project;
  onOpenProject: (project: Project, screenIdx?: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [bfsGroup, setBfsGroup] = useState<"consumer" | "partner">("consumer");
  const [invitesGroup, setInvitesGroup] = useState<"app" | "store">("app");

  const visibleScreens =
    project.id === "bookforsport"
      ? project.screens.filter((s) => s.group === bfsGroup)
      : project.id === "kamero-invites"
      ? project.screens.filter((s) => s.group === invitesGroup)
      : project.screens;

  const scrollTrack = (direction: number) => {
    trackRef.current?.scrollBy({ left: direction * 240, behavior: "smooth" });
  };

  const toggleControls =
    project.id === "bookforsport" ? (
      <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 text-xs">
        <button
          type="button"
          onClick={() => setBfsGroup("consumer")}
          aria-pressed={bfsGroup === "consumer"}
          className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
            bfsGroup === "consumer" ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs" : "text-[var(--muted)]"
          }`}
        >
          Consumer (7)
        </button>
        <button
          type="button"
          onClick={() => setBfsGroup("partner")}
          aria-pressed={bfsGroup === "partner"}
          className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
            bfsGroup === "partner" ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs" : "text-[var(--muted)]"
          }`}
        >
          Partner (6)
        </button>
      </div>
    ) : project.id === "kamero-invites" ? (
      <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 text-xs">
        <button
          type="button"
          onClick={() => setInvitesGroup("app")}
          aria-pressed={invitesGroup === "app"}
          className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
            invitesGroup === "app" ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs" : "text-[var(--muted)]"
          }`}
        >
          App UI (8)
        </button>
        <button
          type="button"
          onClick={() => setInvitesGroup("store")}
          aria-pressed={invitesGroup === "store"}
          className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
            invitesGroup === "store" ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs" : "text-[var(--muted)]"
          }`}
        >
          Store (5)
        </button>
      </div>
    ) : null;

  return (
    <BrandCardShell project={project}>
      <CardHeader project={project} onOpenProject={(p) => onOpenProject(p, 0)} extraControls={toggleControls} />

      <div
        className="relative mt-4 rounded-2xl border p-3"
        style={{
          borderColor: `color-mix(in srgb, ${project.accent} 22%, var(--line))`,
          backgroundColor: `color-mix(in srgb, ${project.accent} 6%, var(--bg-subtle))`,
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono-code text-[11px] text-[var(--muted)]">
            {visibleScreens.length} screens · click to open full project page
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={`Scroll ${project.name} screenshots left`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={`Scroll ${project.name} screenshots right`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={`${project.name} screenshot gallery`}
          className="reel-strip flex gap-2.5 overflow-x-auto pb-1.5 scroll-smooth"
        >
          {visibleScreens.map((screen) => {
            const fullIndex = project.screens.findIndex((s) => s.src === screen.src);
            return (
              <button
                key={screen.src}
                type="button"
                onClick={() => onOpenProject(project, fullIndex >= 0 ? fullIndex : 0)}
                className="shrink-0 overflow-hidden rounded-2xl border-2 border-zinc-800/80 bg-zinc-950 p-1 transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <img
                  src={screen.src}
                  width={screen.width}
                  height={screen.height}
                  alt={screen.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-52 w-auto rounded-xl object-contain sm:h-56"
                />
              </button>
            );
          })}
        </div>
      </div>

      <CardFooter project={project} />
    </BrandCardShell>
  );
}

function KameroAdminCard({
  project,
  onOpenProject,
}: {
  project: Project;
  onOpenProject: (project: Project, screenIdx?: number) => void;
}) {
  const [activeStage, setActiveStage] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const current = PIPELINE_STEPS[activeStage];

  const scrollTrack = (direction: number) => {
    trackRef.current?.scrollBy({ left: direction * 240, behavior: "smooth" });
  };

  return (
    <BrandCardShell project={project}>
      <CardHeader project={project} onOpenProject={(p) => onOpenProject(p, 0)} />

      {/* Mobile App Screens */}
      <div
        className="relative mt-4 rounded-2xl border p-3"
        style={{
          borderColor: `color-mix(in srgb, ${project.accent} 22%, var(--line))`,
          backgroundColor: `color-mix(in srgb, ${project.accent} 6%, var(--bg-subtle))`,
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono-code text-[11px] text-[var(--muted)]">
            Kamero Studio Mobile (Android &amp; iOS) · {project.screens.length} screens
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll Kamero Studio screenshots left"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll Kamero Studio screenshots right"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Kamero Studio mobile screenshot gallery"
          className="reel-strip flex gap-2.5 overflow-x-auto pb-1.5 scroll-smooth"
        >
          {project.screens.map((screen, idx) => (
            <button
              key={screen.src}
              type="button"
              onClick={() => onOpenProject(project, idx)}
              className="shrink-0 overflow-hidden rounded-2xl border-2 border-zinc-800/80 bg-zinc-950 p-1 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <img
                src={screen.src}
                width={screen.width}
                height={screen.height}
                alt={screen.alt}
                loading="lazy"
                decoding="async"
                className="h-52 w-auto rounded-xl object-contain sm:h-56"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Compact Desktop Pipeline */}
      <div className="mt-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PIPELINE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const active = idx === activeStage;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-indigo-500/60 bg-[var(--surface)] shadow-xs"
                    : "border-[var(--line)] bg-[var(--surface-raised)] hover:border-[var(--line-strong)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                <span className="truncate text-xs font-semibold text-[var(--ink)]">{step.title}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs text-[var(--muted)]">
          <strong className="text-[var(--ink)]">{current.title}:</strong> {current.detail}
        </p>
      </div>

      <CardFooter project={project} />
    </BrandCardShell>
  );
}

function LookOffCard({
  project,
  onOpenProject,
}: {
  project: Project;
  onOpenProject: (project: Project) => void;
}) {
  const [onBreak, setOnBreak] = useState(false);

  return (
    <BrandCardShell project={project}>
      <CardHeader project={project} onOpenProject={(p) => onOpenProject(p)} />

      <div
        className="mt-4 rounded-2xl border p-3.5"
        style={{
          borderColor: `color-mix(in srgb, ${project.accent} 22%, var(--line))`,
          backgroundColor: `color-mix(in srgb, ${project.accent} 6%, var(--bg-subtle))`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Eye className="h-4 w-4 text-sky-500" aria-hidden="true" />
            <span className="font-mono-code text-xs font-medium text-[var(--ink)]">
              {onBreak ? "Look away · 00:20" : "Next break · 19:45"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-code rounded bg-emerald-500/15 px-1.5 py-0.5 text-[11px] text-emerald-500">
              Score 94
            </span>
            <button
              type="button"
              onClick={() => setOnBreak((v) => !v)}
              className="rounded-lg border border-[var(--line)] bg-[var(--surface-raised)] px-2 py-1 text-[11px] font-medium text-[var(--ink)] hover:border-sky-500 cursor-pointer"
            >
              {onBreak ? "Resume" : "Preview Break"}
            </button>
          </div>
        </div>
      </div>

      <CardFooter project={project} />
    </BrandCardShell>
  );
}

function RdProjectCard({
  project,
  onOpenProject,
}: {
  project: Project;
  onOpenProject: (project: Project) => void;
}) {
  return (
    <BrandCardShell project={project}>
      <div className="flex h-full flex-col justify-between pt-0.5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-xs font-semibold" style={{ color: project.accent }}>
              {project.index} · {project.industryLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Private
            </span>
          </div>

          <div
            className="mt-3.5 flex h-20 items-center justify-center overflow-hidden rounded-2xl border px-4"
            style={{
              borderColor: `color-mix(in srgb, ${project.accent} 24%, var(--line))`,
              backgroundColor: `color-mix(in srgb, ${project.accent} 7%, var(--bg-subtle))`,
            }}
          >
            {project.id === "sevenstarfx" && (
              <svg viewBox="0 0 240 64" className="h-12 w-full" aria-hidden="true">
                <path
                  d="M6 50 L36 42 L62 46 L94 26 L124 31 L156 15 L188 21 L232 8"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="232" cy="8" r="4" fill="#eab308" />
              </svg>
            )}
            {project.id === "colleague" && (
              <svg viewBox="0 0 240 64" className="h-12 w-full" aria-hidden="true">
                <path
                  d="M22 46 C72 46, 86 16, 132 24 C166 30, 184 14, 218 16"
                  fill="none"
                  stroke="#ec4899"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
                <circle cx="22" cy="46" r="5" fill="#ec4899" />
                <circle cx="132" cy="24" r="4" fill="#ec4899" />
                <circle cx="218" cy="16" r="5" fill="#ec4899" />
              </svg>
            )}
            {project.id === "shyama" && (
              <div className="grid w-full grid-cols-3 gap-2" aria-hidden="true">
                <div className="h-10 rounded-lg border border-violet-500/35 bg-violet-500/15" />
                <div className="h-10 rounded-lg border border-violet-500/45 bg-violet-500/25" />
                <div className="h-10 rounded-lg border border-violet-500/35 bg-violet-500/15" />
              </div>
            )}
          </div>

          <h3 className="font-serif-display mt-3.5 text-xl font-medium text-[var(--ink)]">
            {project.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{project.tagline}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
          <div className="flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono-code rounded border border-[var(--line)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
            style={{ color: project.accent }}
          >
            <span>Details</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </BrandCardShell>
  );
}

export function WorkFoundry({
  activeSkill,
  activeIndustry,
  onClearSkill,
  onSelectIndustry,
  onOpenProject,
}: WorkFoundryProps) {
  const [tab, setTab] = useState<FilterTab>("all");
  const [groupByIndustry, setGroupByIndustry] = useState(true);

  const filtered = PROJECTS.filter((project) => {
    const matchesTab = tab === "all" || project.categories.includes(tab);
    const matchesSkill = !activeSkill || project.tags.includes(activeSkill);
    const matchesIndustry = !activeIndustry || project.industry === activeIndustry;
    return matchesTab && matchesSkill && matchesIndustry;
  });

  const renderProjectCard = (project: Project) => {
    if (project.id === "kamero-admin") {
      return <KameroAdminCard key={project.id} project={project} onOpenProject={onOpenProject} />;
    }
    if (project.id === "lookoff") {
      return <LookOffCard key={project.id} project={project} onOpenProject={(p) => onOpenProject(p, 0)} />;
    }
    if (project.categories.includes("rd")) {
      return <RdProjectCard key={project.id} project={project} onOpenProject={(p) => onOpenProject(p, 0)} />;
    }
    return <MobileProjectCard key={project.id} project={project} onOpenProject={onOpenProject} />;
  };

  const pureMobileProjects = filtered.filter(
    (p) => p.categories.includes("mobile") && p.id !== "kamero-admin"
  );
  const crossPlatformAndDesktop = filtered.filter(
    (p) => p.categories.includes("desktop") || (tab === "mobile" && p.id === "kamero-admin")
  );
  const rdProjects = filtered.filter((p) => p.categories.includes("rd"));

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            02 — Selected Products
          </p>
          <h2 id="work-title" className="font-serif-display mt-1 text-3xl font-medium tracking-tight sm:text-4xl">
            Product Showcase
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeSkill && (
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] cursor-pointer"
            >
              <span>Skill: {activeSkill}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {/* View Mode Toggle: Grouped by Industry vs Flat Showcase */}
          <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 text-xs">
            <button
              type="button"
              onClick={() => setGroupByIndustry(true)}
              aria-pressed={groupByIndustry}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium cursor-pointer ${
                groupByIndustry ? "bg-[var(--ink)] text-[var(--bg)]" : "text-[var(--muted)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>By Industry</span>
            </button>
            <button
              type="button"
              onClick={() => setGroupByIndustry(false)}
              aria-pressed={!groupByIndustry}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium cursor-pointer ${
                !groupByIndustry ? "bg-[var(--ink)] text-[var(--bg)]" : "text-[var(--muted)]"
              }`}
            >
              <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>By Platform</span>
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1"
          >
            {FILTER_TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active ? "bg-[var(--ink)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{t.label}</span>
                  <span className="font-mono-code text-[10px] opacity-75">{t.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Industry Filter Pill Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onSelectIndustry(null)}
          aria-pressed={activeIndustry === null}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
            activeIndustry === null
              ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
              : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
          }`}
        >
          All Industries
        </button>
        {INDUSTRIES.map((ind) => {
          const selected = activeIndustry === ind.id;
          const count = PROJECTS.filter((p) => p.industry === ind.id).length;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => onSelectIndustry(selected ? null : ind.id)}
              aria-pressed={selected}
              style={
                selected
                  ? {
                      borderColor: ind.accent,
                      backgroundColor: ind.accent,
                      color: "#ffffff",
                    }
                  : undefined
              }
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                selected
                  ? ""
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: selected ? "#ffffff" : ind.accent }}
                aria-hidden="true"
              />
              <span>{ind.shortLabel}</span>
              <span className="font-mono-code text-[10px] opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card mt-8 rounded-3xl p-8 text-center">
          <p className="text-sm text-[var(--muted)]">No products match the current filters.</p>
          <button
            type="button"
            onClick={() => {
              setTab("all");
              onClearSkill();
              onSelectIndustry(null);
            }}
            className="mt-3 rounded-xl bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)] cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : groupByIndustry ? (
        <div className="mt-8 space-y-10">
          {INDUSTRIES.map((ind) => {
            const items = filtered.filter((p) => p.industry === ind.id);
            if (items.length === 0) return null;
            return (
              <div key={ind.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: ind.accent }}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif-display text-xl font-medium text-[var(--ink)]">
                      {ind.label}
                    </h3>
                  </div>
                  <p className="text-xs text-[var(--muted)]">{ind.summary}</p>
                </div>
                <div className={items.every((p) => p.categories.includes("rd")) ? "grid gap-5 md:grid-cols-2" : "space-y-5"}>
                  {items.map(renderProjectCard)}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {pureMobileProjects.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-code uppercase tracking-wider">Shipped Mobile Products</span>
              </div>
              {pureMobileProjects.map(renderProjectCard)}
            </div>
          )}

          {crossPlatformAndDesktop.length > 0 && (
            <div className="space-y-5 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <Monitor className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-code uppercase tracking-wider">
                  Cross-Platform Desktop, Studio Mobile &amp; macOS
                </span>
              </div>
              {crossPlatformAndDesktop.map(renderProjectCard)}
            </div>
          )}

          {rdProjects.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <Lock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-code uppercase tracking-wider">Private Client &amp; R&amp;D Builds</span>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {rdProjects.map(renderProjectCard)}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
