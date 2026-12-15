import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "../data/portfolio";
import { useDialogLightDismiss } from "../utils/dialog";
import { QrBadge } from "./QrBadge";

interface ProjectModalProps {
  project: Project | null;
  initialScreenIndex: number;
  onClose: () => void;
}

export function ProjectModal({ project, initialScreenIndex, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [screenIndex, setScreenIndex] = useState(initialScreenIndex);

  useEffect(() => {
    setScreenIndex(initialScreenIndex);
  }, [project?.id, initialScreenIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  useDialogLightDismiss(dialogRef, Boolean(project), () => dialogRef.current?.close());

  const screens = project?.screens ?? [];
  const safeIdx = screens.length > 0 ? screenIndex % screens.length : 0;
  const activeScreen = screens[safeIdx];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      className="foundry-dialog"
    >
      {project && (
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                Case Study · {project.index}
              </p>
              <h1
                id="project-modal-title"
                className="font-serif-display mt-1 text-2xl font-medium text-[var(--ink)] sm:text-3xl"
              >
                {project.name}
              </h1>
              <p className="mt-0.5 text-sm text-[var(--muted)]">{project.subtitle}</p>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project case study"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] text-[var(--ink)] hover:border-[var(--line-strong)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className={`mt-6 grid gap-7 ${screens.length > 0 ? "lg:grid-cols-[0.95fr_1.15fr]" : ""}`}>
            {screens.length > 0 && activeScreen && (
              <div className="flex flex-col items-center rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4">
                <div className="flex w-full items-center justify-between gap-2 mb-3">
                  <span className="font-mono-code text-xs text-[var(--muted)]">
                    Screen {safeIdx + 1} of {screens.length}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setScreenIndex((prev) => (prev - 1 + screens.length) % screens.length)}
                      aria-label="Previous screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setScreenIndex((prev) => (prev + 1) % screens.length)}
                      aria-label="Next screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="w-[228px] rounded-[2.2rem] border-4 border-zinc-800 bg-zinc-950 px-1.5 pt-3.5 pb-2 shadow-xl">
                  <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-zinc-700/80" aria-hidden="true" />
                  <div className="flex h-[396px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-zinc-950">
                    <img
                      src={activeScreen.src}
                      width={activeScreen.width}
                      height={activeScreen.height}
                      alt={activeScreen.alt}
                      fetchPriority="low"
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full rounded-[1.15rem] object-contain"
                    />
                  </div>
                </div>

                <div className="mt-4 flex max-w-full gap-2 overflow-x-auto pb-1">
                  {screens.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setScreenIndex(idx)}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`shrink-0 overflow-hidden rounded-lg border-2 cursor-pointer ${
                        idx === safeIdx ? "border-[var(--accent)]" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={s.src}
                        width={s.width}
                        height={s.height}
                        alt=""
                        fetchPriority="low"
                        loading="lazy"
                        className="h-12 w-auto object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-[var(--ink)]">{project.summary}</p>

              <div className="space-y-3">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-3.5">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                    Engineering Challenge
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink)]">{project.architecture.challenge}</p>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-3.5">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                    Architecture &amp; Build
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink)]">{project.architecture.solution}</p>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-3.5">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
                    Production Outcome
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink)]">{project.architecture.outcome}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-md border border-[var(--line)] bg-[var(--bg-subtle)] px-2 py-0.5 text-xs text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-[var(--ink)] px-3.5 py-2 text-xs font-medium text-[var(--bg)] no-underline hover:opacity-90"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  {project.links.length === 0 && (
                    <span className="font-mono-code text-xs text-[var(--muted)]">
                      Private client build · no public store link
                    </span>
                  )}
                </div>

                {project.qrTarget && (
                  <QrBadge url={project.qrTarget.url} label={project.qrTarget.label} size={64} />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
