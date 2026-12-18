const MINI_QUOTES = [
  { pair: "EUR/USD", spread: "0.2", ask: "1.08414", pct: "+0.34%", up: true },
  { pair: "XAU/USD", spread: "1.4", ask: "2648.44", pct: "+1.12%", up: true },
  { pair: "GBP/JPY", spread: "0.9", ask: "194.627", pct: "-0.18%", up: false },
] as const;

const SHYAMA_CATALOG = [
  { name: "Silk Festive Edit", price: "₹2,490", tag: "New" },
  { name: "Handloom Cotton", price: "₹1,490", tag: "Popular" },
] as const;

export function SevenStarTilePreview() {
  return (
    <div className="seven-tile-phone" aria-hidden="true">
      <div className="seven-tile-head">
        <span>★ SEVENSTARFX</span>
        <span className="seven-tile-badge">COPY</span>
      </div>
      <div className="seven-tile-card">
        <span className="seven-tile-kicker">MASTER STRATEGY</span>
        <strong>+153.0%</strong>
        <span className="seven-tile-sub">17+ Followers · Autocopy</span>
      </div>
      <svg viewBox="0 0 120 34" className="seven-tile-chart">
        <path
          d="M2 30 L22 25 L42 27 L62 17 L82 19 L102 9 L118 4"
          fill="none"
          stroke="#f41617"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="118" cy="4" r="2.8" fill="#4ade80" />
      </svg>
      <div className="seven-tile-rows">
        {MINI_QUOTES.slice(0, 2).map((q) => (
          <div key={q.pair}>
            <span>{q.pair}</span>
            <strong className="is-green">{q.pct}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Dual-phone Copy-Trading + Market Quotes preview sized identically to mobile screenshot stages. */
export function SevenStarBentoStage({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={`stage stage-mockup ${detailed ? "stage-mockup-hero" : ""}`} aria-hidden="true">
      <div className="mock-phone mock-seven-a">
        <div className="mock-bar">
          <span>★ COPY TRADING</span>
          <span className="mock-pill is-live">AUTOCOPYING</span>
        </div>
        <div className="mock-stat-box">
          <span className="mock-kicker">Master Strategy · FX</span>
          <strong className="mock-big-green">+153.0%</strong>
          <div className="mock-kv-pair">
            <span>Max +327.4%</span>
            <span>Fee 15%</span>
          </div>
        </div>
        <svg viewBox="0 0 160 46" className="seven-tile-chart">
          <path
            d="M4 40 L28 33 L52 36 L76 22 L104 25 L130 12 L156 5"
            fill="none"
            stroke="#f41617"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="156" cy="5" r="3" fill="#4ade80" />
        </svg>
        <div className="mock-kv-foot">
          <span>PAMM Allocation</span>
          <strong>50% Scale</strong>
        </div>
      </div>

      <div className="mock-phone mock-seven-b">
        <div className="mock-bar">
          <span>MT5 QUOTES</span>
          <span className="mock-pill">&lt;15ms NDD</span>
        </div>
        <div className="mock-quote-list">
          {MINI_QUOTES.map((q) => (
            <div key={q.pair} className="mock-quote-item">
              <div>
                <strong>{q.pair}</strong>
                <span>Spd {q.spread}</span>
              </div>
              <div className="mock-quote-right">
                <strong>{q.ask}</strong>
                <span className={q.up ? "is-green" : "is-red"}>{q.pct}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mock-cta-btn">120+ Instruments Live</div>
      </div>
    </div>
  );
}

/** Dual-phone native Jetpack Compose Material 3 storefront preview for Shyama. */
export function ShyamaBentoStage({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={`stage stage-mockup ${detailed ? "stage-mockup-hero" : ""}`} aria-hidden="true">
      <div className="mock-phone mock-shyama-a">
        <div className="mock-bar">
          <span>SHYAMA</span>
          <span className="mock-pill">COMPOSE M3</span>
        </div>
        <div className="mock-search-bar">Search sarees, kurtis...</div>
        <div className="mock-chip-row">
          <span className="is-on">All</span>
          <span>Festive</span>
          <span>Silk</span>
        </div>
        <div className="mock-catalog">
          {SHYAMA_CATALOG.map((item) => (
            <div key={item.name} className="mock-product-card">
              <div className="mock-swatch" />
              <strong>{item.name}</strong>
              <div className="mock-kv-pair">
                <span>{item.price}</span>
                <span className="mock-tag-rose">{item.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mock-phone mock-shyama-b">
        <div className="mock-bar">
          <span>CART &amp; CHECKOUT</span>
          <span className="mock-pill">KOTLIN</span>
        </div>
        <div className="mock-bag-summary">
          <div className="mock-kv-pair">
            <span>2 Items</span>
            <strong>₹3,980</strong>
          </div>
          <div className="mock-kv-pair">
            <span>Express Delivery</span>
            <span className="mock-tag-rose">Free</span>
          </div>
        </div>
        <div className="mock-size-row">
          <span>S</span>
          <span className="is-on">M</span>
          <span>L</span>
          <span>XL</span>
        </div>
        <div className="mock-cta-btn is-rose">Place Order · UPI / Card</div>
      </div>
    </div>
  );
}
