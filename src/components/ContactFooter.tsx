import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, FileCode, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { QrBadge } from "./QrBadge";

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyValue = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
  };

  return (
    <footer id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6">
      <div className="surface-card overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
              06 — Contact &amp; Recruiter Kit
            </p>
            <h2 id="contact-title" className="font-serif-display mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
              Let&apos;s build your next app
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
              Based in {PROFILE.location}. {PROFILE.availability}. {PROFILE.availableFrom}.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] no-underline hover:opacity-90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-raised)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] no-underline hover:border-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={() => copyValue("email", PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] px-3 py-2.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                {copiedField === "email" ? (
                  <Check className="h-3.5 w-3.5 text-[var(--emerald)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copiedField === "email" ? "Copied" : "Copy Email"}</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
              <a
                href="tel:+916352890145"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] no-underline hover:text-[var(--accent)]"
              >
                <Phone className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                <span>{PROFILE.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => copyValue("phone", PROFILE.phone)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                {copiedField === "phone" ? (
                  <Check className="h-3 w-3 text-[var(--emerald)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)] no-underline hover:border-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)] no-underline hover:border-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-1">
              <QrBadge url={PROFILE.website} label="Share or open on mobile" size={66} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[var(--muted)]">
        <p>{PROFILE.name} · {PROFILE.location}</p>
        <div className="flex items-center gap-4">
          <a href="/profile.json" className="inline-flex items-center gap-1 hover:text-[var(--ink)] no-underline">
            <FileCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>profile.json</span>
          </a>
          <a href="/llms.txt" className="inline-flex items-center gap-1 hover:text-[var(--ink)] no-underline">
            <FileCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>llms.txt</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
