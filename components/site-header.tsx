import Link from "next/link";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link href="/" className="wordmark">
          {site.name}
        </Link>
        <nav aria-label="Primary">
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
        <p className="place">{site.placeLabel}</p>
      </div>
    </header>
  );
}
