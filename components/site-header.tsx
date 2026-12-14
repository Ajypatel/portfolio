"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          {site.name}
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="burger" data-open={open ? "true" : "false"} aria-hidden="true" />
        </button>
        <nav id="site-nav" aria-label="Primary" data-open={open ? "true" : "false"}>
          <ol className="nav-list" role="list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  <span className="nav-num">{item.n}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <p className="place">{site.placeLabel}</p>
      </div>
    </header>
  );
}
