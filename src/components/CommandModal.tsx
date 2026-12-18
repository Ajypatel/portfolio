import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Download, Moon, Search, Sun, X } from "lucide-react";
import { PROFILE, PROJECTS, type Project } from "../data/portfolio";
import { useDialogLightDismiss } from "../utils/dialog";
import { toggleColorScheme } from "../utils/theme";

interface CommandModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onNavigateSection: (hash: string) => void;
}

export function CommandModal({ open, onClose, onSelectProject, onNavigateSection }: CommandModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery("");
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  useDialogLightDismiss(dialogRef, open, () => dialogRef.current?.close());

  const matchingProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const navigateToSection = (href: string) => {
    dialogRef.current?.close();
    onNavigateSection(href);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="command-palette-title"
      className="foundry-dialog command-dialog"
    >
      {open && (
        <div className="p-4">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
          <div className="flex flex-1 items-center gap-2.5">
            <Search className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
            <h1 id="command-palette-title" className="sr-only">
              Quick Navigation &amp; Actions
            </h1>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to project, skill, or action..."
              aria-label="Search projects, skills, or actions"
              className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
            />
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close command palette"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="mt-3 max-h-[60vh] space-y-4 overflow-y-auto pr-1">
          <div>
            <p className="font-mono-code px-2 pb-1.5 text-[11px] uppercase tracking-wider text-[var(--muted)]">
              Quick Actions
            </p>
            <div className="grid gap-1 sm:grid-cols-2">
              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[var(--ink)] hover:bg-[var(--surface-raised)] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-[var(--emerald)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? "Copied email!" : `Copy ${PROFILE.email}`}</span>
                </span>
              </button>

              <a
                href={PROFILE.resumePath}
                download
                onClick={() => dialogRef.current?.close()}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--ink)] hover:bg-[var(--surface-raised)] no-underline"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => toggleColorScheme()}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[var(--ink)] hover:bg-[var(--surface-raised)] cursor-pointer"
              >
                <span className="theme-icon-to-light items-center gap-2">
                  <Sun className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                  <span>Switch to Light Theme</span>
                </span>
                <span className="theme-icon-to-dark items-center gap-2">
                  <Moon className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                  <span>Switch to Dark Theme</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateToSection("#contact")}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[var(--ink)] hover:bg-[var(--surface-raised)] cursor-pointer"
              >
                <span>Jump to Contact &amp; QR</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div>
            <p className="font-mono-code px-2 pb-1.5 text-[11px] uppercase tracking-wider text-[var(--muted)]">
              Projects ({matchingProjects.length})
            </p>
            <div className="space-y-1">
              {matchingProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    onSelectProject(project);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-[var(--surface-raised)] cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--ink)]">
                      <span className="font-mono-code mr-2 text-xs text-[var(--accent)]">{project.index}</span>
                      {project.name}
                    </p>
                    <p className="truncate text-xs text-[var(--muted)]">{project.subtitle}</p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
                </button>
              ))}
              {matchingProjects.length === 0 && (
                <p className="px-3 py-4 text-xs text-[var(--muted)]">No matching projects found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
      )}
    </dialog>
  );
}
