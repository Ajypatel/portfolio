"use client";

import { useState } from "react";

export function SevenStarMiniCard() {
  return (
    <div className="seven-mini" aria-hidden="true">
      <div className="seven-mini-head">
        <span className="seven-mini-name">Strategy #01</span>
        <span className="seven-mini-pill">AUTOCOPYING</span>
      </div>
      <div className="seven-mini-stats">
        <div>
          <span>Return</span>
          <strong>+153%</strong>
        </div>
        <div>
          <span>Max Profit</span>
          <strong>+327.4%</strong>
        </div>
        <div>
          <span>Fee</span>
          <strong>15%</strong>
        </div>
      </div>
    </div>
  );
}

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
        <div>
          <span>EUR/USD</span>
          <strong className="is-green">+0.34%</strong>
        </div>
        <div>
          <span>XAU/USD</span>
          <strong className="is-green">+1.12%</strong>
        </div>
      </div>
    </div>
  );
}

const QUOTES = [
  { pair: "EUR/USD", spread: "0.2", bid: "1.08412", ask: "1.08414", change: "+0.34%", up: true },
  { pair: "XAU/USD", spread: "1.4", bid: "2648.30", ask: "2648.44", change: "+1.12%", up: true },
  { pair: "GBP/JPY", spread: "0.9", bid: "194.618", ask: "194.627", change: "-0.18%", up: false },
  { pair: "USD/JPY", spread: "0.3", bid: "153.402", ask: "153.405", change: "+0.41%", up: true },
];

export function SevenStarCopyTradingShowcase() {
  const [following, setFollowing] = useState(true);
  const [allocation, setAllocation] = useState<25 | 50 | 100>(50);

  return (
    <section className="wrap case-seven-ui" aria-labelledby="seven-ui-title">
      <div className="seven-ui-head">
        <div>
          <h2 id="seven-ui-title">Copy-Trading Mobile UI Architecture</h2>
          <p className="seven-ui-note">
            Interactive UI layout modeled on SevenStarFx&apos;s copy-trading &amp; MT5 flows (
            <code>sevenstarfx.com</code>). Original client build screenshots remain private.
          </p>
        </div>
      </div>

      <div className="seven-phones">
        {/* Phone 1: Master Trader Discovery Card */}
        <article className="seven-phone">
          <div className="seven-phone-bar">
            <span className="seven-brand-mark">★ SEVEN STAR FX</span>
            <span className="seven-tag-red">COPY TRADING</span>
          </div>

          <div className="seven-trader-card">
            <div className="seven-trader-top">
              <div className="seven-avatar" aria-hidden="true">ZB</div>
              <div>
                <p className="seven-trader-name">Master Strategy · FX</p>
                <p className="seven-trader-sub">NDD STP · 17+ Followers</p>
              </div>
              <button
                type="button"
                onClick={() => setFollowing((f) => !f)}
                className={`seven-follow-btn ${following ? "is-active" : ""}`}
              >
                {following ? "AUTOCOPYING" : "+ FOLLOW"}
              </button>
            </div>

            <dl className="seven-metrics-grid">
              <div>
                <dt>Return Total (%)</dt>
                <dd className="is-green">+153.0%</dd>
              </div>
              <div>
                <dt>Max Profit (%)</dt>
                <dd className="is-green">+327.46%</dd>
              </div>
              <div>
                <dt>Total Profit ($)</dt>
                <dd>$4,309.99</dd>
              </div>
              <div>
                <dt>Perf. Fee (%)</dt>
                <dd>1.30–30.0%</dd>
              </div>
            </dl>

            <svg viewBox="0 0 240 56" className="seven-sparkline" aria-hidden="true">
              <defs>
                <linearGradient id="seven-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f41617" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#f41617" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M4 48 L36 42 L68 45 L100 28 L132 32 L164 16 L196 20 L236 6 L236 54 L4 54 Z"
                fill="url(#seven-fill)"
              />
              <path
                d="M4 48 L36 42 L68 45 L100 28 L132 32 L164 16 L196 20 L236 6"
                fill="none"
                stroke="#f41617"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="236" cy="6" r="3.5" fill="#f41617" />
            </svg>
          </div>

          <div className="seven-risk-box">
            <p className="seven-risk-label">Mirror Allocation Ratio</p>
            <div className="seven-risk-pills">
              {([25, 50, 100] as const).map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setAllocation(pct)}
                  aria-pressed={allocation === pct}
                  className={`seven-risk-pill ${allocation === pct ? "is-selected" : ""}`}
                >
                  {pct}% Lot Scale
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* Phone 2: Autocopying Follower Mirror Feed */}
        <article className="seven-phone">
          <div className="seven-phone-bar">
            <span className="seven-brand-mark">LIVE MIRRORING</span>
            <span className="seven-tag-mint">{following ? "ACTIVE" : "PAUSED"}</span>
          </div>

          <div className="seven-mirror-stack">
            <div className="seven-follower-card">
              <div>
                <p className="seven-follower-name">Follower Portfolio A</p>
                <p className="seven-follower-meta">Return Total: +52% · Max: 102.25%</p>
              </div>
              <span className="seven-auto-badge">{following ? "AUTOCOPYING..." : "PAUSED"}</span>
            </div>

            <div className="seven-follower-card">
              <div>
                <p className="seven-follower-name">Follower Portfolio B</p>
                <p className="seven-follower-meta">Return Total: +87% · Max: 160.81%</p>
              </div>
              <span className="seven-auto-badge">{following ? "AUTOCOPYING..." : "PAUSED"}</span>
            </div>

            <div className="seven-follower-card">
              <div>
                <p className="seven-follower-name">PAMM Multi-Account Pool</p>
                <p className="seven-follower-meta">Scale: {allocation}% · Stop-Loss Guard On</p>
              </div>
              <span className="seven-auto-badge">SYNCED</span>
            </div>
          </div>
        </article>

        {/* Phone 3: Live Market Watchlist */}
        <article className="seven-phone">
          <div className="seven-phone-bar">
            <span className="seven-brand-mark">MARKET QUOTES</span>
            <span className="seven-tag-muted">&lt;15ms NDD</span>
          </div>

          <div className="seven-quotes-table">
            <div className="seven-quotes-hdr">
              <span>Instrument</span>
              <span>Spread</span>
              <span>Bid / Ask</span>
            </div>
            {QUOTES.map((q) => (
              <div key={q.pair} className="seven-quote-row">
                <div>
                  <strong>{q.pair}</strong>
                  <span className={q.up ? "is-green" : "is-red"}>{q.change}</span>
                </div>
                <span className="seven-spread">{q.spread}</span>
                <div className="seven-bidask">
                  <span>{q.bid}</span>
                  <span>{q.ask}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
