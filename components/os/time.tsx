"use client";

import { useEffect, useState } from "react";

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const lockDateFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  weekday: "long",
  day: "numeric",
  month: "long",
});

const statusDateFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  day: "numeric",
  month: "short",
});

export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function formatTime(now: Date | null) {
  return now ? timeFmt.format(now) : "––:––";
}

export function formatLockDate(now: Date | null) {
  return now ? lockDateFmt.format(now) : "India Standard Time";
}

export function formatStatusDate(now: Date | null) {
  return now ? statusDateFmt.format(now) : "";
}
