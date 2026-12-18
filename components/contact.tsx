"use client";

import { useState } from "react";
import { ExternalLink } from "@/components/external-link";
import { site } from "@/lib/content";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="band band-lime" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-lead">
          <div className="contact-kicker-row">
            <p className="section-index">04 — Contact</p>
            <span className="contact-avail-pill">
              <span className="contact-avail-dot" aria-hidden="true" />
              {site.availability}
            </span>
          </div>

          <h2 id="contact-title" className="contact-heading">
            Let&apos;s build your next <em>product.</em>
          </h2>

          <p className="contact-note">
            Self-learned, versatile mobile &amp; cross-platform engineer — {site.availabilityDetail}
          </p>

          <div className="contact-cta-row">
            <a className="btn-contact-dark" href={`mailto:${site.email}`}>
              Email {site.email} ↗
            </a>
            <button type="button" className="btn-contact-outline" onClick={handleCopyEmail}>
              {copied ? "Copied email ✓" : "Copy email"}
            </button>
            <a className="btn-contact-outline" href={site.resume} download>
              Resume (PDF) ↓
            </a>
          </div>
        </div>

        <aside className="contact-panel" aria-label="Direct contact channels">
          <div className="contact-panel-head">
            <span>Direct channels</span>
            <span className="contact-tz-pill">IST · UTC+5:30</span>
          </div>

          <ul className="contact-channel-list" role="list">
            <li>
              <a href={`mailto:${site.email}`} className="contact-channel">
                <div>
                  <span className="channel-kicker">Email</span>
                  <strong>{site.email}</strong>
                </div>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <ExternalLink href={site.linkedin} className="contact-channel">
                <div>
                  <span className="channel-kicker">LinkedIn</span>
                  <strong>Ajay Piparva</strong>
                </div>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.github} className="contact-channel">
                <div>
                  <span className="channel-kicker">GitHub</span>
                  <strong>@Ajypatel</strong>
                </div>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </ExternalLink>
            </li>
            <li>
              <a href={site.phoneHref} className="contact-channel">
                <div>
                  <span className="channel-kicker">Phone</span>
                  <strong>{site.phone}</strong>
                </div>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>

          <dl className="contact-panel-meta">
            <div>
              <dt>Based in</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Product teams · Remote</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
