import Link from "next/link";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link href="/" className="wordmark">
          {site.name}
        </Link>
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {site.availability}
        </p>
        <p className="place">{site.placeLabel}</p>
      </div>
      <nav className="wrap" aria-label="Primary">
        <ol className="nav-list" role="list">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className="nav-num">{item.n}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}
