import { Command, Moon, Sun } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { toggleColorScheme } from "../utils/theme";

interface TopBarProps {
  isProjectRoute: boolean;
  onNavigateHomeSection: (hash?: string) => void;
  onOpenCommand: () => void;
}

export function TopBar({ isProjectRoute, onNavigateHomeSection, onOpenCommand }: TopBarProps) {
  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    if (isProjectRoute || !hash) {
      event.preventDefault();
      onNavigateHomeSection(hash);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--glass)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="/#top"
          onClick={(e) => handleNavClick(e)}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] font-mono-code text-xs font-semibold text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
            AP
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-1">
          {[
            { label: "Products", href: "#work" },
            { label: "Experience", href: "#experience" },
            { label: "Skills", href: "#skills" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              onClick={(e) => handleNavClick(e, item.href)}
              className="rounded-lg px-3 py-1.5 text-sm text-[var(--muted)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--ink)] no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)] no-underline"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="beacon-pulse absolute inline-flex h-full w-full rounded-full bg-[var(--emerald)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            <span>{PROFILE.availableFrom}</span>
          </a>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick command palette"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="font-mono-code rounded border border-[var(--line)] px-1 text-[10px] text-[var(--muted)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => toggleColorScheme()}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] cursor-pointer"
          >
            <span className="theme-icon-to-light items-center justify-center">
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Switch to light theme</span>
            </span>
            <span className="theme-icon-to-dark items-center justify-center">
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Switch to dark theme</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
