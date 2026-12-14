"use client";

import { useState } from "react";

export function Marquee({ items }: { items: readonly string[] }) {
  const [running, setRunning] = useState(true);
  const line = items.join("   ·   ");

  return (
    <div className="marquee-bar">
      <div className={`marquee${running ? "" : " is-paused"}`}>
        <div className="marquee-track">
          <span>{line}</span>
          <span aria-hidden="true">{line}</span>
        </div>
      </div>
      <button type="button" className="marquee-toggle" onClick={() => setRunning((value) => !value)}>
        {running ? "Pause" : "Play"}
      </button>
    </div>
  );
}
