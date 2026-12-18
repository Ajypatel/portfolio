import Link from "next/link";
import { nav, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <strong>{site.name}</strong>
          <span>Flutter &amp; Cross-Platform Developer</span>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              <span>{item.n}</span> {item.label}
            </Link>
          ))}
        </nav>
        <p className="footer-place">
          {site.location} · <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </footer>
  );
}
