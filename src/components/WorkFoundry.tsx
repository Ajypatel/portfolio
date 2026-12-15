import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  FolderUp,
  Layers,
  Lock,
  Monitor,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { PROJECTS, type Project, type ProjectCategory } from "../data/portfolio";

interface WorkFoundryProps {
  activeSkill: string | null;
  onClearSkill: () => void;
  onInspectProject: (project: Project, initialScreen?: number) => void;
}

type FilterTab = "all" | ProjectCategory;

const FILTER_TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: "all", label: "All Work", count: PROJECTS.length },
  { id: "mobile", label: "Mobile Apps", count: PROJECTS.filter((p) => p.categories.includes("mobile")).length },
  { id: "desktop", label: "Desktop & macOS", count: PROJECTS.filter((p) => p.categories.includes("desktop")).length },
  { id: "rd", label: "Private R&D", count: PROJECTS.filter((p) => p.categories.includes("rd")).length },
];

const PIPELINE_STEPS = [
  {
    id: "folder",
    icon: FolderUp,
    title: "Folder & Files Ingest",
    detail: "Select a desktop folder (subfolders become albums) or pick bulk photos from phone & iOS Files.",
  },
  {
    id: "sqlite",
    icon: Database,
    title: "SQLite / R2 Chunked Queue",
    detail: "Asset-id upload queue with pause/resume, Android foreground service, iOS Live Activity & R2 multipart (>20 MB).",
  },
  {
    id: "rust",
    icon: Cpu,
    title: "Rust FFI Pipeline",
    detail: "Desktop image processing via flutter_rust_bridge for fast watermarks & EXIF handling.",
  },
  {
    id: "eddsa",
    icon: ShieldCheck,
    title: "EdDSA OTA & Sharing",
    detail: "Signed desktop OTA updates, QR/app/web sharing, gallery CSV analytics & 42 test files.",
  },
];

function MobileProjectCard({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (project: Project, screenIdx?: number) => void;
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
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 240, behavior: "smooth" });
  };

  return (
    <article className="surface-card card-hover overflow-hidden rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code text-xs font-medium text-[var(--accent)]">
              {project.index}
            </span>
            <h3 className="font-serif-display text-2xl font-medium tracking-tight text-[var(--ink)]">
              {project.name}
            </h3>
            {project.badge && (
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                style={{
                  backgroundColor: `color-mix(in srgb, ${project.accent} 15%, transparent)`,
                  color: project.accent,
                }}
              >
                {project.badge}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">{project.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.id === "bookforsport" && (
            <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 text-xs">
              <button
                type="button"
                onClick={() => setBfsGroup("consumer")}
                aria-pressed={bfsGroup === "consumer"}
                className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
                  bfsGroup === "consumer"
                    ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                    : "text-[var(--muted)]"
                }`}
              >
                Consumer (7)
              </button>
              <button
                type="button"
                onClick={() => setBfsGroup("partner")}
                aria-pressed={bfsGroup === "partner"}
                className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
                  bfsGroup === "partner"
                    ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                    : "text-[var(--muted)]"
                }`}
              >
                Partner (6)
              </button>
            </div>
          )}

          {project.id === "kamero-invites" && (
            <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 text-xs">
              <button
                type="button"
                onClick={() => setInvitesGroup("app")}
                aria-pressed={invitesGroup === "app"}
                className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
                  invitesGroup === "app"
                    ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                    : "text-[var(--muted)]"
                }`}
              >
                App UI (8)
              </button>
              <button
                type="button"
                onClick={() => setInvitesGroup("store")}
                aria-pressed={invitesGroup === "store"}
                className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
                  invitesGroup === "store"
                    ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                    : "text-[var(--muted)]"
                }`}
              >
                Store (5)
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onInspect(project, 0)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Case Study</span>
          </button>
        </div>
      </div>

      {/* Horizontal Phone Reel */}
      <div className="relative mt-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono-code text-[11px] text-[var(--muted)]">
            {visibleScreens.length} screenshots · click any screen to inspect
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={`Scroll ${project.name} screenshots left`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--line-strong)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={`Scroll ${project.name} screenshots right`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--line-strong)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={`${project.name} screenshot gallery`}
          className="reel-strip flex gap-3 overflow-x-auto pb-2 scroll-smooth"
        >
          {visibleScreens.map((screen) => {
            const fullIndex = project.screens.findIndex((s) => s.src === screen.src);
            return (
              <button
                key={screen.src}
                type="button"
                onClick={() => onInspect(project, fullIndex >= 0 ? fullIndex : 0)}
                className="group relative shrink-0 overflow-hidden rounded-2xl border-2 border-zinc-800/80 bg-zinc-950 p-1 transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <img
                  src={screen.src}
                  width={screen.width}
                  height={screen.height}
                  alt={screen.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-auto rounded-xl object-contain sm:h-64"
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <ul className="space-y-2 text-sm text-[var(--muted)]">
          {project.bullets.map((b) => (
            <li key={b} className="flex gap-2.5 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] no-underline"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function KameroAdminCard({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (project: Project, screenIdx?: number) => void;
}) {
  const [activeStage, setActiveStage] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const current = PIPELINE_STEPS[activeStage];

  const scrollTrack = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 240, behavior: "smooth" });
  };

  return (
    <article className="surface-card card-hover rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {project.coverImage && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--line)] bg-white p-2">
              <img
                src={project.coverImage}
                alt="Kamero logo"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code text-xs font-medium text-[var(--accent)]">
                {project.index}
              </span>
              <h3 className="font-serif-display text-2xl font-medium text-[var(--ink)]">
                {project.name}
              </h3>
              <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-medium text-indigo-500">
                {project.badge}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-[var(--muted)]">{project.subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onInspect(project, 0)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
        >
          <Monitor className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>Case Study &amp; Screens</span>
        </button>
      </div>

      {/* Kamero Studio Mobile App Screenshot Reel */}
      {project.screens.length > 0 && (
        <div className="relative mt-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3 sm:p-4">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] text-[var(--muted)]">
              Kamero Studio: Photographers (Android &amp; iOS) · {project.screens.length} store screenshots
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll Kamero Studio screenshots left"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--line-strong)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll Kamero Studio screenshots right"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--line-strong)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Kamero Studio mobile screenshot gallery"
            className="reel-strip flex gap-3 overflow-x-auto pb-2 scroll-smooth"
          >
            {project.screens.map((screen, idx) => (
              <button
                key={screen.src}
                type="button"
                onClick={() => onInspect(project, idx)}
                className="group relative shrink-0 overflow-hidden rounded-2xl border-2 border-zinc-800/80 bg-zinc-950 p-1 transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <img
                  src={screen.src}
                  width={screen.width}
                  height={screen.height}
                  alt={screen.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-auto rounded-xl object-contain sm:h-64"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Desktop + Mobile Architecture Pipeline */}
      <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4">
        <p className="font-mono-code mb-3 text-[11px] uppercase tracking-wider text-[var(--muted)]">
          Shared Desktop &amp; Mobile Architecture Pipeline (click a stage)
        </p>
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
                className={`flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-indigo-500/60 bg-[var(--surface)] shadow-xs"
                    : "border-[var(--line)] bg-[var(--surface-raised)] hover:border-[var(--line-strong)]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span className="font-mono-code text-[10px] text-[var(--muted)]">0{idx + 1}</span>
                </div>
                <span className="text-xs font-semibold text-[var(--ink)]">{step.title}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--muted)]">
          <strong className="text-[var(--ink)]">{current.title}:</strong> {current.detail}
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <ul className="space-y-2 text-sm text-[var(--muted)]">
          {project.bullets.map((b) => (
            <li key={b} className="flex gap-2.5 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] no-underline"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function LookOffCard({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (project: Project) => void;
}) {
  const [onBreak, setOnBreak] = useState(false);

  return (
    <article className="surface-card card-hover flex flex-col justify-between rounded-3xl p-5 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-xs font-medium text-[var(--accent)]">
                {project.index}
              </span>
              <h3 className="font-serif-display text-2xl font-medium text-[var(--ink)]">
                {project.name}
              </h3>
            </div>
            <p className="mt-0.5 text-sm text-[var(--muted)]">{project.subtitle}</p>
          </div>
          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-medium text-sky-500">
            {project.badge}
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4">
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
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
          >
            Details
          </button>
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl bg-[var(--ink)] px-3 py-1.5 text-xs font-medium text-[var(--bg)] no-underline hover:opacity-90"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function RdProjectCard({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (project: Project) => void;
}) {
  return (
    <article className="surface-card card-hover flex flex-col justify-between rounded-3xl p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-code text-xs font-medium text-[var(--accent)]">
            {project.index}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Not publicly released
          </span>
        </div>

        <div className="mt-4 flex h-24 items-center justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] px-4">
          {project.id === "sevenstarfx" && (
            <svg viewBox="0 0 240 64" className="h-14 w-full" aria-hidden="true">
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
            <svg viewBox="0 0 240 64" className="h-14 w-full" aria-hidden="true">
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
              <div className="h-12 rounded-lg border border-violet-500/30 bg-violet-500/15" />
              <div className="h-12 rounded-lg border border-violet-500/40 bg-violet-500/25" />
              <div className="h-12 rounded-lg border border-violet-500/30 bg-violet-500/15" />
            </div>
          )}
        </div>

        <h3 className="font-serif-display mt-4 text-xl font-medium text-[var(--ink)]">
          {project.name}
        </h3>
        <p className="mt-0.5 text-xs text-[var(--muted)]">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>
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
          onClick={() => onInspect(project)}
          className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
        >
          Architecture →
        </button>
      </div>
    </article>
  );
}

export function WorkFoundry({
  activeSkill,
  onClearSkill,
  onInspectProject,
}: WorkFoundryProps) {
  const [tab, setTab] = useState<FilterTab>("all");

  const filtered = PROJECTS.filter((project) => {
    const matchesTab = tab === "all" || project.categories.includes(tab);
    const matchesSkill = !activeSkill || project.tags.includes(activeSkill);
    return matchesTab && matchesSkill;
  });

  // Render Kamero Admin (which spans desktop + mobile) in Desktop & Cross-Platform when showing All,
  // and render it when Mobile tab is active too without duplicating cards.
  const pureMobileProjects = filtered.filter(
    (p) => p.categories.includes("mobile") && p.id !== "kamero-admin"
  );
  const crossPlatformAndDesktop = filtered.filter(
    (p) => p.categories.includes("desktop") || (tab === "mobile" && p.id === "kamero-admin")
  );
  const rdProjects = filtered.filter((p) => p.categories.includes("rd"));

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
            02 — Selected Work
          </p>
          <h2 id="work-title" className="font-serif-display mt-1 text-3xl font-medium tracking-tight sm:text-4xl">
            The App Foundry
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
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ink)] text-[var(--bg)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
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

      {filtered.length === 0 ? (
        <div className="surface-card mt-8 rounded-3xl p-8 text-center">
          <p className="text-sm text-[var(--muted)]">
            No projects match <strong className="text-[var(--ink)]">{activeSkill}</strong> inside the{" "}
            <strong className="text-[var(--ink)]">{tab}</strong> tab.
          </p>
          <button
            type="button"
            onClick={() => {
              setTab("all");
              onClearSkill();
            }}
            className="mt-3 rounded-xl bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {pureMobileProjects.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-code uppercase tracking-wider">Shipped Mobile Applications</span>
              </div>
              {pureMobileProjects.map((project) => (
                <MobileProjectCard
                  key={project.id}
                  project={project}
                  onInspect={onInspectProject}
                />
              ))}
            </div>
          )}

          {crossPlatformAndDesktop.length > 0 && (
            <div className="space-y-6 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <Monitor className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-code uppercase tracking-wider">
                  Cross-Platform Desktop, Studio Mobile &amp; macOS
                </span>
              </div>
              {crossPlatformAndDesktop.map((project) =>
                project.id === "kamero-admin" ? (
                  <KameroAdminCard
                    key={project.id}
                    project={project}
                    onInspect={onInspectProject}
                  />
                ) : (
                  <LookOffCard
                    key={project.id}
                    project={project}
                    onInspect={(p) => onInspectProject(p, 0)}
                  />
                )
              )}
            </div>
          )}

          {rdProjects.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                <Lock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-code uppercase tracking-wider">Private Client &amp; R&amp;D Builds</span>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {rdProjects.map((project) => (
                  <RdProjectCard
                    key={project.id}
                    project={project}
                    onInspect={(p) => onInspectProject(p, 0)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
