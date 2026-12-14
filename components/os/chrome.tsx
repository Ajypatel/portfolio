"use client";

import { formatStatusDate, formatTime, useNow } from "@/components/os/time";

export function StatusBar({ variant }: { variant: "lock" | "home" }) {
  const now = useNow();
  return (
    <div className={`status status-${variant}`}>
      {variant === "home" ? (
        <p className="status-left">
          <span>{formatTime(now)}</span>
          <span>{formatStatusDate(now)}</span>
        </p>
      ) : (
        <span />
      )}
      <span className="status-icons" aria-hidden="true">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.6" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.6" />
          <rect x="9" y="3" width="3" height="9" rx="0.6" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.6" opacity="0.35" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M1 4.5c3.8-3.4 10.2-3.4 14 0" />
          <path d="M3.4 7c2.6-2.2 6.6-2.2 9.2 0" />
          <path d="M6 9.4c1.2-1 2.8-1 4 0" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.6" y="0.6" width="21" height="10.8" rx="2.4" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <rect x="2" y="2" width="14" height="8" rx="1.2" fill="currentColor" />
          <rect x="22.4" y="3.6" width="1.6" height="4.8" rx="0.6" fill="currentColor" opacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

export function Wallpaper() {
  return (
    <div className="wallpaper" aria-hidden="true">
      <svg className="art" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="bloom" cx="50%" cy="42%" r="38%">
            <stop offset="0" stopColor="#e7c8ff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#9b3dff" stopOpacity="0.8" />
            <stop offset="1" stopColor="#9b3dff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="shard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#c084fc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="800" height="1000" fill="#050208" />
        <circle cx="400" cy="430" r="280" fill="url(#bloom)" />
        <path d="M250 180c80 40 90 160 40 240-40 70-130 90-180 30 40-90 60-210 140-270z" fill="url(#shard)" opacity="0.35" />
        <path d="M470 260c120 10 180 120 140 220-30 80-140 100-200 40 20-90 10-230 60-260z" fill="#d8b4fe" opacity="0.18" />
        <g fill="#fff" opacity="0.55">
          <circle cx="180" cy="240" r="2" />
          <circle cx="620" cy="300" r="1.6" />
          <circle cx="540" cy="180" r="1.4" />
          <circle cx="260" cy="520" r="1.5" />
          <circle cx="640" cy="560" r="2" />
          <circle cx="140" cy="640" r="1.3" />
          <circle cx="400" cy="160" r="1.4" />
        </g>
        <ellipse cx="400" cy="860" rx="260" ry="80" fill="#2a0a48" opacity="0.65" />
      </svg>
      <div className="grain" />
    </div>
  );
}
