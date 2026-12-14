import { site } from "@/lib/content";
import { ExternalLink } from "@/components/external-link";

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap section-head">
        <p className="section-index">04</p>
        <h2 id="contact-title">Contact</h2>
      </div>
      <div className="wrap contact-block">
        <p className="contact-mail">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul className="contact-links" role="list">
          <li>
            <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.github}>GitHub</ExternalLink>
          </li>
          <li>
            <a href={site.resume} download>
              Resume (PDF)
            </a>
          </li>
          <li>
            <a href={site.phoneHref}>{site.phone}</a>
          </li>
        </ul>
        <p className="contact-note">
          {site.location}. {site.availabilityDetail}
        </p>
      </div>
    </section>
  );
}
