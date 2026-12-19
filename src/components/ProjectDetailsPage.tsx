import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Download,
  Eye,
  FolderUp,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { PROFILE, PROJECTS, type Project } from "../data/portfolio";
import { QrBadge } from "./QrBadge";

interface ProjectDetailsPageProps {
  project: Project;
  initialScreenIndex: number;
  onBackHome: () => void;
  onSelectProject: (project: Project, screenIdx?: number) => void;
}

const PIPELINE_STEPS = [
  { id: "folder", icon: FolderUp, title: "Folder & Files Ingest", detail: "Desktop subfolders map to albums automatically; mobile bulk-picks from phone gallery or iOS Files." },
  { id: "sqlite", icon: Database, title: "SQLite / R2 Multipart Queue", detail: "Persistent asset-id queue with pause/resume, Android foreground service, iOS Live Activity & R2 chunking (>20 MB)." },
  { id: "rust", icon: Cpu, title: "Rust FFI Image Pipeline", detail: "Native Rust image processing via flutter_rust_bridge handles EXIF parsing & dynamic watermarks." },
  { id: "eddsa", icon: ShieldCheck, title: "EdDSA OTA & Analytics", detail: "Cryptographically verified desktop updates, QR/app/web link sharing, CSV analytics & 42 test files." },
];

export function ProjectDetailsPage({
  project,
  initialScreenIndex,
  onBackHome,
  onSelectProject,
}: ProjectDetailsPageProps) {
  const [screenIndex, setScreenIndex] = useState(initialScreenIndex);
  const [screenGroup, setScreenGroup] = useState<"all" | "consumer" | "partner" | "app" | "store">("all");
  const [activeStage, setActiveStage] = useState(0);
  const [onBreak, setOnBreak] = useState(false);

  useEffect(() => {
    setScreenIndex(initialScreenIndex);
    setScreenGroup("all");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [project.id, initialScreenIndex]);

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const filteredScreens =
    screenGroup === "all"
      ? project.screens
      : project.screens.filter((s) => s.group === screenGroup);

  const safeIdx = filteredScreens.length > 0 ? screenIndex % filteredScreens.length : 0;
  const activeScreen = filteredScreens[safeIdx];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Breadcrumb Navigation */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Products</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject, 0)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{prevProject.name}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject, 0)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <span>{nextProject.name}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Brand-Themed Hero Banner */}
      <section
        className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-9"
        style={{
          borderColor: `color-mix(in srgb, ${project.accent} 34%, var(--line))`,
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{
            background: `linear-gradient(90deg, ${project.accent}, ${project.accentSecondary})`,
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: project.accent }}
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-mono-code rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                style={{ background: project.accent }}
              >
                {project.index} · {project.industryLabel}
              </span>
              {project.badge && (
                <span className="rounded-full border border-[var(--line)] bg-[var(--surface-raised)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink)]">
                  {project.badge}
                </span>
              )}
              {!project.released && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--muted)]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Not publicly released
                </span>
              )}
            </div>

            <h1 className="font-serif-display mt-3 text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-[var(--muted)]">{project.companyContext}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink)]">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-white no-underline transition-opacity hover:opacity-90"
                  style={{ background: project.accent }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-4 lg:items-end">
            <div className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4">
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Target Surfaces
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]"
                  >
                    {platform}
                  </span>
                ))}
              </div>
              <p className="font-mono-code mt-4 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Core Stack
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {project.qrTarget && (
              <QrBadge url={project.qrTarget.url} label={project.qrTarget.label} size={72} />
            )}
          </div>
        </div>
      </section>

      {/* Interactive Screenshots / Architecture Visual Stage */}
      {filteredScreens.length > 0 && activeScreen && (
        <section aria-label="Product screens" className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
          <div
            className="surface-card flex flex-col items-center rounded-3xl p-5"
            style={{
              borderColor: `color-mix(in srgb, ${project.accent} 24%, var(--line))`,
            }}
          >
            <div className="mb-3 flex w-full items-center justify-between gap-2">
              <span className="font-mono-code text-xs text-[var(--muted)]">
                Screen {safeIdx + 1} / {filteredScreens.length}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setScreenIndex((prev) => (prev - 1 + filteredScreens.length) % filteredScreens.length)}
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--ink)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setScreenIndex((prev) => (prev + 1) % filteredScreens.length)}
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--ink)] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="w-[244px] rounded-[2.25rem] border-[5px] border-zinc-800 bg-zinc-950 px-1.5 pt-4 pb-2 shadow-2xl">
              <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-zinc-700/80" aria-hidden="true" />
              <div className="flex h-[420px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-zinc-950">
                <img
                  src={activeScreen.src}
                  width={activeScreen.width}
                  height={activeScreen.height}
                  alt={activeScreen.alt}
                  fetchPriority="high"
                  className="max-h-full max-w-full rounded-[1.15rem] object-contain"
                />
              </div>
            </div>

            <p className="mt-3 text-center text-xs text-[var(--muted)]">{activeScreen.alt}</p>
          </div>

          <div className="surface-card rounded-3xl p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-display text-xl font-medium text-[var(--ink)]">
                Screen Gallery ({filteredScreens.length})
              </h2>
              {project.id === "bookforsport" && (
                <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 text-xs">
                  {(["all", "consumer", "partner"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setScreenGroup(g);
                        setScreenIndex(0);
                      }}
                      className={`rounded-lg px-2.5 py-1 capitalize font-medium cursor-pointer ${
                        screenGroup === g ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs" : "text-[var(--muted)]"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              )}
              {project.id === "kamero-invites" && (
                <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-1 text-xs">
                  {(["all", "app", "store"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setScreenGroup(g);
                        setScreenIndex(0);
                      }}
                      className={`rounded-lg px-2.5 py-1 capitalize font-medium cursor-pointer ${
                        screenGroup === g ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs" : "text-[var(--muted)]"
                      }`}
                    >
                      {g === "app" ? "App UI" : g === "store" ? "Store" : "All"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {filteredScreens.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setScreenIndex(idx)}
                  aria-label={`Select screenshot ${idx + 1}`}
                  className={`overflow-hidden rounded-2xl border-2 bg-zinc-950 p-1 transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    idx === safeIdx ? "shadow-md" : "border-zinc-800/80 opacity-75 hover:opacity-100"
                  }`}
                  style={idx === safeIdx ? { borderColor: project.accent } : undefined}
                >
                  <img
                    src={s.src}
                    width={s.width}
                    height={s.height}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-36 w-full rounded-xl object-contain"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Special Interactive Simulators for Kamero Admin Desktop / LookOff */}
      {project.id === "kamero-admin" && (
        <section className="surface-card mt-8 rounded-3xl p-5 sm:p-7">
          <h2 className="font-serif-display text-2xl font-medium text-[var(--ink)]">
            Desktop &amp; Mobile Architecture Pipeline
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
            {PIPELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const active = idx === activeStage;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left cursor-pointer ${
                    active ? "border-indigo-500 bg-[var(--surface-raised)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"
                  }`}
                >
                  <Icon className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[var(--ink)]">{step.title}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-4 text-sm text-[var(--muted)]">
            <strong className="text-[var(--ink)]">{PIPELINE_STEPS[activeStage].title}:</strong>{" "}
            {PIPELINE_STEPS[activeStage].detail}
          </p>
        </section>
      )}

      {project.id === "lookoff" && (
        <section className="surface-card mt-8 rounded-3xl p-5 sm:p-7">
          <h2 className="font-serif-display text-2xl font-medium text-[var(--ink)]">
            Live Menu-Bar Preview
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4">
            <div className="flex items-center gap-3">
              <Eye className="h-5 w-5 text-sky-500" aria-hidden="true" />
              <span className="font-mono-code text-sm font-medium text-[var(--ink)]">
                {onBreak ? "Look away · 00:20 full-screen break active" : "Next scheduled break · 19:45"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-500">
                Screen Score: 94
              </span>
              <button
                type="button"
                onClick={() => setOnBreak((v) => !v)}
                className="rounded-xl bg-[var(--ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg)] cursor-pointer"
              >
                {onBreak ? "Resume Focus" : "Trigger Break Preview"}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Product Features & Engineering Architecture */}
      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="surface-card rounded-3xl p-6">
          <p className="font-mono-code text-xs uppercase tracking-wider" style={{ color: project.accent }}>
            Product Capabilities
          </p>
          <h2 className="font-serif-display mt-1 text-2xl font-medium text-[var(--ink)]">
            What the product delivers
          </h2>
          <div className="mt-4 space-y-3">
            {project.productFeatures.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4"
              >
                <h3 className="text-sm font-semibold text-[var(--ink)]">{feat.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{feat.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="surface-card rounded-3xl p-6">
            <p className="font-mono-code text-xs uppercase tracking-wider" style={{ color: project.accent }}>
              Engineering Breakdown
            </p>
            <h2 className="font-serif-display mt-1 text-2xl font-medium text-[var(--ink)]">
              Architecture &amp; Execution
            </h2>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  Challenge
                </p>
                <p className="mt-1 text-sm text-[var(--ink)]">{project.architecture.challenge}</p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  Solution Built
                </p>
                <p className="mt-1 text-sm text-[var(--ink)]">{project.architecture.solution}</p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  Production Outcome
                </p>
                <p className="mt-1 text-sm text-[var(--ink)]">{project.architecture.outcome}</p>
              </div>
            </div>
          </div>

          <div className="surface-card rounded-3xl p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
              <Layers className="h-4 w-4" style={{ color: project.accent }} aria-hidden="true" />
              <span>Key Contributions</span>
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[var(--muted)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: project.accent }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Recruiter CTA & Next Project */}
      <section className="surface-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--muted)]">
            Interested in similar product engineering?
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--ink)]">
            {PROFILE.name} · {PROFILE.availability}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={PROFILE.resumePath}
            download
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)] no-underline"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-raised)] px-4 py-2 text-xs font-medium text-[var(--ink)] no-underline"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email Ajay</span>
          </a>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject, 0)}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-white cursor-pointer"
            style={{ background: nextProject.accent }}
          >
            <span>Next: {nextProject.name}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
