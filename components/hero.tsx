import { disciplines, site, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="content">
      <div className="wrap hero-copy">
        <h1 id="content" tabIndex={-1}>
          {site.headline}
        </h1>
        <p className="pitch">{site.pitch}</p>
      </div>
      <div className="wrap hero-foot">
        <dl className="stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="disciplines" role="list">
          {disciplines.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
