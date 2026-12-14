"use client";

import { useEffect, useState } from "react";

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function Clock({ variant = "hero" }: { variant?: "hero" | "status" }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (variant === "status") {
    return <span className="status-time">{now ? timeFmt.format(now) : "––:––"}</span>;
  }

  return (
    <div className="clock-block">
      <p className="date">{now ? dateFmt.format(now) : "India Standard Time"}</p>
      <p className="clock">
        <time dateTime={now ? now.toISOString() : undefined}>{now ? timeFmt.format(now) : "––:––"}</time>
      </p>
      <p className="zone">IST · Kolkata</p>
    </div>
  );
}
